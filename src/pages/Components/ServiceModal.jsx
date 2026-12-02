import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";

const Check = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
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

const ServiceModal = ({ service, index, total, onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
    };
  }, [onClose]);

  if (!service) return null;

  return createPortal(
    <div
      className="svc-modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="svc-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="svc-modal-title"
        style={{ "--sv-accent": service.accent }}
      >
        <div className="svc-modal-top">
          <span className="svc-modal-index">
            {String(index + 1).padStart(2, "0")}
            <span> / {String(total).padStart(2, "0")}</span>
          </span>

          <button
            ref={closeRef}
            type="button"
            className="svc-modal-close"
            onClick={onClose}
            aria-label="Close service details"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <p className="svc-modal-tagline">{service.tagline}</p>
        <h2 id="svc-modal-title">{service.title}</h2>
        <p className="svc-modal-desc">{service.description}</p>

        <dl className="svc-modal-meta">
          <div>
            <dt>Typical timeline</dt>
            <dd>{service.timeline}</dd>
          </div>
          <div>
            <dt>Deliverables</dt>
            <dd>{service.deliverables.length} included</dd>
          </div>
        </dl>

        <div className="svc-modal-cols">
          <div>
            <p className="svc-modal-label">What you get</p>
            <ul className="svc-modal-list">
              {service.deliverables.map((item) => (
                <li key={item}>
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="svc-modal-label">Built with</p>
            <ul className="svc-modal-chips">
              {service.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="svc-modal-actions">
          <Link to="/contact" className="svc-modal-btn svc-modal-btn--solid">
            Start this project <Arrow />
          </Link>
          <button
            type="button"
            className="svc-modal-btn svc-modal-btn--ghost"
            onClick={onClose}
          >
            Keep browsing
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ServiceModal;
