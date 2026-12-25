// All prints use the same coordinates, including the counter in the A.
// One unit square is fitted to the viewport, independent of device pixel ratio.
type Context = CanvasRenderingContext2D;
type Print = (c: Context, w: number, h: number, phase: number) => void;

const tau = Math.PI * 2;
const shape = "M-250 190 L-106 -190 H-19 L125 190 H35 L6 107 H-133 L-162 190 Z M-109 38 H-18 L-64 -101 Z M116 46 L199 -222 H250 L167 46 Z";

let logo: Path2D | undefined;
const mark = () => logo ??= new Path2D(shape);

function shade(c: Context, w: number, h: number, color: string | CanvasGradient) {
  c.fillStyle = color;
  c.fillRect(-w, -h, w * 2, h * 2);
}

function grid(c: Context, w: number, h: number, step: number, color: string) {
  c.beginPath();
  for (let x = 0; x < w; x += step) {
    c.moveTo(x, -h); c.lineTo(x, h);
    c.moveTo(-x, -h); c.lineTo(-x, h);
  }
  for (let y = 0; y < h; y += step) {
    c.moveTo(-w, y); c.lineTo(w, y);
    c.moveTo(-w, -y); c.lineTo(w, -y);
  }
  c.lineWidth = .75;
  c.strokeStyle = color;
  c.stroke();
}

const sticker: Print = (c, w, h, t) => {
  shade(c, w, h, "#ffc928");
  c.fillStyle = "#16161a30";
  for (let x = -Math.ceil(w / 26) * 26; x < w; x += 26) {
    for (let y = -Math.ceil(h / 26) * 26; y < h; y += 26) c.fillRect(x - 1.2, y - 1.2, 2.4, 2.4);
  }
  // Cards on beRuang's canvas, wired to the mark in the middle.
  const cards = [[-300, -250, "#2653f5", -7], [298, -150, "#ff643f", 8], [-318, 196, "#75dabe", 6], [306, 236, "#ffb6d5", -6]] as const;
  c.lineWidth = 3;
  c.strokeStyle = "#16161a";
  c.setLineDash([11, 9]);
  c.lineDashOffset = -t * 70;
  c.beginPath();
  for (const [x, y] of cards) { c.moveTo(-40, 0); c.lineTo(x, y); }
  c.stroke();
  c.setLineDash([]);
  cards.forEach(([x, y, color, tilt], i) => {
    c.save();
    c.translate(x, y + 9 * Math.sin(t * 3 + i * 1.7));
    c.rotate((tilt + 3 * t) * Math.PI / 180);
    for (const [offset, fill] of [[6, "#16161a"], [0, "#fff"]] as const) {
      c.fillStyle = fill;
      c.beginPath();
      c.roundRect(-62 + offset, -62 + offset, 124, 124, 18);
      c.fill();
    }
    c.stroke();
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(-48, -48, 96, 96, 9);
    c.fill();
    c.restore();
  });
  // A die-cut sticker of the mark, with the bear's ears.
  const a = new Path2D(mark());
  for (const x of [-126, 0]) { a.moveTo(x + 37, -186); a.arc(x, -186, 37, 0, tau); }
  c.lineJoin = "round";
  c.strokeStyle = "#16161a38";
  c.lineWidth = 46;
  c.save(); c.translate(5, 9); c.stroke(a); c.restore();
  c.strokeStyle = "#fff";
  c.lineWidth = 42;
  c.stroke(a);
  c.fillStyle = "#16161a";
  c.fill(mark(), "evenodd");
  for (const x of [-126, 0]) { c.beginPath(); c.arc(x, -186, 37, 0, tau); c.fill(); }
};

const blueprint: Print = (c, w, h, t) => {
  shade(c, w, h, "#143dd2");
  grid(c, w, h, 20, "#e2f3ff25");
  grid(c, w, h, 100, "#e2f3ff40");
  const a = mark();
  c.save();
  c.clip(a, "evenodd");
  c.beginPath();
  for (let x = -520; x < 520; x += 6) {
    c.moveTo(x + t * 24, -235);
    c.lineTo(x + t * 24 - 235, 235);
  }
  c.strokeStyle = "#f4f7ff";
  c.lineWidth = 2.8;
  c.stroke();
  c.restore();
  c.strokeStyle = "white";
  c.lineWidth = 2;
  c.stroke(a);
  c.beginPath();
  for (const x of [-250, -64, 125, 250]) {
    c.moveTo(x, -h); c.lineTo(x, h);
  }
  for (const y of [-222, -190, 38, 107, 190]) {
    c.moveTo(-w, y); c.lineTo(w, y);
  }
  c.moveTo(-250 - 100, 454); c.lineTo(-106 + 100, -454);
  c.moveTo(20, 460); c.lineTo(275, -366);
  c.strokeStyle = "#c7dcffb0";
  c.lineWidth = 1;
  c.stroke();
  c.beginPath();
  c.arc(-64, 0, 190, 0, tau);
  c.moveTo(196, 0);
  c.arc(-64, 0, 260, 0, tau);
  c.setLineDash([6, 6]);
  c.lineDashOffset = t * 90;
  c.stroke();
  c.setLineDash([]);
  c.fillStyle = "white";
  for (const [x, y] of [[-250,190], [-106,-190], [-19,-190], [125,190], [199,-222], [250,-222]]) {
    c.fillRect(x - 4, y - 4, 8, 8);
  }
};

