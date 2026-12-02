import React from "react";
import { Link } from "react-router-dom";
import { site, socialLinks } from "../../constants/index.js";
import RR from "../../assets/images/RR.png";
import "./Footer.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="Rahul — home">
              <img src={RR} alt="" />
            </Link>
            <div>
              <p className="footer-name">Rahul</p>
              <p className="footer-role">{site.role} · {site.location}</p>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="footer-socials">
            {socialLinks.map((link) => {
              const isExternal = link.link.startsWith("http");
              const content = (
                <img src={link.iconUrl} alt="" loading="lazy" />
              );

              return isExternal ? (
                <a
                  key={link.name}
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  title={link.name}
                >
                  {content}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.link}
                  aria-label={link.name}
                  title={link.name}
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Rahul. All rights reserved.</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
