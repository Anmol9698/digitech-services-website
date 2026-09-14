"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const projects = [
  {
    title: "Real Estate Ecosystem",
    category: "Complete Web Development, SEO & Lead Generation",
    description:
      "A modern business website designed to present products professionally and turn visitors into enquiries.",
    tags: ["UI/UX", "Responsive", "WhatsApp", "Lead Form"],
    accent: "blue",
  },
  {
    title: "E-Commerce Storefront",
    category: "Website Design & Development for E-Commerce",
    description:
      "A premium product-focused web experience with a clean visual system and responsive layouts.",
    tags: ["Design", "Development", "Responsive", "Performance"],
    accent: "teal",
  },
  {
    title: "Digital Growth Campaign",
    category: "Google & Meta Ads",
    description:
      "A conversion-focused campaign framework connecting ads, landing pages and lead capture.",
    tags: ["Google Ads", "Meta Ads", "Landing Page", "Leads"],
    accent: "violet",
  },
];

const services = [
  {
    number: "01",
    title: "Web Development",
    text: "Fast, responsive and conversion-focused websites built around your business goals.",
  },
  {
    number: "02",
    title: "Google Ads",
    text: "Reach high-intent customers when they are actively searching for your products or services.",
  },
  {
    number: "03",
    title: "Meta Ads",
    text: "Build awareness and generate enquiries through targeted Facebook and Instagram campaigns.",
  },
  {
    number: "04",
    title: "SEO",
    text: "Improve search visibility with practical on-page, technical and local SEO foundations.",
  },
  {
    number: "05",
    title: "Lead Generation",
    text: "Connect landing pages, forms, WhatsApp and advertising into a simple lead-generation system.",
  },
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

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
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
            <img
              src="/digitech-logo.jpeg"
              alt="DigiTech Services Limited"
            />
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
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
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </header>

      <main>
        {/* ================= HERO ================= */}

        <section id="home" className="hero">
          <div className="hero-grid"></div>

          <div className="orb orb-one"></div>
          <div className="orb orb-two"></div>

          <div className="container hero-inner">
            <div className="hero-copy reveal">
              <div className="eyebrow">
                <i></i> DIGITAL GROWTH PARTNER <i></i>
              </div>

              <h1>
                Build a stronger
                <span> digital presence.</span>
              </h1>

              <p>
                We design high-performing websites and digital marketing
                systems that help businesses attract attention, generate
                enquiries and grow.
              </p>

              <div className="hero-actions">
                <div className="hero-primary-row">
                  <button
                    className="primary-btn"
                    onClick={() => scrollTo("contact")}
                  >
                    Start a Project <b>↗</b>
                  </button>

                  <button
                    className="text-btn"
                    onClick={() => scrollTo("work")}
                  >
                    Explore our work <span>↓</span>
                  </button>
                </div>

                <a
                  className="whatsapp-btn"
                  href="https://wa.me/918860272855"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect Via Whatsapp <b>↗</b>
                </a>
              </div>

              <div className="hero-proof">
                <div>
                  <strong>Web</strong>
                  <small>Development</small>
                </div>

                <div>
                  <strong>Google</strong>
                  <small>Ads</small>
                </div>

                <div>
                  <strong>Meta</strong>
                  <small>Ads</small>
                </div>

                <div>
                  <strong>SEO</strong>
                  <small>& Growth</small>
                </div>
              </div>
            </div>

            <div className="hero-visual reveal">
              <div className="visual-card">
                <div className="visual-top">
                  <div className="window-dots">
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>

                  <span>DIGITECH / GROWTH SYSTEM</span>
                </div>

                <div className="visual-body">
                  <div className="visual-label">
                    YOUR BUSINESS, ONLINE
                  </div>

                  <div className="visual-title">
                    Turn clicks into
                    <br />
                    <em>customers.</em>
                  </div>

                  <div className="mini-bars">
                    <span style={{ height: "38%" }}></span>
                    <span style={{ height: "55%" }}></span>
                    <span style={{ height: "48%" }}></span>
                    <span style={{ height: "72%" }}></span>
                    <span style={{ height: "88%" }}></span>
                    <span style={{ height: "100%" }}></span>
                  </div>

                  <div className="visual-metrics">
                    <div>
                      <small>VISIBILITY</small>
                      <strong>↑ 84%</strong>
                    </div>

                    <div>
                      <small>ENQUIRIES</small>
                      <strong>↑ 62%</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="floating-note">
                <span className="pulse"></span>
                Strategy → Design → Launch → Growth
              </div>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}

        <section className="marquee">
          <div className="marquee-track">
            <div className="marquee-group">
              <span>BUILD</span>
              <b>✦</b>
              <span>GROW</span>
              <b>✦</b>
              <span>TRANSFORM</span>
              <b>✦</b>

              <span>BUILD</span>
              <b>✦</b>
              <span>GROW</span>
              <b>✦</b>
              <span>TRANSFORM</span>
              <b>✦</b>
            </div>

            <div className="marquee-group" aria-hidden="true">
              <span>BUILD</span>
              <b>✦</b>
              <span>GROW</span>
              <b>✦</b>
              <span>TRANSFORM</span>
              <b>✦</b>

              <span>BUILD</span>
              <b>✦</b>
              <span>GROW</span>
              <b>✦</b>
              <span>TRANSFORM</span>
              <b>✦</b>
            </div>
          </div>
        </section>

        {/* ================= SERVICES ================= */}

        <section id="services" className="section services-section">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="eyebrow">
                  <i></i> WHAT WE DO <i></i>
                </div>

                <h2>
                  Digital solutions built
                  <br />
                  <span>for real business.</span>
                </h2>
              </div>

              <p>
                From your first website to your next lead, we connect design,
                technology and marketing into one practical growth system.
              </p>
            </div>

            <div className="service-list">
              {services.map((service) => (
                <div
                  className="service-row reveal"
                  key={service.number}
                >
                  <span className="service-number">
                    {service.number}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.text}</p>

                  <span className="service-arrow">↗</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WORK ================= */}

        <section id="work" className="section work-section">
          <div className="container">
            <div className="section-head work-head reveal">
              <div>
                <div className="eyebrow">
                  <i></i> SELECTED WORK <i></i>
                </div>

                <h2>
                  Projects that make
                  <br />
                  <span>the work visible.</span>
                </h2>
              </div>

              <p>
                Real builds and digital experiences. Your next project could
                be here.
              </p>
            </div>

            <div className="portfolio-grid">
              {projects.map((project, index) => (
                <article
                  className={`project-card reveal ${
                    index === 0 ? "featured" : ""
                  }`}
                  key={project.title}
                >
                  <div
                    className={`project-preview ${project.accent}`}
                  >
                    <div className="browser">
                      <div className="browser-bar">
                        <div className="window-dots">
                          <i></i>
                          <i></i>
                          <i></i>
                        </div>

                        <span>
                          {project.title
                            .toLowerCase()
                            .replaceAll(" ", "")}
                          .in
                        </span>
                      </div>

                      <div className="mock-site">
                        <div className="mock-nav">
                          <strong>
                            {project.title.split(" ")[0]}
                          </strong>

                          <span>
                            ABOUT&nbsp;&nbsp; SERVICES&nbsp;&nbsp; CONTACT
                          </span>
                        </div>

                        <div className="mock-content">
                          <small>
                            EST. / DIGITAL PRESENCE
                          </small>

                          <h4>{project.title}</h4>

                          <p>
                            Modern. Responsive. Built to convert.
                          </p>

                          <div className="mock-btn">
                            EXPLORE →
                          </div>
                        </div>
                      </div>
                    </div>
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
                      <span>View Project</span>
                      <b>↗</b>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="portfolio-note reveal">
              <span>+</span>

              <p>
                More projects coming soon. We’re building a portfolio
                around businesses that want measurable digital growth.
              </p>
            </div>
          </div>
        </section>

        {/* ================= STATEMENT ================= */}

        <section className="statement">
          <div className="container statement-inner reveal">
            <div className="statement-mark">D</div>

            <p>
              We don't just make things look good.
              <br />
              <strong>We build digital assets that work.</strong>
            </p>
          </div>
        </section>

        {/* ================= PROCESS ================= */}

        <section id="process" className="section process-section">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="eyebrow">
                  <i></i> HOW WE WORK <i></i>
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
                  className="process-card reveal"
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
          <div className="container industries-inner reveal">
            <div>
              <div className="eyebrow">
                <i></i> WHO WE HELP <i></i>
              </div>

              <h2>
                Built for businesses
                <br />
                ready to <span>grow.</span>
              </h2>
            </div>

            <div className="industry-cloud">
              {[
                "Real Estate",
                "Education",
                "Construction",
                "Healthcare",
                "Local Business",
                "Professional Services",
                "Retail",
                "Hospitality",
              ].map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}

        <section id="contact" className="section contact-section">
          <div className="container contact-box reveal">
            <div className="contact-copy">
              <div className="eyebrow">
                <i></i> LET'S TALK <i></i>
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
                  href="https://wa.me/918860272855"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp us ↗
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
                  : "Send Enquiry"}{" "}
                <b>↗</b>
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
            />

            <p>Build • Grow • Transform</p>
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
          onClick={() => setActiveProject(null)}
        >
          <div
            className="project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setActiveProject(null)}
            >
              ×
            </button>

            <div
              className={`modal-preview ${activeProject.accent}`}
            >
              <div className="modal-dots">
                <i></i>
                <i></i>
                <i></i>
              </div>

              <span>PROJECT PREVIEW</span>
            </div>

            <small>{activeProject.category}</small>

            <h2>{activeProject.title}</h2>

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
              Discuss a Similar Project <b>↗</b>
            </button>
          </div>
        </div>
      )}
    </>
  );
}