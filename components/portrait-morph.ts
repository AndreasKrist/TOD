// Matching points in the three 800 × 450 reference frames. Rows follow the
// hairline, glasses, jaw, collar, sleeves and torso, then the outer backdrop.
const poses = [
  [[510,67],[489,94],[500,99],[532,111],[483,112],[487,127],[517,132],
   [455,136],[488,150],[531,142],[566,170],[572,233],[520,308],
   [451,141],[412,166],[430,216],[477,225],[466,286],[412,386],[532,390]],
  [[514,94],[487,122],[498,124],[532,136],[483,139],[480,155],[520,155],
   [465,178],[489,183],[535,170],[570,193],[591,278],[562,342],
   [446,191],[433,232],[446,281],[485,225],[478,294],[422,386],[568,390]],
  [[525,94],[495,124],[505,125],[542,135],[494,143],[493,158],[531,155],
   [462,164],[501,182],[545,167],[580,191],[606,261],[616,355],
   [442,155],[394,188],[439,224],[489,229],[475,305],[430,386],[558,390]],
];

const vertex = `#version 300 es
uniform vec4 points[${poses[0].length}];
uniform vec4 sourceBox, destBox;
uniform float progress, aspect;
uniform bool mobile;
out vec2 uvA, uvB, screen;
out float wave, refraction;

// Draw a 64 x 64 grid. Each vertex looks up the displacement of the
// surrounding landmarks in the interpolated pose, in stage-height units.
void main() {
  int cell = gl_VertexID / 6;
  const int corners[6] = int[6](0, 1, 2, 1, 3, 2);
  int corner = corners[gl_VertexID % 6];
  vec2 xy = vec2(cell % 64 + (corner & 1), cell / 64 + (corner >> 1)) / 64.;
  screen = xy;
  gl_Position = vec4(xy * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);

  vec2 origin = mobile ? vec2(.26, 1.25) : vec2(-.45, .59);
  float radial = length(xy - origin) - (mobile ? .3 : .49);
  float bend = sin(12. * xy.y + progress * 5.) + cos(15. * xy.x - progress * 4.);
  wave = mix(-.48, 1.54, progress) - radial + .023 * bend;
  vec2 here = xy * vec2(aspect, 1.);
  // Keep the face together while the ripple rolls across fabric and light.
  vec2 head = mix(points[2].xy, points[2].zw, progress) + vec2(.035, .018);
  float zoom = smoothstep(.1, .39, progress) * (1. - smoothstep(.39, .92, progress));
  here = mix(here, head, .07 * zoom);
  refraction = smoothstep(.105, .27, distance(here, head));
  float t = smoothstep(-.38, .38, mix((progress - .5) * 1.28, wave, .2 + .8 * refraction));
  vec2 delta = vec2(0.);
  float total = 8.;
  for (int i = 0; i < points.length(); i++) {
    vec2 a = points[i].xy;
    vec2 b = points[i].zw;
    vec2 offset = here - mix(a, b, t);
    float weight = 1. / (.0025 + dot(offset, offset));
    weight *= weight;
    total += weight;
    delta += (b - a) * weight;
  }
  delta /= total;
  uvA = (here - delta * t - sourceBox.xy) / sourceBox.zw;
  uvB = (here + delta * (1. - t) - destBox.xy) / destBox.zw;
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D before, after;
uniform vec4 maskA, maskB;
in vec2 uvA, uvB, screen;
in float wave, refraction;
out vec4 color;

vec3 photograph(sampler2D photo, vec2 p, vec4 mask, vec2 fringe) {
  vec3 rgb = texture(photo, p).rgb;
  if (abs(wave) < .24) {
    rgb.r = texture(photo, p + fringe).r;
    rgb.b = texture(photo, p - fringe).b;
  }
  float alpha = smoothstep(mask.x, mask.y, p.x) * (1. - smoothstep(mask.z, mask.w, p.x));
  return mix(vec3(16., 8., 11.) / 255., rgb, alpha);
}

void main() {
  // Refraction and colour separation travel with the moving edge only.
  float crest = exp(-wave * wave * 95.);
  vec2 dir = normalize(vec2(.75 + .22 * sin(screen.y * 14.), screen.y - .56));
  vec2 lens = dir * vec2(.024, .036) * sin(wave * 25.) * crest * (.08 + .92 * refraction);
  vec2 fringe = dir * .005 * crest * (.48 + .52 * refraction);
  vec3 a = photograph(before, uvA + lens, maskA, fringe);
  vec3 b = photograph(after, uvB + lens, maskB, fringe);
  vec3 rgb = mix(a, b, smoothstep(-.075, .075, wave));
  float glint = pow(crest, 12.) * (.08 + .38 * max(rgb.r, rgb.b));
  rgb += vec3(.63, .8, 1.) * glint;
  color = vec4(rgb, 1.);
}`;

export function prepareMorph(stage: HTMLElement) {
  const canvas = stage.querySelector("canvas")!;
  const photos = Array.from(stage.querySelectorAll("img"));
  const context = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
  if (!context) return;
  const gl = context;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const progress = uniform("progress");
  gl.uniform1i(uniform("before"), 0);
  gl.uniform1i(uniform("after"), 1);
  const textures = photos.map(photo => {
    const texture = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
    return texture;
  });
  let raf = 0;
  let queued: number | null = null;

  function play(from: number, to: number, duration = 780) {
    if (raf) {
      queued = to;
      return;
    }
    if (from === to || gl.isContextLost()) return;
    const rect = stage.getBoundingClientRect();
    const ratio = Math.min(1.5, devicePixelRatio, 1180 / Math.max(rect.width, rect.height));
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uniform("aspect"), rect.width / rect.height);
    gl.uniform1i(uniform("mobile"), window.innerWidth <= 760 ? 1 : 0);

    const anchors = new Float32Array(poses[0].length * 4);
    [from, to].forEach((index, i) => {
      const photo = photos[index].getBoundingClientRect();
      const [x, y, w, h] = [photo.left - rect.left, photo.top - rect.top, photo.width, photo.height]
        .map(n => n / rect.height);
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, textures[index]);
      gl.uniform4f(uniform(i ? "destBox" : "sourceBox"), x, y, w, h);
      gl.uniform4fv(uniform(i ? "maskB" : "maskA"), index ? [.465, .51, .79, .9] : [.51, .54, .75, .88]);
      poses[index].forEach(([px, py], j) => {
        anchors[4 * j + 2 * i] = x + w * px / 800;
        anchors[4 * j + 2 * i + 1] = y + h * py / 450;
      });
    });
    gl.uniform4fv(uniform("points[0]"), anchors);
    let previous = performance.now();
    let time = 0;

    const render = (now: number) => {
      // Finish the current movement faster when another tap arrives, then
      // go straight to the latest choice without replaying a queue of taps.
      time += Math.max(0, now - previous) / (queued === null ? duration : 200);
      previous = now;
      if (time >= 1) {
        raf = 0;
        canvas.hidden = true;
        const next = queued;
        queued = null;
        if (next !== null && next !== to) play(to, next, 460);
        return;
      }
      gl.uniform1f(progress, .1 + time * .82 + .044 * Math.sin(Math.PI * time));
      gl.drawArrays(gl.TRIANGLES, 0, 64 * 64 * 6);
      canvas.hidden = false;
      raf = requestAnimationFrame(render);
    };
    render(previous);
  }

  return {
    play,
    dispose() {
      cancelAnimationFrame(raf);
      textures.forEach(texture => gl.deleteTexture(texture));
      gl.deleteProgram(program);
      canvas.hidden = true;
    },
  };
}
