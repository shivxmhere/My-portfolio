import { useEffect, useState, useCallback } from "react";
import { PROFILE } from "../data";
import "./CinematicIntro.css";

interface CinematicIntroProps {
  onComplete: () => void;
  forceReplay?: boolean;
}

export default function CinematicIntro({
  onComplete,
  forceReplay = false,
}: CinematicIntroProps) {
  const [visible, setVisible] = useState(false);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem("ss_intro_seen", "1");
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let alreadySeen = false;
    try {
      alreadySeen = !forceReplay && sessionStorage.getItem("ss_intro_seen") === "1";
    } catch {
      alreadySeen = false;
    }

    if (reducedMotion || alreadySeen) {
      onComplete();
      return;
    }

    setVisible(true);
    const timeout = window.setTimeout(finishIntro, 9000);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [forceReplay, finishIntro, onComplete]);

  if (!visible) return null;

  return (
    <main
      className="cinematic-intro"
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic Portfolio Introduction"
    >
      <div className="ci-stars" aria-hidden="true" />
      <div className="ci-grid" aria-hidden="true" />
      <div className="ci-horizon" aria-hidden="true" />

      <div className="ci-monogram" aria-hidden="true">S</div>

      <div className="ci-orbit" aria-hidden="true" />
      <div className="ci-orbit ci-orbit-two" aria-hidden="true" />

      <div className="ci-stage">
        <section className="ci-portrait">
          <div className="ci-portrait-ring" aria-hidden="true" />
          <img
            src={PROFILE.photo.primary}
            alt={PROFILE.name}
            loading="eager"
            decoding="async"
          />
        </section>

        <section className="ci-identity">
          <span className="ci-eyebrow">THE PERSONAL PORTFOLIO OF</span>
          <h1>
            SHIVAM
            <span>SINGH</span>
          </h1>
          <p>Data Analyst · CS &amp; Data Analytics</p>
          <p className="ci-college">IIT PATNA</p>
        </section>

        <section className="ci-expertise">
          <span>ARTIFICIAL INTELLIGENCE</span>
          <span>DATA SCIENCE</span>
          <span>SOFTWARE ENGINEERING</span>
          <span>RESEARCH &amp; INNOVATION</span>
        </section>

        <div className="ci-statement">
          Building intelligent systems.
          <span>Creating meaningful technology.</span>
        </div>
      </div>

      <div className="ci-portal" aria-hidden="true" />

      <div className="ci-signature">BUILD · INNOVATE · INSPIRE</div>

      <button
        className="ci-skip"
        onClick={finishIntro}
        type="button"
      >
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </main>
  );
}
