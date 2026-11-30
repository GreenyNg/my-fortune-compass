import { ArrowRight, Compass, Anchor } from "lucide-react";
import headlands from "../assets/scene/headlands.webp";
import ship from "../assets/scene/ship.webp";
import sky from "../assets/scene/sky.webp";
import { config } from "../config";
import type { Names } from "../data/types";
import { BrandCompass } from "./BrandCompass";

/**
 * Drop your landing illustration at src/assets/hero.png (or .jpg/.webp).
 * Until it exists, the sea-scene art is used as the hero.
 */
const heroFiles = import.meta.glob("../assets/hero.{png,jpg,jpeg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const heroUrl = Object.values(heroFiles)[0];

export function Welcome({ names, onBegin }: { names: Names; onBegin: () => void }) {
  return (
    <div className="welcome">
      <header className="welcome-header">
        <BrandCompass />
        <span className="wordmark-small">
          The Fortune <span>Compass</span>
        </span>
      </header>

      <main className="welcome-main">
        <section className="welcome-copy">
          <h1 className="wordmark">
            The Fortune
            <br />
            Compass
          </h1>
          <div className="divider" aria-hidden="true">
            <span />
            <BrandCompass size={24} />
            <span />
          </div>
          <p className="intro">{config.introduction}</p>
          <button type="button" className="btn btn-primary btn-lg" onClick={onBegin}>
            <Compass size={18} /> Begin the Voyage <ArrowRight size={16} />
          </button>
        </section>

        <figure className="hero">
          {heroUrl ? (
            <img
              src={heroUrl}
              alt="A sea captain on sunlit green coastal lawns, with a sailing ship and the open ocean beyond"
            />
          ) : (
            <div className="hero-fallback" role="img" aria-label="A sailing ship off a green coastline under a warm sky">
              <img src={sky} alt="" className="hero-sky" />
              <img src={headlands} alt="" className="hero-headlands" />
              <img src={ship} alt="" className="hero-ship" />
            </div>
          )}
          <figcaption>
            <span className="dot" /> Somewhere between the green fields and the sea
          </figcaption>
        </figure>
      </main>

      <footer className="welcome-footer">
        <span>One phone on the table. One question at a time.</span>
        <span className="names">
          <Anchor size={13} /> {names[0]} &amp; {names[1]}
        </span>
      </footer>
    </div>
  );
}
