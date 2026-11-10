"use client";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/types";
export function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
      previousFocus?.focus();
    };
  }, []);
  return (
    <dialog
      className="pixel-dialog"
      ref={ref}
      aria-labelledby="project-title"
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex="0"]',
        );
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            onClose();
        }
      }}
    >
      <div className="dialog-bar">
        <span>PROJECT DETAILS</span>
        <button
          autoFocus
          type="button"
          onClick={onClose}
          aria-label="Close project details"
        >
          ×
        </button>
      </div>
      <div className="dialog-content">
        <p className="eyebrow">{project.category}</p>
        <h2 id="project-title">{project.title}</h2>
        <p>{project.description}</p>
        <p>
          <strong>Role:</strong> {project.role}
        </p>
        <div className="tags">
          {project.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <h3>PROJECT FEATURES</h3>
        <ul>
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        {project.highlights && (
          <p className="project-highlight">{project.highlights.join(" · ")}</p>
        )}
        <div className="button-row">
          {project.links.demo && (
            <a
              className="pixel-button"
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
            >
              VISIT WEBSITE ↗
            </a>
          )}
          {project.links.github && (
            <a
              className="pixel-button secondary"
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
            >
              SOURCE CODE ↗
            </a>
          )}
          <a
            className="text-link"
            href={project.image}
            target="_blank"
            rel="noreferrer"
          >
            VIEW ORIGINAL SCREENSHOT ↗
          </a>
        </div>
      </div>
    </dialog>
  );
}
