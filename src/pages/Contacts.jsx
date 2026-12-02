import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { site } from "../constants/index.js";
import ContactScene from "./Components/ContactScene.jsx";
import "./Contact.css";

const EMAILJS = {
  serviceId: "service_framg9p",
  templateId: "template_mpwyjnn",
  publicKey: "HV2nSVWgF0Ts1PqIX",
};

const PROJECT_TYPES = [
  "Full-stack web app",
  "Front-end / UI build",
  "Three.js / animation",
  "API or integration",
  "Something else",
];

const CONTACT_METHODS = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    hint: "Best for briefs and files",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    value: site.phone,
    href: `https://wa.me/${site.whatsapp}`,
    hint: "Fastest for quick questions",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 3.5A11 11 0 0 0 3 17.3L2 22l4.8-1.2A11 11 0 1 0 20.5 3.5Z" />
        <path d="M8.4 7.6c-.3.7-.4 1.6.3 2.8a12 12 0 0 0 4.9 4.7c1.2.5 2 .4 2.6-.1l.9-.8-2.2-1.4-1 .7a9 9 0 0 1-3.2-3l.8-1-1.2-2.3-.9.4Z" />
      </svg>
    ),
  },
  {
    label: "Location",
    value: site.location,
    href: "https://maps.google.com/?q=Tamil%20Nadu%2C%20India",
    hint: "Remote-friendly, IST timezone",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.6" />
      </svg>
    ),
  },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: site.github,
    path: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z",
  },
  {
    label: "LinkedIn",
    href: site.linkedin,
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0Z",
  },
  {
    label: "Instagram",
    href: site.instagram,
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z",
  },
];

const NEXT_STEPS = [
  {
    step: "01",
    title: "You send the brief",
    text: "A short note about the product, the deadline and anything already built is enough to start.",
  },
  {
    step: "02",
    title: "We talk it through",
    text: "Within 24 hours I reply with questions, a rough scope and the first honest estimate.",
  },
  {
    step: "03",
    title: "Build and ship",
    text: "Weekly check-ins, a staging link you can click, and no surprise hand-offs at the end.",
  },
];

const Contact = () => {
  const formRef = useRef(null);
  const timerRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: PROJECT_TYPES[0],
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [animation, setAnimation] = useState("idle");

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleFocus = () => setAnimation("walk");
  const handleBlur = () => setAnimation("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (form.message.trim().length < 10) {
      setStatus({
        type: "danger",
        text: "Add a little more detail so I can reply properly.",
      });
      return;
    }

    setLoading(true);
    setAnimation("hit");
    setStatus(null);

    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          to_name: "Rahul",
          to_email: site.email,
          subject: form.projectType,
          message: form.message,
        },
        { publicKey: EMAILJS.publicKey }
      );

      setLoading(false);
      setAnimation("idle");
      setStatus({
        type: "success",
        text: "Message sent. You'll hear back from me within 24 hours.",
      });
      setForm({
        name: "",
        email: "",
        projectType: PROJECT_TYPES[0],
        message: "",
      });

      timerRef.current = window.setTimeout(() => setStatus(null), 6500);
    } catch {
      setLoading(false);
      setAnimation("idle");
      setStatus({
        type: "danger",
        text: "That didn't go through. Try again, or email me directly.",
      });
    }
  };

  return (
    <section className="contact-page">
      <div className="contact-wrap">
        <header className="contact-hero">
          <div>
            <p className="ct-eyebrow">
              <span className="ct-eyebrow-line" />
              04 / Contact
            </p>
            <h1 className="ct-title">
              Let&apos;s build something{" "}
              <span className="ct-grad">worth remembering.</span>
            </h1>
            <p className="ct-lead">
              Have a product to ship, a page that needs personality, or an idea
              still on a napkin? Tell me what you are making and I&apos;ll tell
              you how I can help.
            </p>
          </div>

          <div className="ct-availability">
            <p className="ct-availability-status">
              <span className="ct-dot" aria-hidden="true" />
              {site.availability}
            </p>
            <dl>
              <div>
                <dt>Response time</dt>
                <dd>Under 24 hours</dd>
              </div>
              <div>
                <dt>Working style</dt>
                <dd>Remote · IST</dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="contact-grid">
          <aside className="contact-aside">
            <div className="ct-visual">
              <ContactScene animation={animation} />
              <span className="ct-chip ct-chip--1">Open to work</span>
              <span className="ct-chip ct-chip--2">MERN</span>
              <span className="ct-chip ct-chip--3">Three.js</span>
            </div>

            <div className="ct-methods">
              {CONTACT_METHODS.map((method) => (
                <a
                  className="ct-method"
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    method.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  <span className="ct-method-icon">{method.icon}</span>
                  <span className="ct-method-copy">
                    <span className="ct-method-label">{method.label}</span>
                    <strong>{method.value}</strong>
                    <span className="ct-method-hint">{method.hint}</span>
                  </span>
                  <svg
                    className="ct-method-arrow"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M5 12h13M13 6l6 6-6 6" />
                  </svg>
                </a>
              ))}
            </div>

            <div className="ct-socials">
              <span>Find me online</span>
              <div>
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <div className="ct-form-card">
            <div className="ct-form-head">
              <p className="ct-form-kicker">Project enquiry</p>
              <h2>Tell me about it</h2>
              <p>
                A few honest lines are enough. I read every message myself — no
                autoresponders.
              </p>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="ct-form">
              <div className="ct-field-row">
                <label className="ct-field">
                  <span>Your name</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Rahul Sharma"
                    required
                    value={form.name}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </label>

                <label className="ct-field">
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    required
                    value={form.email}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </label>
              </div>

              <label className="ct-field">
                <span>What do you need?</span>
                <select
                  name="projectType"
                  value={form.projectType}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="ct-field">
                <span>
                  Project details
                  <em>{form.message.length}/800</em>
                </span>
                <textarea
                  name="message"
                  maxLength={800}
                  rows={6}
                  placeholder="What are you building, who is it for, and when does it need to be live?"
                  required
                  value={form.message}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </label>

              <button
                type="submit"
                className="ct-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="ct-spinner" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h13M13 6l6 6-6 6" />
                    </svg>
                  </>
                )}
              </button>

              <p className="ct-form-note">
                No newsletters, no sharing your details. Just a reply.
              </p>

              {status && (
                <div
                  className={`ct-status ct-status--${status.type}`}
                  role="status"
                >
                  {status.text}
                </div>
              )}
            </form>
          </div>
        </div>

        <section className="ct-next">
          <div className="ct-next-head">
            <p className="ct-eyebrow">
              <span className="ct-eyebrow-line" />
              What happens next
            </p>
            <h2>Three steps, no mystery.</h2>
          </div>

          <div className="ct-steps">
            {NEXT_STEPS.map((item) => (
              <article className="ct-step" key={item.step}>
                <span className="ct-step-number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};

export default Contact;
