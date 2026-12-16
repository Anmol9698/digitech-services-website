"use client";

import { CoinsIcon } from "@animateicons/react/lucide/coins-icon";
import { RouteIcon } from "@animateicons/react/lucide/route-icon";
import { ChartColumnIncreasingIcon } from "@animateicons/react/lucide/chart-column-increasing-icon";
import { FileCodeIcon } from "@animateicons/react/lucide/file-code-icon";
import { CodeXmlIcon } from "@animateicons/react/lucide/code-xml-icon";
import { TargetIcon } from "@animateicons/react/lucide/target-icon";
import { LayoutGridIcon as LayoutGrid } from "@animateicons/react/lucide/layout-grid-icon";
import { MailIcon as Mail } from "@animateicons/react/lucide/mail-icon";
import { MapPinIcon as MapPin } from "@animateicons/react/lucide/map-pin-icon";
import { MegaphoneIcon as Megaphone } from "@animateicons/react/lucide/megaphone-icon";
import SiteHeader from "./site-header";
import { MessageSquareIcon as MessageSquare } from "@animateicons/react/lucide/message-square-icon";
import { MousePointerIcon } from "@animateicons/react/lucide/mouse-pointer-icon";
import { PhoneIcon as Phone } from "@animateicons/react/lucide/phone-icon";
import { EyeIcon } from "@animateicons/react/lucide/eye-icon";
import { SearchIcon as Search } from "@animateicons/react/lucide/search-icon";
import { SendIcon as Send } from "@animateicons/react/lucide/send-icon";
import { StarIcon as Star } from "@animateicons/react/lucide/star-icon";
import { TrendingUpIcon as TrendingUp } from "@animateicons/react/lucide/trending-up-icon";
import { XIcon as X } from "@animateicons/react/lucide/x-icon";
import { NewTwitterIcon } from "@animateicons/react/huge/new-twitter-icon";
import { LinkedinIcon } from "@animateicons/react/lucide/linkedin-icon";
import { InstagramIcon as Instagram } from "@animateicons/react/lucide/instagram-icon";
import { WhatsappIcon as WhatsApp } from "@animateicons/react/huge/whatsapp-icon";
import { useEffect, useRef, useState } from "react";
import LiveArt from "./live-art";
import ProcessTimeline from "./process-timeline";
import { industries } from "./industries";
import Reviews from "./reviews";
import SiteChat from "./site-chat";
import { supabase } from "../lib/supabase";

const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/digitech_services_ltd", icon: Instagram },
  { name: "X", href: "https://www.x.com/", icon: NewTwitterIcon },
  { name: "LinkedIn", href: "https://www.linkedin.com/", icon: LinkedinIcon },
];

const projects = [
  {
    title: "Custom Business Ecosystem",
    category: "Complete Web Development, SEO & Lead Generation",
    description:
      "A modern business website designed to present products professionally and turn visitors into enquiries.",
    tags: ["UI/UX", "Responsive", "WhatsApp", "Lead Form"],
    image: { src: "/work/website-preview.webp", alt: "Illustrative business website with service navigation and a request-a-quote button" },
  },
  {
    title: "E-Commerce Storefront",
    category: "Website Design & Development for E-Commerce",
    description:
      "A premium product-focused web experience with a clean visual system and responsive layouts.",
    tags: ["Design", "Development", "Responsive", "Performance"],
    image: { src: "/work/storefront-preview.webp", alt: "Illustrative online storefront with product cards for shoes, a backpack, and headphones" },
  },
  {
    title: "Digital Growth Campaign",
    category: "Google & Meta Ads",
    description:
      "A conversion-focused campaign framework connecting ads, landing pages and lead capture.",
    tags: ["Google Ads", "Meta Ads", "Landing Page", "Leads"],
    image: { src: "/work/campaign-preview.webp", alt: "Illustrative campaign dashboard with sample Google Ads, Meta Ads, and enquiry trends" },
  },
];

const services = [
  {
    icon: CodeXmlIcon,
    title: "Web Development",
    enquiry: "Website Development",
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
    technologyIcon: FileCodeIcon,
  },
  {
    icon: TargetIcon,
    title: "Lead Generation",
    text: "Connect landing pages, forms, WhatsApp and advertising into a simple lead-generation system.",
    technologies: "WhatsApp · Supabase",
    technologyLogos: ["/whatsapp.svg", "/technology/supabase.svg"],
  },
];


