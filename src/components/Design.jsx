// Portfolio.jsx
import React from "react";
import { pageProjects, brandingProjects } from "../data/designData";
import "../styles/design.css";

function Thumbnail({ project }) {
  const images = Array.isArray(project.image) ? project.image : [project.image];

  return (
    <div className="thumb">
      <div className="thumb-images">
        {images.map((img, index) => (
          <img
            key={index}
            className="thumb-img"
            src={img}
            alt={`${project.title}-${index + 1}`}
            loading="lazy"
          />
        ))}
      </div>

      {project.tag && <span className="thumb-tag">{project.tag}</span>}
    </div>
  );
}

function ProjectRow({ project, reverse }) {
  return (
    <div className={`project-row ${reverse ? "reverse" : ""}`}>
      <div className="project-thumb-wrap">
        <Thumbnail project={project} />
      </div>

      <div className="project-info">
        <span className="project-index">{project.id}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-period">{project.period}</p>
        <p className="project-period">{project.category}</p>
        {project.description && (
          <p className="project-description">{project.description}</p>
        )}
        {project.ctaLabel && (
          <div className="project-cta-wrap">
            {(Array.isArray(project.ctaLabel)
              ? project.ctaLabel
              : [project.ctaLabel]
            ).map((label, index) => (
              <a
                key={index}
                href={
                  Array.isArray(project.link)
                    ? project.link[index]
                    : project.link
                }
                target="_blank"
                rel="noopener noreferrer"
                className="project-cta"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <section className="portfolio">
      <div className="inner">
        <header className="portfolio-header">
          <h1 className="portfolio-heading">▶ Design</h1>
        </header>

        <div className="portfolio-section">
          <p className="section-label">Page</p>
          <div className="project-list">
            {pageProjects.map((project, i) => (
              <ProjectRow
                key={project.id}
                project={project}
                reverse={i % 2 === 1}
              />
            ))}
          </div>
        </div>

        <div className="portfolio-section">
          <p className="section-label">Branding</p>
          <div className="project-list">
            {brandingProjects.map((project, i) => (
              <ProjectRow
                key={project.id}
                project={project}
                reverse={i % 2 === 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
