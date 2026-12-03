import { projectGroups, type ProjectGroup } from "../data/projects";
import { Reveal } from "./Reveal";
import { CodeEditor } from "./CodeEditor";
import { TestCards } from "./TestCards";
// import { WanderingLaptop } from "./Wanderers";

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
