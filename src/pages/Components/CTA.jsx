import React from "react";
import { Link } from "react-router-dom";
import "./CTA.css";

const CTA = () => {
  return (
    <section className="cta-banner">
      <div className="cta-copy">
        <p className="cta-kicker">
          <span className="cta-kicker-line" />
          Have a project in mind?
        </p>
        <p className="cta-text">Let&apos;s build something together.</p>
        <p className="cta-sub">
          A short brief is enough to start — I reply within 24 hours.
        </p>
      </div>

      <Link to="/contact" className="cta-btn">
        Start a conversation
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h13M13 6l6 6-6 6" />
        </svg>
      </Link>
    </section>
  );
};

export default CTA;
