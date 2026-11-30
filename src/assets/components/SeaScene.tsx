import { useRef, type CSSProperties, type PointerEvent } from "react";
import bottle from "../assets/scene/bottle.webp";
import cork from "../assets/scene/cork.webp";
import headlands from "../assets/scene/headlands.webp";
import parchment from "../assets/scene/parchment.webp";
import ship from "../assets/scene/ship.webp";
import shoreline from "../assets/scene/shoreline.webp";
import sky from "../assets/scene/sky.webp";
import wavesFront from "../assets/scene/waves-front.webp";
import wavesMid from "../assets/scene/waves-mid.webp";
import type { ScenePhase } from "../hooks/useCompass";

/** One illustrated layer. Higher `depth` moves more with the pointer; `sway` is the drift period in seconds. */
function Layer({ name, src, depth, sway }: { name: string; src: string; depth: number; sway?: number }) {
  const imgStyle = sway
    ? ({ "--sway": `${sway}s`, "--sway-delay": `${-depth}s` } as CSSProperties)
    : undefined;
  return (
    <div className="scene-layer" style={{ "--depth": depth } as CSSProperties} aria-hidden="true">
      <img
        src={src}
        alt=""
        draggable={false}
        className={`layer-img layer-${name} ${sway ? "layer-sway" : ""}`}
        style={imgStyle}
      />
    </div>
  );
}

export function SeaScene({
  phase,
  open,
  onDraw,
  showInvitation,
}: {
  phase: ScenePhase;
  /** True while the current bottle is uncorked (its cork stays off). */
  open: boolean;
  onDraw: () => void;
  showInvitation: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function move(event: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--px", String(((event.clientX - box.left) / box.width - 0.5) * 2));
    el.style.setProperty("--py", String(((event.clientY - box.top) / box.height - 0.5) * 2));
  }

  function leave() {
    ref.current?.style.setProperty("--px", "0");
    ref.current?.style.setProperty("--py", "0");
  }

  return (
    <div
      ref={ref}
      className="sea-scene"
      role="presentation"
      onPointerMove={move}
      onPointerLeave={leave}
      onClick={onDraw}
    >
      <div className="sea-base" aria-hidden="true" />
      <Layer name="sky" src={sky} depth={2} />
      <Layer name="headlands" src={headlands} depth={6} />
      <Layer name="ship" src={ship} depth={9} sway={26} />
      <Layer name="waves-mid" src={wavesMid} depth={18} sway={16} />

      <div className={`sea-bottle phase-${phase} ${open ? "is-open" : ""}`}>
        <button type="button" className="sea-bottle-button" aria-label="Draw a message bottle from the sea">
          <span className="bottle-tilt">
            <img src={parchment} alt="" draggable={false} className="bottle-scroll" />
            <img src={bottle} alt="" draggable={false} className="bottle-img" />
            <img src={cork} alt="" draggable={false} className="bottle-cork" />
          </span>
        </button>
      </div>

      {phase !== "idle" && (
        <div key={phase} className="sea-ripples" aria-hidden="true">
          <span />
          <span style={{ animationDelay: ".22s" }} />
          <span style={{ animationDelay: ".44s" }} />
        </div>
      )}

      <Layer name="waves-front" src={wavesFront} depth={34} sway={11} />
      <Layer name="shoreline" src={shoreline} depth={46} />

      {showInvitation && phase === "idle" && <p className="sea-invite">A message has found you. Tap the bottle.</p>}
    </div>
  );
}
