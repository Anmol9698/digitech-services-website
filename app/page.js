"use client";

import {
  Braces, Building2, Code2, Crosshair, LayoutGrid, Mail, MapPin, Megaphone,
  Menu, MessageSquare, MousePointer2, Phone, ScanEye, Search, Send, ShoppingBag,
  Star, TrendingUp, X,
} from "lucide-react";
import { useState } from "react";
import IndustryArt from "./industry-art";
import LiveArt from "./live-art";
import { supabase } from "../lib/supabase";

const projects = [
  {
    title: "Custom Business Ecosystem",
    category: "Complete Web Development, SEO & Lead Generation",
    description:
      "A modern business website designed to present products professionally and turn visitors into enquiries.",
    tags: ["UI/UX", "Responsive", "WhatsApp", "Lead Form"],
    accent: "blue",
    icon: Building2,
  },
  {
    title: "E-Commerce Storefront",
    category: "Website Design & Development for E-Commerce",
    description:
      "A premium product-focused web experience with a clean visual system and responsive layouts.",
    tags: ["Design", "Development", "Responsive", "Performance"],
    accent: "cyan",
    icon: ShoppingBag,
  },
  {
    title: "Digital Growth Campaign",
    category: "Google & Meta Ads",
    description:
      "A conversion-focused campaign framework connecting ads, landing pages and lead capture.",
    tags: ["Google Ads", "Meta Ads", "Landing Page", "Leads"],
    accent: "violet",
    icon: TrendingUp,
  },
];

const services = [
  {
    icon: Code2,
    title: "Web Development",
    text: "Fast, responsive and conversion-focused websites built around your business goals.",
    technologies: "Next.js · React",
    technologyLogos: ["/technology/nextdotjs.svg", "/technology/react.svg"],
  },
  {
    icon: Search,
    title: "Google Ads",
    text: "Reach high-intent customers when they are actively searching for your products or services.",
    technologies: "Google Search Ads",
    technologyLogos: ["/technology/googleads.svg"],
  },
  {
    icon: Megaphone,
    title: "Meta Ads",
    text: "Build awareness and generate enquiries through targeted Facebook and Instagram campaigns.",
    technologies: "Facebook · Instagram",
    technologyLogos: ["/technology/facebook.svg", "/technology/instagram.svg"],
  },
  {
    icon: TrendingUp,
    title: "SEO",
    text: "Improve search visibility with practical on-page, technical and local SEO foundations.",
    technologies: "Schema.org · JSON-LD",
    technologyIcon: Braces,
  },
  {
    icon: Crosshair,
    title: "Lead Generation",
    text: "Connect landing pages, forms, WhatsApp and advertising into a simple lead-generation system.",
    technologies: "WhatsApp · Supabase",
    technologyLogos: ["/whatsapp.svg", "/technology/supabase.svg"],
  },
];