export default function Home() {
  const [activeProject, setActiveProject] = useState(null);
  const dialogRef = useRef(null);
  const submissionPending = useRef(false);
  const [formFeedback, setFormFeedback] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeProject && !dialog.open) dialog.showModal();
  }, [activeProject]);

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
    const params = new URLSearchParams(window.location.search);
    const sector = industries.find(item => item.scene === params.get("sector"));
    const product = params.get("product");
    if (!sector || !["ERP", "CRM", "both"].includes(product)) return;
    const service = product === "both" ? "ERP & CRM" : product;
    setFormData(current => ({
      ...current,
      service,
      message: "I'd like to discuss " + service + " options for " + sector.name + ".",
    }));
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  // -----------------------------------------
  // CONTACT FORM → SUPABASE
  // -----------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submissionPending.current) return;

    // Basic validation
    if (!formData.name.trim()) {
      setFormFeedback("Please enter your name.");
      return;
    }

    if (!formData.email.trim()) {
      setFormFeedback("Please enter your email address.");
      return;
    }

    if (!formData.phone.trim()) {
      setFormFeedback("Please enter your phone number.");
      return;
    }

    if (!formData.service) {
      setFormFeedback("Please select a service.");
      return;
    }

    if (!formData.message.trim()) {
      setFormFeedback("Please tell us about your project.");
      return;
    }

    submissionPending.current = true;
    setIsSubmitting(true);
    setFormFeedback("Sending your enquiry…");

    try {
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

      if (error) throw error;

      // Successful submission
      setFormFeedback(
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

      setFormFeedback(
        "Something went wrong while submitting your enquiry. Please try again or contact us on WhatsApp."
      );
    } finally {
      submissionPending.current = false;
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
            logo: "https://digitechservices.in/digitech-logo.jpg",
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

      <SiteHeader />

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
                  <WhatsApp size={19} aria-hidden="true" /> Chat on WhatsApp
                </a>
              </div>
            </div>

            <figure className="hero-globe">
              <div className="hero-visual">
                <div className="orbit orbit-back"></div>
                <div className="orbit orbit-inner orbit-back"></div>
                <LiveArt />
                <div className="orbit orbit-front"></div>
                <div className="orbit orbit-inner orbit-front"></div>
                <div className="hero-sphere"></div>
                <div className="hero-glyph glyph-code"><CodeXmlIcon aria-hidden="true" /></div>
                <div className="hero-glyph glyph-growth"><TrendingUp aria-hidden="true" /></div>
                <strong className="hero-roas">Visibility ↑ 84%</strong>
                <div className="hero-glyph glyph-click"><MousePointerIcon aria-hidden="true" /></div>
              </div>
              <figcaption className="hero-rating">
                <strong>4.9/5 Rating</strong>{" "}
                <span className="hero-rating-divider" aria-hidden="true">•</span>{" "}
                Trusted by 100+ top growth brands
                <div className="hero-rating-stars" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={18} className="rating-star-filled" />
                  ))}
                </div>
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
              {services.map(({ title, enquiry = title, text, technologies, technologyLogos, technologyIcon: TechnologyIcon, icon: Icon }) => (
                <article id={title.toLowerCase().replaceAll(" ", "-")} className="service-row" key={title}>
                  <div className="service-icon"><Icon aria-hidden="true" /></div>
                  <h3>
                    <button
                      type="button"
                      aria-label={`${title} — open contact form`}
                      onClick={() => {
                        setFormData(current => ({ ...current, service: enquiry }));
                        document.getElementById("contact-form").focus({ preventScroll: true });
                        scrollTo("contact-form");
                      }}
                    >
                      {title}
                    </button>
                  </h3>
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
                  <div className="project-preview">
                    <img {...project.image} width="900" height="525" loading="lazy" decoding="async" />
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
                      <EyeIcon size={17} aria-hidden="true" />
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
          <div className="container process-layout">
            <div className="process-heading">
              <div className="eyebrow">HOW WE WORK</div>
              <h2>A simple process. <span>Serious execution.</span></h2>
            </div>
            <ProcessTimeline />
          </div>
        </section>

        {/* ================= INDUSTRIES ================= */}

        <section id="industries" className="industries">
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
                    <img
                      src={`/industries/${scene}.jpg`}
                      alt=""
                      width="800"
                      height="460"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span className="industry-name">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section discovery-call" aria-labelledby="discovery-title">
          <div className="container">
            <div className="eyebrow">Your Next Big Growth Milestone Starts Here</div>
            <h2 id="discovery-title">
              Ready To Outshine <span>The Competition?</span>
            </h2>
            <p>
              <strong>
                Book a 15-minute growth discovery call. We'll map out a custom
                digital marketing campaign and brand strategy for your target market.
              </strong>
            </p>
            <a className="primary-btn" href="tel:+918860272855">
              <Phone size={20} aria-hidden="true" />
              Call to Book Your Session
            </a>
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
                  <WhatsApp size={19} aria-hidden="true" /> WhatsApp us
                </a>
              </div>
            </div>

            {/* ================= SUPABASE CONTACT FORM ================= */}

            <form
              id="contact-form"
              tabIndex={-1}
              aria-label="Project enquiry"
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

                  <option value="ERP &amp; CRM">ERP &amp; CRM</option>
                  <option value="ERP">ERP</option>
                  <option value="CRM">CRM</option>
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

              <small className="form-note" role="status">
                {formFeedback || "We’ll get back to you to discuss your requirements."}
              </small>
            </form>
          </div>
        </section>
        <Reviews />

        <section id="about" className="section why-us" aria-labelledby="why-us-title">
          <div className="container why-us-layout">
            <div>
              <h2 id="why-us-title">Why Every Brand <span>Chooses Us</span></h2>
              <ul className="brand-highlights" role="list">
                <li>
                  <svg viewBox="0 0 32 32" aria-hidden="true">
                    <circle cx="8" cy="15" r="3" fill="#ffc491" />
                    <path d="M2 26v-1a6 6 0 0 1 12 0v1Z" fill="#ffbcac" />
                    <circle cx="17" cy="13" r="4" fill="#fff" />
                    <path d="M9 27v-1a8 8 0 0 1 16 0v1Z" fill="#ff95ad" />
                    <path d="M25 2q1 5 5 6-4 1-5 6-1-5-5-6 4-1 5-6Z" fill="#ffcc54" />
                  </svg>
                  100% In-House Creative &amp; Marketing Squad
                </li>
                <li>
                  <svg viewBox="0 0 32 32" aria-hidden="true">
                    <path d="M14 13h12a4 4 0 0 1 4 4v12l-5-4H14a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4Z" fill="#bca7ff" />
                    <path d="M7 4h11a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H8l-6 5V9a5 5 0 0 1 5-5Z" fill="#fff" />
                    <circle cx="12.5" cy="10" r="2.5" fill="#ffc88f" />
                    <path d="M8 16q4.5-6 9 0" />
                  </svg>
                  Direct Founder &amp; Strategist Access
                </li>
                <li>
                  <svg viewBox="0 0 32 32" aria-hidden="true">
                    <path d="M16 2q6 4 12 4v8q0 10-12 16Q4 24 4 14V6q6 0 12-4Z" fill="#9aead9" />
                    <path d="m9 19 5-5 3 3 6-7m-5 0h5v5" strokeWidth="2.4" />
                  </svg>
                  Guaranteed Performance Metrics
                </li>
              </ul>
            </div>
            <ul className="brand-benefits" role="list">
              <li>
                <CoinsIcon size={28} aria-hidden="true" />
                <div>
                  <h3>A plan that fits your budget</h3>
                  <p>We look at how your customers find you and recommend where to spend first, from local search to paid ads.</p>
                </div>
              </li>
              <li>
                <RouteIcon size={28} aria-hidden="true" />
                <div>
                  <h3>A clear path from click to enquiry</h3>
                  <p>We match your ads to your landing pages and make it easy for customers to call, send a WhatsApp message or fill out a form.</p>
                </div>
              </li>
              <li>
                <ChartColumnIncreasingIcon size={28} aria-hidden="true" />
                <div>
                  <h3>Results you can track</h3>
                  <p>We check that enquiries reach your team and track which campaigns bring them in, so you know where to invest next.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
        <section id="faq" className="section faq" aria-labelledby="faq-title">
          <div className="container faq-inner">
            <div className="faq-heading">
              <h2 id="faq-title">Frequently Asked <span>Questions</span></h2>
              <p>Everything you need to know about partnering with DigiTech to scale your business.</p>
            </div>
            <div className="faq-questions">
              <details>
                <summary>Which service should I start with?</summary>
                <p>If people visit your website but rarely get in touch, start with your landing pages and enquiry forms. If you need more visitors, we can help you choose between SEO, Google Ads and Meta Ads based on how your customers find you.</p>
              </details>
              <details>
                <summary>How much will my project cost?</summary>
                <p>Pricing depends on the work involved. For a website, the number of pages and features matters. For a campaign, tell us which markets you want to reach and how much you plan to spend on ads. <a href="#contact">Share your requirements for a quote.</a></p>
              </details>
              <details>
                <summary>Can you work with my existing website?</summary>
                <p>Yes. Send us your website address and tell us what you want to improve. We’ll review the relevant pages and recommend which changes to make first.</p>
              </details>
              <details>
                <summary>How will I know which campaigns bring in leads?</summary>
                <p>We set up tracking for actions such as form submissions, phone link clicks and WhatsApp clicks. You can compare those actions with the enquiries your team receives to see which campaigns lead to real conversations.</p>
              </details>
              <details>
                <summary>What should I bring to the discovery call?</summary>
                <p>Bring your website link if you have one, a description of your ideal customer and one goal for the next few months. <a href="tel:+918860272855">Call us to book a 15-minute session.</a></p>
              </details>
            </div>
            <aside className="faq-contact" aria-labelledby="faq-contact-title">
              <svg className="faq-art" viewBox="0 0 128 100" fill="none" aria-hidden="true">
                <ellipse cx="63" cy="91" rx="45" ry="5" fill="#51458a" opacity=".1" />
                <g stroke="#40346d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
                  <path fill="#ffb6b8" d="M66 40h30a17 17 0 0 1 17 17v5a17 17 0 0 1-12 16l3 11-18-10H66a17 17 0 0 1-17-17v-5a17 17 0 0 1 17-17Z" />
                  <path fill="#fff" d="M36 12h24a26 26 0 0 1 0 52H46L24 78l4-15a26 26 0 0 1 8-51Z" />
                  <path stroke="#7053c8" strokeWidth="6" d="M40 31c1-11 19-11 19 0 0 7-10 7-10 14m0 9v.2" />
                  <path strokeWidth="5" d="M79 64h.1m9 0h.1m9 0h.1" />
                  <path fill="#ffcf61" d="M100 5q2 13 13 15-11 2-13 15-2-13-13-15 11-2 13-15Z" />
                  <path d="M8 70h9m-4.5-4.5v9" />
                </g>
              </svg>
              <div>
                <h3 id="faq-contact-title">Have a unique question?</h3>
                <p>Our growth strategists are ready to jump on a 15-min discovery call.</p>
              </div>
              <a href="#contact-form">
                <MessageSquare size={18} aria-hidden="true" />
                Chat With Our Team
              </a>
            </aside>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}

      <footer>
        <div className="container footer-main">
          <div className="footer-brand">
            <button
              className="brand"
              onClick={() => scrollTo("home")}
              aria-label="DigiTech home"
            >
              <img src="/digitech-logo.jpg" alt="DigiTech Services Limited" width="152" height="152" />
            </button>
          </div>

          <div className="footer-explore-block">
            <h3>Explore</h3>

            <div className="explore-list">
              <a className="contact-item" href="/products">Products</a>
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
            <h3>Contact Us</h3>

            <div className="contact-list">
              <a
                href="tel:+918860272855"
                className="contact-item"
              >
                <Phone size={16} aria-hidden="true" />
                <span>+91 8860272855</span>
              </a>

              <a
                href="mailto:anmoldeep0190@gmail.com"
                className="contact-item"
              >
                <Mail size={16} aria-hidden="true" />
                <span>anmoldeep0190@gmail.com</span>
              </a>

              <div className="contact-item">
                <MapPin size={16} aria-hidden="true" />
                <span>Greater Noida</span>
              </div>
            </div>
          </div>

          <section className="footer-social-block">
            <h3>Follow Us</h3>
            <div className="contact-list">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a key={name} href={href} className="contact-item" target="_blank" rel="noreferrer">
                  <Icon size={16} aria-hidden="true" />
                  <span>{name}</span>
                </a>
              ))}
            </div>
          </section>

          <nav aria-label="Legal">
            <h3>Legal</h3>
            <div className="contact-list">
              <a className="contact-item" href="/privacy-policy">Privacy Policy</a>
              <a className="contact-item" href="/terms-and-conditions">Terms &amp; Conditions</a>
            </div>
          </nav>
        </div>

        <div className="container footer-bottom">
          <span>
            © 2026 DigiTech Services Limited | All rights reserved.
          </span>

          <span>Digital growth, built properly.</span>

        </div>
      </footer>

      <SiteChat />

      {/* ================= PROJECT MODAL ================= */}

      <dialog
        className="project-modal"
        ref={dialogRef}
        aria-labelledby="project-title"
        onClose={() => setActiveProject(null)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const { top, right, bottom, left } = event.currentTarget.getBoundingClientRect();
          if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
            event.currentTarget.close();
          }
        }}
      >
        {activeProject && (
          <>
            <button
              className="modal-close"
              aria-label="Close project"
              autoFocus
              onClick={() => dialogRef.current.close()}
            >
              <X size={21} aria-hidden="true" />
            </button>

            <div className="modal-preview">
              <img {...activeProject.image} width="900" height="525" decoding="async" />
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
                dialogRef.current.close();
                scrollTo("contact");
              }}
            >
              Discuss a Similar Project
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
