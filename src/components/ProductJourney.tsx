import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const STAGES = [
  {
    title: "Product Ownership",
    description: "Vision, roadmap, and product decisions",
  },
  {
    title: "AI-Assisted UI/UX Design",
    description: "Research, flows, and usable interfaces",
  },
  {
    title: "Vibe Coding Application Development",
    description: "AI-assisted, rapid application development",
  },
  {
    title: "AI-Driven Quality Engineering",
    description: "Automation, reliability, and release confidence",
  },
  {
    title: "Deployment and Support",
    description: "Release, monitor, and improve",
  },
] as const;

const COMPLETE = STAGES.length;
const TICK_MS = 1400;

export function ProductJourney() {
  const reducedMotion = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const panel = root.current;
    const app = panel?.closest(".app");
    if (!panel || !app) return;

    if (reducedMotion) {
      setStep(COMPLETE);
      return;
    }

    let timer: number | undefined;
    const stop = () => {
      if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };
    const sync = () => {
      if (!app.classList.contains("live")) {
        stop();
        setStep(0);
        return;
      }
      if (timer !== undefined) return;
      setStep(0);
      timer = window.setInterval(() => {
        setStep((current) => (current + 1) % (COMPLETE + 1));
      }, TICK_MS);
    };

    const observer = new MutationObserver(sync);
    observer.observe(app, { attributes: true, attributeFilter: ["class"] });
    sync();

    return () => {
      observer.disconnect();
      stop();
    };
  }, [reducedMotion]);

  const complete = step === COMPLETE;
  const progress = Math.min(step / (STAGES.length - 1), 1);

  return (
    <div
      className="product-journey"
      ref={root}
      role="region"
      aria-labelledby="journey-title"
    >
      <div className="journey-header">
        <div>
          <span className="journey-kicker">Idea to production</span>
          <h2 className="journey-title" id="journey-title">
            End-to-end Product Development
          </h2>
        </div>
        <span className="journey-counter">
          {complete ? "COMPLETE" : `${String(step + 1).padStart(2, "0")} / 05`}
        </span>
      </div>

      <div className="journey-track">
        <div className="journey-rail" aria-hidden="true">
          <i style={{ transform: `scaleY(${progress})` }} />
        </div>
        <ol className="journey-stages">
          {STAGES.map((stage, index) => {
            const done = complete || index < step;
            const active = !complete && index === step;
            return (
              <li
                className={`journey-stage${done ? " done" : ""}${active ? " active" : ""}`}
                key={stage.title}
                aria-current={active ? "step" : undefined}
              >
                <span className="journey-marker" aria-hidden="true">
                  {done ? "✓" : String(index + 1).padStart(2, "0")}
                </span>
                <span className="journey-copy">
                  <span className="journey-name">{stage.title}</span>
                  <span className="journey-description">
                    {stage.description}
                  </span>
                </span>
                <span className="journey-state" aria-hidden="true">
                  {done ? "DONE" : active ? "NOW" : ""}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
