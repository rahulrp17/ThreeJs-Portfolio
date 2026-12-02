import React from "react";
import { Link } from "react-router-dom";
import { skills, site, stats, services, journey } from "../constants/index.js";
import portrait from "../assets/images/about-portrait.webp";
import AboutScene from "./Components/AboutScene.jsx";
import CTA from "./Components/CTA.jsx";
import "./About.css";

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path
      d="M5 12h13M13 6l6 6-6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const About = () => {
  return (
    <section className="about-page">
      <div className="about-wrap">
        {/* ---------------- hero ---------------- */}
        <div className="about-hero">
          <div className="about-hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              01 / About
            </p>

            <h1 className="about-title">
              Hello, I&apos;m <span className="grad-text">Rahul</span>{" "}
              <span className="about-wave">👋</span>
            </h1>

            <p className="about-role">
              {site.role} <span aria-hidden="true">·</span> {site.location}
            </p>

            <p className="about-lead">
              I design and build full-stack web products that feel fast, look
              considered and stay easy to grow. Mostly React on the front,
              Node.js and MongoDB behind it, with Three.js when a page deserves
              to be remembered.
            </p>

            <div className="about-actions">
              <Link to="/projects" className="nb-btn nb-btn--solid">
                View my work <Arrow />
              </Link>
              <a
                href={site.resume}
                download
                className="nb-btn nb-btn--ghost"
              >
                Download CV
              </a>
            </div>

            <ul className="about-quickfacts">
              <li>
                <span className="dot" /> {site.availability}
              </li>
              <li>
                <span className="dot dot--blue" /> Replies within 24 hours
              </li>
            </ul>
          </div>

          <div className="about-hero-visual">
            <AboutScene />
            <span className="float-chip float-chip--1">React</span>
            <span className="float-chip float-chip--2">Node.js</span>
            <span className="float-chip float-chip--3">MongoDB</span>
            <span className="float-chip float-chip--4">Three.js</span>
          </div>
        </div>

        {/* ---------------- stats ---------------- */}
        <dl className="stats-row">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>

        {/* ---------------- story ---------------- */}
        <div className="about-grid">
          <div className="portrait-card">
            <img
              src={portrait}
              alt="Rahul working at his laptop"
              width="960"
              height="1100"
              loading="lazy"
            />
            <span className="portrait-pill portrait-pill--top">
              <span className="dot" /> Working worldwide
            </span>
            <span className="portrait-pill portrait-pill--bottom">
              <strong>09</strong> projects shipped
            </span>
          </div>

          <div className="story-copy">
            <h2 className="section-title">
              A developer&apos;s discipline,
              <br />
              <span className="grad-text">a designer&apos;s eye.</span>
            </h2>

            <p>
              I&apos;m Rahul, an independent developer from Tamil Nadu. Over the
              last two years I have shipped booking platforms, marketplaces,
              dashboards and small utilities — usually owning the whole path from
              the database model to the last hover state.
            </p>
            <p>
              I care about the unglamorous parts: predictable loading states,
              forms that explain themselves, layouts that do not break at 360px,
              and APIs that another developer can read without a call. When a
              project needs personality, I add motion and 3D — deliberately, not
              everywhere.
            </p>

            <dl className="fact-list">
              <div>
                <dt>Name</dt>
                <dd>{site.name}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{site.role}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>MERN, UI engineering, 3D</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{site.location}</dd>
              </div>
            </dl>

            <a href={`mailto:${site.email}`} className="story-mail">
              {site.email}
              <Arrow />
            </a>
          </div>
        </div>

        {/* ---------------- services ---------------- */}
        <section className="about-block">
          <div className="block-head">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              02 / Services
            </p>
            <h2 className="section-title">What I do</h2>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- journey ---------------- */}
        <section className="about-block">
          <div className="block-head">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              03 / Journey
            </p>
            <h2 className="section-title">How I got here</h2>
          </div>

          <ol className="timeline">
            {journey.map((step) => (
              <li className="timeline-item" key={step.year}>
                <span className="timeline-year">{step.year}</span>
                <div className="timeline-body">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------------- skills ---------------- */}
        <section className="about-block">
          <div className="block-head">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              04 / Skills
            </p>
            <h2 className="section-title">My skills</h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-tile" key={skill.name} title={skill.type}>
                <img src={skill.imageUrl} alt={skill.name} loading="lazy" />
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </section>

        <hr className="about-rule" />
        <CTA />
      </div>
    </section>
  );
};

export default About;
