const sprite = [
  "....IIIIIIII....",
  "...IYYYYYYYYI...",
  "..IYYYYYYYYYYI..",
  "..IYYIIYYIIYYI..",
  "..IYYIIYYIIYYI..",
  "..IYYYYYYYYYYI..",
  "...IYYIIIIYYI...",
  "....IYYYYYYI....",
  "...IIIIIIIIII...",
  "..IBBBBBBBBBBI..",
  ".IYIBBBIIBBBIYI.",
  ".IYIBBBIIBBBIYI.",
  "..IIBBBBBBBBII..",
  "...IIIIIIIIII...",
  "...IIII..IIII...",
  "..IIIII..IIIII..",
];
export function PixelScene() {
  return (
    <div
      className="developer-console"
      aria-label="Pixel art developer workspace"
    >
      <div className="console-bar">
        <span>PLAYER_01.EXE</span>
        <span aria-hidden="true">■ ■ ×</span>
      </div>
      <div className="console-scene" aria-hidden="true">
        <span className="scene-plus plus-one">+</span>
        <span className="scene-plus plus-two">+</span>
        <span className="scene-label">HELLO, WORLD!</span>
        <div className="pixel-monitor">
          <div className="monitor-code">
            <span className="code-yellow">&gt; build something</span>
            <span>
              {" "}
              meaningful<span className="code-cursor">_</span>
            </span>
            <br />
            <span className="code-blue">[web] [api] [ai]</span>
            <span className="code-green">✓ ready to create</span>
          </div>
        </div>
        <div className="monitor-stand" />
        <div className="pixel-desk" />
        <div className="pixel-person">
          {sprite.flatMap((row, y) =>
            [...row].map((cell, x) => (
              <i
                key={`${x}-${y}`}
                style={{
                  background:
                    cell === "I"
                      ? "var(--ink)"
                      : cell === "Y"
                        ? "var(--yellow)"
                        : cell === "B"
                          ? "var(--blue)"
                          : "transparent",
                }}
              />
            )),
          )}
        </div>
        <div className="pixel-plant">
          <span />
          <span />
          <span />
          <i />
        </div>
        <div className="scene-ground" />
      </div>
      <div className="console-status">
        <span>
          <i /> BASED IN BANDUNG
        </span>
        <span>INDONESIA</span>
      </div>
    </div>
  );
}
