import { useRef } from "react";
import { useIntroScroll } from "../hooks/useIntroScroll";
import { RoleRoller } from "./RoleRoller";
import { CodeEditor } from "./CodeEditor";
import { HeroBug } from "./HeroBug";
import { ProductJourney } from "./ProductJourney";
import { TestCards } from "./TestCards";

const RESUME_URL = "/nirmal-kumar-resume.pdf";

export function Hero() {
  const track = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const app = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);

  useIntroScroll({ track, intro, app, hint });

  return (
    <div className="track" ref={track}>
      <div className="stage">
        <div className="intro" ref={intro}>
          <h1>
            Leveraging <span>Automation and AI</span> to Drive Quality.
          </h1>
          <div className="hint" ref={hint}>
            Scroll to enter
          </div>
        </div>
        <div className="app" ref={app}>
          <div className="hero-heading">
            <RoleRoller />
            <div className="btns hero-actions">
              <a className="btn p" href="#projects">
                View my projects
              </a>
              <a className="btn" href={RESUME_URL} download>
                Download resume ↓
              </a>
            </div>
          </div>
          <div className="hero-content">
            {/* <div className="hero-summary">
              <p className="hero-copy">
                I bring end-to-end product development experience—from shaping
                business and design requirements through rapid AI-assisted
                prototyping and full-cycle testing to product ownership. I
                bridge quality engineering and product execution to ship
                reliable, user-ready software faster.
              </p>
              <PassRate />
            </div> */}
            <ProductJourney />
            <div className="ide-wrap">
              <CodeEditor />
              <TestCards />
            </div>
          </div>
          <HeroBug />
        </div>
      </div>
    </div>
  );
}
