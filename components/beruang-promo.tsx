/** beRuang keeps its own colors here, so it reads as a different thing from TOD. */
export default function BeruangPromo({ small = false }: { small?: boolean }) {
  return (
    <aside className="td-beruang" data-small={small} aria-labelledby="beruang-title">
      <img className="td-bear" src="/beruang/bear.webp" width="560" height="560" alt="" loading="lazy" />
      <div>
        <img className="td-beruang-logo" src="/beruang/logo.svg" width="296" height="64" alt="beRuang" loading="lazy" />
        <h2 id="beruang-title">{small ? "Got a thought of your own?" : "Catch the thought before it’s gone."}</h2>
        <p>
          {small
            ? "Write it down in beRuang, the app I made for thoughts, sketches and moodboards."
            : "Mine kept getting lost, so I built beRuang: one place for thoughts, sketches, moodboards and tasks, all on an endless canvas. It’s free to start, on your phone and laptop."}
        </p>
        <p className="td-beruang-links">
          <a className="td-button td-button-solid" href="https://getberuang.com">{small ? "Try beRuang" : "Try beRuang free"}</a>
          {!small && <a href="/portofolio/work/beruang">How I made it</a>}
        </p>
      </div>
      {!small && (
        <a className="td-beruang-shot" href="https://getberuang.com" tabIndex={-1} aria-hidden="true">
          <img src="/work/beruang-canvas.webp" width="1818" height="904" alt="" loading="lazy" />
        </a>
      )}
    </aside>
  );
}