const industries = [
  { name: "Real Estate", scene: "property" },
  { name: "Education", scene: "education" },
  { name: "Construction", scene: "construction" },
  { name: "Healthcare", scene: "healthcare" },
  { name: "Local Businesses", scene: "storefront" },
  { name: "Professional Services", scene: "office" },
  { name: "Retail", scene: "retail" },
  { name: "Hospitality", scene: "hospitality" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  // Contact form state
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  // -----------------------------------------
  // CONTACT FORM → SUPABASE
  // -----------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!formData.email.trim()) {
    alert("Please enter your email address.");
    return;
    }

    if (!formData.phone.trim()) {
    alert("Please enter your phone number.");
    return;
    }

    if (!formData.service) {
      alert("Please select a service.");
      return;
    }

    if (!formData.message.trim()) {
      alert("Please tell us about your project.");
      return;
    }

    try {
      setIsSubmitting(true);

      const { error } = await supabase
        .from("contact_submissions")
        .insert({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          company: formData.company.trim() || null,
          service: formData.service,
          message: formData.message.trim(),
        });

      if (error) {
        console.error("Supabase error:", error);
        throw error;
      }

      // Successful submission
      alert(
        "Thank you! Your enquiry has been submitted successfully. We’ll get back to you shortly."
      );

      // Clear form
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form submission error:", error);

      alert(
        "Something went wrong while submitting your enquiry. Please try again or contact us on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "DigiTech Services Limited",
            url: "https://digitechservices.in",
            logo: "https://digitechservices.in/digitech-logo.jpeg",
            description:
              "DigiTech Services Limited builds modern websites, SEO strategies, Google Ads and Meta Ads systems that help businesses grow online and generate qualified enquiries.",
            areaServed: "IN",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Greater Noida",
              addressCountry: "IN",
            },
            telephone: "+91-8860272855",
            email: "anmoldeep0190@gmail.com",
            sameAs: ["https://wa.me/918860272855"],
            priceRange: "$$",
            serviceType: [
              "Web Development",
              "Search Engine Optimization",
              "Google Ads",
              "Meta Ads",
              "Lead Generation",
            ],
          }),
        }}
      />

      {/* ================= NAVIGATION ================= */}

      <header className="nav-wrap">
        <nav className="nav container">
          <button
            className="brand"
            onClick={() => scrollTo("home")}
            aria-label="DigiTech home"
          >
            <span className="brand-mark" aria-hidden="true">
              <img src="/digitech-logo.jpeg" alt="" width="969" height="969" />
            </span>
            <span className="brand-name">
              DigiTech <small>Services Limited</small>
            </span>
          </button>

          <div id="main-navigation" className={`nav-links ${menuOpen ? "open" : ""}`}>
            <button onClick={() => scrollTo("home")}>Home</button>

            <button onClick={() => scrollTo("services")}>
              Services
            </button>

            <button onClick={() => scrollTo("work")}>
              Our Work
            </button>

            <button onClick={() => scrollTo("process")}>
              Process
            </button>

            <button
              className="nav-cta"
              onClick={() => scrollTo("contact")}
            >
              Start a Project
            </button>
          </div>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </nav>
      </header>

      <main>
        {/* ================= HERO ================= */}

        <section id="home" className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">Web development & digital marketing</div>

              <h1>Build a stronger <span>digital presence.</span></h1>

              <p>
                We build websites and digital campaigns that help businesses
                reach more people and generate enquiries.
              </p>

              <div className="hero-actions">
                <button className="primary-btn" onClick={() => scrollTo("contact")}>
                  <MessageSquare size={18} aria-hidden="true" />
                  Start a Project
                </button>
                <button className="text-btn" onClick={() => scrollTo("work")}>
                  <LayoutGrid size={18} aria-hidden="true" />
                  Explore Our Work
                </button>
                <a className="whatsapp-btn" href="https://wa.me/918860272855" target="_blank" rel="noreferrer">
                  <span className="whatsapp-icon" aria-hidden="true" /> Chat on WhatsApp
                </a>
              </div>
            </div>

            <figure className="hero-globe">
              <div className="hero-visual">
                <LiveArt variant="hero" />
                <div className="orbit orbit-outer"></div>
                <div className="orbit orbit-inner"></div>
                <div className="hero-sphere"></div>
                <div className="hero-glyph glyph-code"><Code2 aria-hidden="true" /></div>
                <div className="hero-glyph glyph-growth"><TrendingUp aria-hidden="true" /></div>
                <strong className="hero-roas">+420% ROAS LIFT</strong>
                <div className="hero-glyph glyph-click"><MousePointer2 aria-hidden="true" /></div>
              </div>
              <figcaption className="hero-rating">
                <span className="hero-rating-score">
                  <strong>4.9/5 Rating</strong>
                  <span className="hero-rating-stars" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={11} fill="currentColor" />
                    ))}
                  </span>
                </span>{" "}
                <span className="hero-rating-divider" aria-hidden="true">•</span>{" "}
                Trusted by 100+ top growth brands
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ================= SERVICES ================= */}

        <section id="services" className="section services-section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  WHAT WE DO
                </div>

                <h2>
                  How we help <span>you grow.</span>
                </h2>
              </div>

              <p>
                From your first website to your next lead, we connect design,
                technology and marketing into one practical growth system.
              </p>
            </div>

            <div className="service-list">
              {services.map(({ title, text, technologies, technologyLogos, technologyIcon: TechnologyIcon, icon: Icon }) => (
                <article className="service-row" key={title}>
                  <div className="service-icon"><Icon aria-hidden="true" /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="service-watermark" role="img" aria-label={technologies}>
                    {technologyLogos?.map((src) => (
                      <img key={src} src={src} alt="" width="36" height="36" loading="lazy" />
                    ))}
                    {TechnologyIcon && <TechnologyIcon size={36} aria-hidden="true" />}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WORK ================= */}

        <section id="work" className="section work-section">
          <div className="container">
            <div className="section-head work-head">
              <div>
                <div className="eyebrow">
                  SELECTED WORK
                </div>

                <h2>
                  Websites and <span>campaigns.</span>
                </h2>
              </div>

              <p>
                A look at our work across websites, e-commerce and digital campaigns.
              </p>
            </div>

            <div className="portfolio-grid">
              {projects.map((project) => (
                <article
                  className="project-card" key={project.title}>
                  <div className={`project-preview ${project.accent}`} aria-hidden="true">
                    <LiveArt variant={project.accent} />
                    <div className="project-art"><project.icon /></div>
                  </div>

                  <div className="project-info">
                    <div>
                      <small>{project.category}</small>

                      <h3>{project.title}</h3>

                      <p>{project.description}</p>

                      <div className="tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>

                    <button
                      className="project-link"
                      onClick={() => setActiveProject(project)}
                      aria-label={`View ${project.title}`}
                    >
                      <ScanEye size={17} aria-hidden="true" />
                      <span>View Project</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* ================= PROCESS ================= */}

        <section id="process" className="section process-section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  HOW WE WORK
                </div>

                <h2>
                  A simple process.
                  <br />
                  <span>Serious execution.</span>
                </h2>
              </div>
            </div>

            <div className="process-grid">
              {[
                [
                  "01",
                  "Discover",
                  "Understand your business, audience, goals and opportunities.",
                ],
                [
                  "02",
                  "Strategize",
                  "Choose the right mix of website, ads, SEO and lead generation.",
                ],
                [
                  "03",
                  "Build",
                  "Design and develop an experience that is fast, clear and conversion-focused.",
                ],
                [
                  "04",
                  "Launch",
                  "Deploy, connect tracking and put your digital system to work.",
                ],
                [
                  "05",
                  "Optimize",
                  "Use performance data to improve visibility, leads and results.",
                ],
              ].map(([n, t, d]) => (
                <div
                  className="process-card"
                  key={n}
                >
                  <span>{n}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= INDUSTRIES ================= */}

        <section className="industries">
          <div className="container industries-inner">
            <div>
              <div className="eyebrow">
                WHO WE HELP
              </div>

              <h2>Built for businesses ready to <span>grow.</span></h2>
            </div>

            <ul className="industry-grid" role="list">
              {industries.map(({ name, scene }) => (
                <li className="industry-card" key={name}>
                  <div className="industry-scene" aria-hidden="true">
                    <IndustryArt scene={scene} />
                  </div>
                  <span className="industry-name">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= CONTACT ================= */}

        <section id="contact" className="section contact-section">
          <div className="container contact-box">
            <div className="contact-copy">
              <div className="eyebrow">
                LET'S TALK
              </div>

              <h2>
                Have a business
                <br />
                <span>ready to grow?</span>
              </h2>

              <p>
                Tell us what you’re building. We’ll help you figure out
                the next digital step.
              </p>

              <div className="contact-details">
                <a
                  className="whatsapp-btn"
                  href="https://wa.me/918860272855"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="whatsapp-icon" aria-hidden="true" /> WhatsApp us
                </a>
              </div>
            </div>

            {/* ================= SUPABASE CONTACT FORM ================= */}

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              {/* NAME */}

              <label>
                Your name

                <input
                  required
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                />
              </label>

              {/* COMPANY */}

              <label>
                Business name

                <input
                  type="text"
                  placeholder="Business / company name"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      company: e.target.value,
                    })
                  }
                />
              </label>

                {/* EMAIL */}
                
                <label>
                Email address

                <input
                required
                type="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                />
              </label>

              {/* PHONE */}
              
              <label>
              Phone / WhatsApp

              <input
              required
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
            />
            </label>

              {/* SERVICE */}

              <label>
                What do you need?

                <select
                  required
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      service: e.target.value,
                    })
                  }
                >
                  <option value="" disabled>
                    Select a service
                  </option>

                  <option value="Website Development">
                    Website Development
                  </option>

                  <option value="Google Ads">
                    Google Ads
                  </option>

                  <option value="Meta Ads">
                    Meta Ads
                  </option>

                  <option value="SEO">
                    SEO
                  </option>

                  <option value="Lead Generation">
                    Lead Generation
                  </option>

                  <option value="Multiple services">
                    Multiple services
                  </option>
                </select>
              </label>

              {/* PROJECT MESSAGE */}

              <label>
                Tell us about your project

                <textarea
                  required
                  rows="4"
                  placeholder="A few details about your business and goals..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }
                />
              </label>

              {/* SUBMIT */}

              <button
                className="primary-btn"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Sending..."
                  : "Send Enquiry"}
                <Send size={17} aria-hidden="true" />
              </button>

              <small className="form-note">
                We’ll get back to you to discuss your requirements.
              </small>
            </form>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}

      <footer>
        <div className="container footer-main">
          <div className="footer-brand">
            <img
              src="/digitech-logo.jpeg"
              alt="DigiTech Services Limited"
              width="969"
              height="969"
            />
          </div>

          <div className="footer-explore-block">
            <h3>Explore</h3>

            <div className="explore-list">
              <button onClick={() => scrollTo("services")}>
                Services
              </button>

              <button onClick={() => scrollTo("work")}>
                Our Work
              </button>

              <button onClick={() => scrollTo("contact")}>
                Start a Project
              </button>
            </div>
          </div>

          <div className="footer-contact-block">
            <h3>Contact</h3>

            <div className="contact-list">
              <a
                href="tel:+918860272855"
                className="contact-item"
              >
                <Phone size={16} />
                <span>+91 8860272855</span>
              </a>

              <a
                href="mailto:anmoldeep0190@gmail.com"
                className="contact-item"
              >
                <Mail size={16} />
                <span>anmoldeep0190@gmail.com</span>
              </a>

              <div className="contact-item">
                <MapPin size={16} />
                <span>Greater Noida</span>
              </div>
            </div>
          </div>

          <div className="footer-social-block">
            <a
              href="https://www.instagram.com/digitech_services_ltd"
              className="contact-item"
              target="_blank"
              rel="noreferrer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              <span>Instagram</span>
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>
            © 2026 DigiTech Services Limited | All rights reserved.
          </span>

          <span>Digital growth, built properly.</span>

        </div>
      </footer>

      {/* ================= PROJECT MODAL ================= */}

      {activeProject && (
        <div
          className="modal-backdrop"
          onKeyDown={(event) => {
            if (event.key === "Escape") setActiveProject(null);
          }}
          onClick={() => setActiveProject(null)}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close project"
              autoFocus
              onClick={() => setActiveProject(null)}
            >
              <X size={21} aria-hidden="true" />
            </button>

            <div
              className={`modal-preview ${activeProject.accent}`}
            >
              <div className="project-art"><activeProject.icon aria-hidden="true" /></div>
            </div>

            <small>{activeProject.category}</small>

            <h2 id="project-title">{activeProject.title}</h2>

            <p>{activeProject.description}</p>

            <div className="tags">
              {activeProject.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <button
              className="primary-btn"
              onClick={() => {
                setActiveProject(null);
                scrollTo("contact");
              }}
            >
              Discuss a Similar Project
            </button>
          </div>
        </div>
      )}
    </>
  );
}
