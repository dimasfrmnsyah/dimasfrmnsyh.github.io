import type { Project } from "@/lib/types";
const symbols: Record<string, string> = {
  Government: "[CITY]",
  POS: "[$_]",
  Mobility: "[GO>]",
  CMS: "[TXT]",
  Infrastructure: "[BUILD]",
  Logistics: "[A→B]",
  EdTech: "[LEARN]",
};
export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <article className="pixel-card project-card">
      <div
        className={`project-art art-${project.category.toLowerCase()}`}
        aria-hidden="true"
      >
        <div className="project-art-window">
          <div className="mini-window-bar">
            <span>■ ■</span>
            <span>×</span>
          </div>
          <span className="project-symbol">
            {symbols[project.category] || "[API]"}
          </span>
          <div className="mini-code">
            <i />
            <i />
            <i />
          </div>
        </div>
        <span className="art-corner">+</span>
        <span className="art-caption">
          {project.category.toUpperCase()}_SYSTEM
        </span>
      </div>
      <div className="project-content">
        <p className="small-label">
          {project.category} / {project.role}
        </p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">
          {project.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <button
          className="project-open"
          type="button"
          onClick={onOpen}
          aria-label={`View ${project.title} details`}
        >
          VIEW PROJECT <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  );
}
