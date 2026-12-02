import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { project, projectCategories } from "../constants/index.js";
import ProjectCarousel from "./Components/ProjectCarousel.jsx";
import "./Projects.css";

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h13M13 6l6 6-6 6" />
  </svg>
);

const GithubMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
  </svg>
);

const Projects = () => {
  const [active, setActive] = useState("All");

  const visible = useMemo(
    () =>
      active === "All"
        ? project
        : project.filter((item) => item.category === active),
    [active]
  );

  return (
    <section className="projects-page">
      <div className="projects-wrap">
        <header className="projects-hero">
          <div>
            <p className="pj-eyebrow">
              <span className="pj-eyebrow-line" />
              03 / Work
            </p>
            <h1 className="pj-title">
              Selected work,{" "}
              <span className="pj-grad">shipped end to end.</span>
            </h1>
            <p className="pj-lead">
              Booking platforms, marketplaces, dashboards and small focused
              builds. Each one started as a blank folder — React in the front,
              Node and MongoDB behind it, with the boring parts done properly.
            </p>
          </div>

          <div className="pj-count" aria-hidden="true">
            <strong>{String(project.length).padStart(2, "0")}</strong>
            <span>projects shipped</span>
          </div>
        </header>

        <ProjectCarousel projects={project} />

        <section className="pj-archive" aria-labelledby="pj-archive-title">
          <div className="pj-archive-head">
            <div>
              <p className="pj-eyebrow">
                <span className="pj-eyebrow-line" />
                Archive
              </p>
              <h2 id="pj-archive-title">Browse all projects</h2>
            </div>
            <p className="pj-archive-note">
              Prefer a flat view? Filter the full catalogue below.
            </p>
          </div>

          <div className="pj-filter" role="group" aria-label="Filter projects">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={`pj-filter-btn${
                  active === category ? " is-active" : ""
                }`}
                aria-pressed={active === category}
                onClick={() => setActive(category)}
              >
                {category}
                <span className="pj-filter-count">
                  {category === "All"
                    ? project.length
                    : project.filter((item) => item.category === category)
                        .length}
                </span>
              </button>
            ))}
          </div>

          <div className="pj-grid">
            {visible.map((item) => (
              <article
                className={`pj-card${item.featured ? " is-featured" : ""}`}
                key={item.title}
              >
                <div className="pj-media">
                  <img
                    src={item.image}
                    alt={`${item.title} preview`}
                    loading="lazy"
                    width="640"
                    height="400"
                  />
                  <span className="pj-year">{item.year}</span>
                  <span className="pj-category">{item.category}</span>
                </div>

                <div className="pj-body">
                  <div className="pj-title-row">
                    <h2>{item.title}</h2>
                    {item.featured && (
                      <span className="pj-featured-flag">Featured</span>
                    )}
                  </div>

                  <p className="pj-desc">{item.description}</p>

                  <ul className="pj-tech" aria-label="Tech stack">
                    {item.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  <div className="pj-actions">
                    <a
                      className="pj-link pj-link--solid"
                      href={item.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo <Arrow />
                    </a>
                    <a
                      className="pj-link pj-link--ghost"
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.title} source on GitHub`}
                    >
                      <GithubMark />
                      Code
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {visible.length === 0 && (
            <p className="pj-empty">Nothing here yet — check another category.</p>
          )}
        </section>

        <aside className="pj-cta">
          <div>
            <p className="pj-eyebrow">
              <span className="pj-eyebrow-line" />
              Next up
            </p>
            <h2>Your project could be on this page.</h2>
            <p>
              I take on a small number of builds at a time so each one gets
              proper attention. Tell me what you have in mind.
            </p>
          </div>
          <Link className="pj-cta-btn" to="/contact">
            Start a conversation
            <Arrow />
          </Link>
        </aside>
      </div>
    </section>
  );
};

export default Projects;