const alloy: Print = (c, w, h, t) => {
  const sky = c.createLinearGradient(0, -h * .6, 0, h * .7);
  sky.addColorStop(0, "#ddd9ff");
  sky.addColorStop(.59, "#a396ee");
  sky.addColorStop(1, "#7065c1");
  shade(c, w, h, sky);
  const a = mark();
  const metal = (x: number, y: number) => {
    const shine = c.createLinearGradient(0, -238 + y, x, 202 + y);
    ["#38245f", "#fbf8ff", "#9596da", "#393768", "#9cb6ff", "#ebeafa", "#fff", "#1a153b", "#4b3d85", "#baacff", "#fafaff", "#615a8b", "#211d4a"].forEach((color, i) => shine.addColorStop(i / 12, color));
    return shine;
  };
  c.save();
  c.translate(18, 32);
  c.fillStyle = "#2015520a";
  for (let spread = 1; spread < 19; spread += 3) {
    c.save();
    c.scale(1 + spread * .008, 1 + spread * .008);
    c.fill(a, "evenodd");
    c.restore();
  }
  c.restore();
  c.lineJoin = "round";
  c.fillStyle = metal(-215, 10);
  for (let d = 19; d > 0; d -= 3) {
    c.save();
    c.translate(d, d * .92);
    c.fill(a, "evenodd");
    c.restore();
  }
  c.fillStyle = metal(148, 120 * t - 54);
  c.strokeStyle = metal(-42, 40 - 90 * t);
  c.lineWidth = 12;
  c.stroke(a);
  c.fill(a, "evenodd");
  c.lineWidth = 1.7;
  c.strokeStyle = "#fff";
  c.stroke(a);
};

// The grid never changes during a scan. Tile the unlit portion and only
// test points inside the mark's bounds once, even when scrubbing backwards.
let leds: { lights: Path2D; tile: HTMLCanvasElement } | undefined;
function makeLeds(c: Context) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 40;
  const bg = tile.getContext("2d")!;
  bg.fillStyle = "#211713";
  bg.fillRect(0, 0, 40, 40);
  bg.fillStyle = "#45302a";
  bg.beginPath();
  bg.arc(20, 20, 15.6, 0, tau);
  bg.fill();

  const lights = new Path2D();
  c.save();
  c.resetTransform();
  for (let x = -250; x <= 250; x += 10) {
    for (let y = -220; y <= 190; y += 10) {
      if (!c.isPointInPath(mark(), x, y, "evenodd")) continue;
      lights.moveTo(x + 3.9, y);
      lights.arc(x, y, 3.9, 0, tau);
    }
  }
  c.restore();
  return { lights, tile };
}

const display: Print = (c, w, h, t) => {
  const { tile, lights } = leds ??= makeLeds(c);
  const bg = c.createPattern(tile, "repeat")!;
  bg.setTransform(new DOMMatrix().translate(-5, -5).scale(.25));
  c.fillStyle = bg;
  c.fillRect(-w, -h, w * 2, h * 2);
  c.lineJoin = "round";
  c.strokeStyle = "#ff481011";
  for (const width of [55, 39, 22, 13]) {
    c.lineWidth = width;
    c.stroke(mark());
  }
  c.fillStyle = "#ff5d1438";
  c.fill(mark(), "evenodd");
  const scan = c.createLinearGradient(0, -470 + 510 * t, 50, 40 + 510 * t);
  scan.addColorStop(0, "#ff6533");
  scan.addColorStop(.5, "#ffdf85");
  scan.addColorStop(1, "#ff5421");
  c.fillStyle = scan;
  c.fill(lights);
};

