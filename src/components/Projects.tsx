import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Selected Projects</h2>
        <p className="section-sub">
          A few highlights from the software side — including the current
          focus, WasteXAI.
        </p>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <h3>{project.name}</h3>
              <p className="tagline">{project.tagline}</p>
              <p>{project.description}</p>
              <div className="badges">
                {project.tags.map((tag, i) => (
                  <span className={`badge${i % 2 ? " alt" : ""}`} key={i}>
                    {tag}
                  </span>
                ))}
              </div>
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer">
                  Source code ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
