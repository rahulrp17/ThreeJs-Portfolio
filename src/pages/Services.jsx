import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  services,
  serviceProcess,
  engagements,
  site,
} from "../constants/index.js";
import ServiceScene from "./Components/ServiceScene.jsx";
import ServiceModal from "./Components/ServiceModal.jsx";
import CTA from "./Components/CTA.jsx";
import "./Services.css";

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

const Check = () => (
  <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
    <path
      d="M4 12.5 9 17.5 20 6.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Services = () => {
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const selected = services[active] ?? services[0];

  const openService = (index) => {
    setActive(index);
    setOpenIndex(index);
  };

  return (
    <section className="services-page">
      <div className="services-wrap">
        {/* ---------------- hero ---------------- */}
        <header className="sv-hero">
          <div className="sv-hero-copy">
            <p className="sv-eyebrow">
              <span className="sv-eyebrow-line" />
              04 / Services
            </p>

            <h1 className="sv-title">
              What I can{" "}
              <span className="sv-grad">build for you.</span>
            </h1>

            <p className="sv-lead">
              Six ways I work with teams and founders — from a full MERN product
              to a single interactive page. Flip through the cards, or pick one
              below to see what you actually get.
            </p>

            <div className="sv-actions">
              <Link to="/contact" className="sv-btn sv-btn--solid">
                Start a project <Arrow />
              </Link>
              <a href="#sv-list" className="sv-btn sv-btn--ghost">
                See the details
              </a>
            </div>

            <ul className="sv-quickfacts">
              <li>
                <span className="dot" /> {site.availability}
              </li>
              <li>
                <span className="dot dot--blue" /> Remote · IST
              </li>
            </ul>
          </div>

          <div className="sv-hero-visual">
            <ServiceScene
              services={services}
              active={active}
              onSelect={openService}
              onActiveChange={setActive}
            />
          </div>
        </header>

        {/* ---------------- active service readout ---------------- */}
        <section className="sv-focus" aria-live="polite">
          <div className="sv-focus-badge">
            <span>{String(active + 1).padStart(2, "0")}</span>
          </div>

          <div className="sv-focus-body">
            <p className="sv-focus-tagline">{selected.tagline}</p>
            <h2>{selected.title}</h2>
            <p className="sv-focus-desc">{selected.description}</p>

            <ul className="sv-focus-chips">
              {selected.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <button
              type="button"
              className="sv-focus-more"
              onClick={() => openService(active)}
            >
              View full details <Arrow />
            </button>
          </div>

          <dl className="sv-focus-meta">
            <div>
              <dt>Typical timeline</dt>
              <dd>{selected.timeline}</dd>
            </div>
            <div>
              <dt>You get</dt>
              <dd>{selected.deliverables.length} deliverables</dd>
            </div>
          </dl>
        </section>

        {/* ---------------- full service list ---------------- */}
        <section className="sv-block" id="sv-list">
          <div className="sv-block-head">
            <div>
              <p className="sv-eyebrow">
                <span className="sv-eyebrow-line" />
                Offer
              </p>
              <h2 className="sv-section-title">Pick what fits</h2>
            </div>
            <p className="sv-block-note">
              Tap a card to load it into the 3D carousel above.
            </p>
          </div>

          <div className="sv-grid">
            {services.map((service, index) => (
              <button
                type="button"
                key={service.title}
                className={`sv-card${index === active ? " is-active" : ""}`}
                aria-pressed={index === active}
                onClick={() => openService(index)}
                style={{ "--sv-accent": service.accent }}
              >
                <span className="sv-card-top">
                  <span className="sv-card-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="sv-card-time">{service.timeline}</span>
                </span>

                <span className="sv-card-title">{service.title}</span>
                <span className="sv-card-desc">{service.description}</span>

                <span className="sv-card-chips">
                  {service.points.map((point) => (
                    <span key={point}>{point}</span>
                  ))}
                </span>

                <span className="sv-card-list">
                  {service.deliverables.map((item) => (
                    <span key={item} className="sv-card-line">
                      <Check />
                      {item}
                    </span>
                  ))}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ---------------- process ---------------- */}
        <section className="sv-block">
          <div className="sv-block-head">
            <div>
              <p className="sv-eyebrow">
                <span className="sv-eyebrow-line" />
                How it runs
              </p>
              <h2 className="sv-section-title">Four steps, no mystery</h2>
            </div>
            <p className="sv-block-note">
              Same rhythm whether it is a two-week page or a two-month product.
            </p>
          </div>

          <ol className="sv-process">
            {serviceProcess.map((item) => (
              <li className="sv-step" key={item.step}>
                <span className="sv-step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------------- engagements ---------------- */}
        <section className="sv-block">
          <div className="sv-block-head">
            <div>
              <p className="sv-eyebrow">
                <span className="sv-eyebrow-line" />
                Engagement
              </p>
              <h2 className="sv-section-title">Ways to work together</h2>
            </div>
            <p className="sv-block-note">
              Pricing depends on scope — these are the three shapes it usually
              takes.
            </p>
          </div>

          <div className="sv-engage-grid">
            {engagements.map((item) => (
              <article className="sv-engage" key={item.title}>
                <span className="sv-engage-price">{item.price}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>
                      <Check />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <hr className="sv-rule" />
        <CTA />
      </div>

      {openIndex !== null && (
        <ServiceModal
          service={services[openIndex]}
          index={openIndex}
          total={services.length}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
};

export default Services;
