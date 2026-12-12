import { useId, useRef } from "react";
import { projectGroups, type ProjectGroup } from "../data/projects";
import { Reveal } from "./Reveal";
import { CodeEditor } from "./CodeEditor";
import { TestCards } from "./TestCards";
// import { WanderingLaptop } from "./Wanderers";

function ProjectScreenshots({
  title,
  screenshots,
}: {
  title: string;
  screenshots: NonNullable<ProjectGroup["projects"][number]["screenshots"]>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        className="go"
        type="button"
        onClick={() => dialogRef.current?.showModal()}
      >
        View "nook" App Banner
      </button>
      <dialog
        className="project-preview"
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="project-preview-heading">
          <h2 id={titleId}>{title} screenshots</h2>
          <button
            className="project-preview-close"
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close screenshots"
            autoFocus
          >
            &times;
          </button>
        </div>
        {screenshots.map((screenshot) => (
          <img key={screenshot.src} src={screenshot.src} alt={screenshot.alt} />
        ))}
      </dialog>
    </>
  );
}

function ProjectCards({
  group,
  featured = false,
}: {
  group: ProjectGroup;
  featured?: boolean;
}) {
  return (
    <ul className={featured ? "cards freelance-cards" : "cards"}>
      {group.projects.map((p, i) => (
        <Reveal as="li" key={p.title} delay={i * 0.1}>
          <article className="card">
            <h4>{p.title}</h4>
            <p>{p.description}</p>
            {p.link && (
              <a
                className="go"
                href={p.link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {p.link.label}
              </a>
            )}
            {p.screenshots && (
              <ProjectScreenshots title={p.title} screenshots={p.screenshots} />
            )}
          </article>
        </Reveal>
      ))}
    </ul>
  );
}

export function Projects() {
  return (
    <section className="sec" id="projects">
      <Reveal as="h2">
        Project <span className="hl">Profile</span>
      </Reveal>{" "}
      {projectGroups.map((group) => {
        const freelance = group.title === "Freelance Projects";
        const cards = <ProjectCards group={group} featured={freelance} />;
        return (
          <div key={group.title}>
            <Reveal as="h3" className="pg">
              {group.title}
            </Reveal>
            {freelance ? (
              <div className="freelance-project-layout">
                {cards}
                <div className="ide-wrap">
                  <CodeEditor />
                  <TestCards />
                </div>
              </div>
            ) : (
              cards
            )}
          </div>
        );
      })}
      {/* <WanderingLaptop /> */}
    </section>
  );
}
