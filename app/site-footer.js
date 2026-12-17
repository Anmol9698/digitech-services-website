"use client";

import { useState } from "react";
import { industries } from "./industries";
import "./site-footer.css";

const email = "anmoldeep0190@gmail.com";

export default function SiteFooter({ services }) {
  const [paused, setPaused] = useState(false);

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-banner">
          <a href={`mailto:${email}`} aria-label={`Email ${email}`}>
            <span className="email-track" data-paused={paused} aria-hidden="true">
              {[0, 1, 2, 3].map(index => (
                <span key={index}>{email}<b>✦</b></span>
              ))}
            </span>
          </a>
          <button type="button" aria-label={paused ? "Resume email animation" : "Pause email animation"}
            onClick={() => setPaused(!paused)}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M4 2L14 8L4 14Z" : "M3 2h4v12H3zM9 2h4v12H9z"} />
            </svg>
          </button>
        </div>

        <div className="footer-columns">
          <nav aria-label="Services">
            <h3>Capabilities</h3>
            {services.map(({ title }) => (
              <a key={title} href={`#${title.toLowerCase().replaceAll(" ", "-")}`}>{title}</a>
            ))}
            <a href="/products">ERP &amp; CRM Products</a>
          </nav>
          <nav aria-label="Company">
            <h3>Studio</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#process">How We Work</a>
            <a href="#work">Our Work</a>
            <a href="#reviews">Client Testimonials</a>
            <a href="#tech-news">Tech News</a>
            <a href="#faq">FAQ</a>
          </nav>
          <nav aria-label="Industry solutions">
            <h3>Industries</h3>
            {industries.map(({ name, scene }) => (
              <a key={scene} href={`/products#industry-${scene}`}>{name}</a>
            ))}
          </nav>
          <nav aria-label="Contact and social links">
            <h3>Direct</h3>
            <a href="#contact-form">Start a Project</a>
            <a href={`mailto:${email}`}>{email}</a>
            <a href="tel:+918860272855">+91 8860272855</a>
            <a href="https://wa.me/918860272855" target="_blank" rel="noreferrer">WhatsApp</a>
            <a href="https://www.instagram.com/digitech_services_ltd" target="_blank" rel="noreferrer">Instagram</a>
            <span>Greater Noida</span>
          </nav>
        </div>

        <a className="footer-wordmark" href="#home" aria-label="DigiTech Services Limited – back to top" />
        <div className="footer-legal">
          <span>© 2026 DigiTech Services Limited. All rights reserved.</span>
          <nav aria-label="Legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-and-conditions">Terms &amp; Conditions</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