const scope: Print = (c, w, h, t) => {
  shade(c, w, h, "#062924");
  grid(c, w, h, 45, "#a7f8cb28");
  const a = mark();
  c.lineWidth = 1.5;
  c.strokeStyle = "#3bdb9b";
  c.stroke(a);
  c.save();
  c.clip(a, "evenodd");
  c.fillStyle = "#124f3e";
  c.fillRect(-255, -225, 510, 430);
  c.beginPath();
  for (let y = -236; y < 220; y += 5) {
    for (let x = -255; x <= 255; x += 6) {
      const wave = 7 * Math.sin(x / 39 + y / 62 + 3 * t) + 10 * Math.cos(x / 74 - y / 46 + 2 * t);
      if (x === -255) c.moveTo(x, y + wave);
      else c.lineTo(x, y + wave);
    }
  }
  c.strokeStyle = "#89ffc1";
  c.lineWidth = 2.3;
  c.stroke();
  c.restore();
  c.beginPath();
  for (let x = -w; x < w; x += 2) {
    const u = (x + w * 2 - t * 300 + 400) % 300;
    const spike = (p: number, spread: number) => Math.exp(-(((u - p) / spread) ** 2));
    const y = 73 - 16 * spike(59, 8) + 21 * spike(87, 7) - 102 * spike(102, 6) + 42 * spike(117, 8) - 24 * spike(159, 17);
    c.lineTo(x, y);
  }
  c.strokeStyle = "#23ffad20";
  for (const width of [16, 10, 6]) {
    c.lineWidth = width;
    c.stroke();
  }
  c.strokeStyle = "#c6ffe1";
  c.lineWidth = 3;
  c.stroke();
};

const engraving: Print = (c, w, h, t) => {
  shade(c, w, h, "#f3d9c4");
  c.strokeStyle = "#8c375768";
  c.lineWidth = 1;
  // Two counter-rotating fans form the engraved rosette.
  for (const direction of [-1, 1]) {
    c.save();
    c.rotate(direction * t * .21);
    c.beginPath();
    for (let i = 0; i < 100; i++) {
      c.rotate(tau / 100);
      c.moveTo(164, 0);
      c.bezierCurveTo(290, -95, 460, -170, 458, 0);
      c.bezierCurveTo(450, 144, 215, 72, 164, 0);
    }
    c.stroke();
    c.restore();
  }
  c.beginPath();
  for (let y = -h - 60; y < h + 60; y += 7) {
    c.moveTo(-w, y);
    for (let x = -w; x <= w + 16; x += 16) {
      c.lineTo(x, y + 23 * Math.sin(x / 100 + y / 81 + t * 2) + 18 * Math.sin(x / 53 - y / 113));
    }
  }
  c.stroke();
  const a = mark();
  c.lineJoin = "round";
  c.strokeStyle = "#682142";
  c.lineWidth = 14;
  c.stroke(a);
  c.strokeStyle = "#f3d9c4";
  c.lineWidth = 10;
  c.stroke(a);
  c.fillStyle = "#682142";
  c.fill(a, "evenodd");
  c.clip(a, "evenodd");
  c.strokeStyle = "#f3d9c45a";
  c.lineWidth = 1;
  c.stroke();
};

export const prints = [
  { slug: "beruang", draw: sticker, dark: false },
  { slug: "bojawi", draw: blueprint, dark: true },
  { slug: "itel-app", draw: alloy, dark: false },
  { slug: "itel-web", draw: display, dark: true },
  { slug: "clinic-emr", draw: scope, dark: true },
  { slug: "saku", draw: engraving, dark: false },
] as const;

// Freeze the engraving during the zoom. Only the knockout needs to stay vector.
const finalFrames = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();

export function renderPrint(canvas: HTMLCanvasElement, index: number, phase: number, exit: number) {
  const c = canvas.getContext("2d");
  if (!c || !canvas.width || !canvas.height) return;
  const { width, height } = canvas;
  const scale = Math.min(width * .64, height * .55) / 500;
  c.clearRect(0, 0, width, height);
  c.save();
  c.translate(width / 2, height * .48);
  c.scale(scale, scale);
  if (exit === 0) {
    prints[index].draw(c, width / scale / 2 + 2, height / scale * .53 + 1, phase);
  } else {
    let freeze = finalFrames.get(canvas);
    if (!freeze || freeze.width !== width || freeze.height !== height) {
      freeze = document.createElement("canvas");
      freeze.width = width;
      freeze.height = height;
      renderPrint(freeze, index, 1, 0);
      finalFrames.set(canvas, freeze);
    }
    // Open the gallery through the A's crossbar, which stays under the optical center.
    c.translate(-64, 73);
    const zoom = 1 + exit ** 3 * Math.max(width, height) / (scale * 49);
    c.scale(zoom, zoom);
    c.translate(64, -73);
    c.drawImage(freeze, -width / scale / 2, -height * .48 / scale, width / scale, height / scale);
    c.globalAlpha = Math.min(1, exit * 8);
    c.globalCompositeOperation = "destination-out";
    c.fill(mark(), "evenodd");
  }
  c.restore();
}
