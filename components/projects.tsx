"use client";
import { useState } from "react";
import { projects } from "@/data/projects";
import type { Project } from "@/lib/types";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Container } from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { ProjectModal } from "@/components/project-modal";
const categories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];
export function Projects() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const filtered = projects.filter(
    (p) => category === "All" || p.category === category,
  );
  return (
    <Section id="projects">
      <Container>
        <div className="projects-heading">
          <SectionHeading
            eyebrow="02 / SELECT YOUR QUEST"
            title="Real work. Real worlds."
            description="Web and API projects across logistics, education, government, and everyday business."
          />
          <span className="project-total">
            {String(projects.length).padStart(2, "0")}
            <span>PROJECTS</span>
          </span>
        </div>
        <div className="project-filters" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          {filtered.length} projects shown
        </p>
        <div className="project-grid">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />
          ))}
        </div>
      </Container>
      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </Section>
  );
}
