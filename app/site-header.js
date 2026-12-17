"use client";

import { useEffect, useRef, useState } from "react";
import { SearchIcon } from "@animateicons/react/lucide/search-icon";
import { MenuIcon } from "@animateicons/react/lucide/menu-icon";
import { XIcon } from "@animateicons/react/lucide/x-icon";
import "./site-header.css";

const navigation = [
  ["About", "/#about", "why choose us"],
  ["Services", "/#services", "digital marketing"],
  ["Our Work", "/#work", "portfolio websites projects"],
  ["Products", "/products", "ERP CRM software"],
  ["Contact", "/#contact", "phone email WhatsApp discovery call"],
];

const destinations = [
  ...navigation,
  ["Web Development", "/#web-development", "website design"],
  ["Google Ads", "/#google-ads", "paid search PPC"],
  ["Meta Ads", "/#meta-ads", "Facebook Instagram"],
  ["SEO", "/#seo", "search engine optimization"],
  ["Lead Generation", "/#lead-generation", "enquiries"],
  ["How we work", "/#process", "process"],
  ["Industries", "/#industries", "sectors"],
  ["Client Testimonials", "/#reviews", "reviews"],
  ["Latest Tech News", "/#tech-news", "technology headlines articles updates"],
  ["Frequently Asked Questions", "/#faq", "faqs pricing cost help"],
  ["Privacy Policy", "/privacy-policy", ""],
  ["Terms and Conditions", "/terms-and-conditions", ""],
];

export default function SiteHeader({ blendWithHero = false }) {
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const header = useRef(null);
  const toggle = useRef(null);
  const dialog = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    const bar = header.current;
    let frame;
    function updateBackground() {
      frame = null;
      if (window.scrollY <= 8) {
        bar.removeAttribute("data-surface");
        return;
      }
      // Look past the 12px anchor gap so menu jumps use the destination's theme.
      const section = document.elementsFromPoint(window.innerWidth / 2, bar.offsetHeight + 16)
        .find(element => element.closest("main, .site-footer"));
      if (!section) return;
      const surface = section.closest(".hero, .delivery-stages, .contact-box, .reviews-section, .site-footer, .product-intro")
        ? "dark" : "light";
      if (bar.dataset.surface !== surface) bar.dataset.surface = surface;
    }
    function scheduleUpdate() {
      if (frame == null) frame = requestAnimationFrame(updateBackground);
    }
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.body);
    updateBackground();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    function dismiss(event) {
      if (!header.current.contains(event.target)) setMenu(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [menu]);

  function openSearch() {
    if (menu) toggle.current.focus();
    setMenu(false);
    setQuery("");
    dialog.current.showModal();
    input.current.focus();
  }

  function navigate() {
    setMenu(false);
    if (dialog.current.open) dialog.current.close();
  }

  function item([label, href]) {
    return <a key={label} href={href} onClick={navigate}>{label}</a>;
  }

  const results = destinations.filter(([label, , keywords]) =>
    (label + " " + keywords).toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <header className={blendWithHero ? "nav-wrap home-header" : "nav-wrap"} ref={header} onKeyDown={event => {
      if (event.key === "Escape" && menu) {
        setMenu(false);
        toggle.current.focus();
      }
    }}>
      <div className="page-progress" aria-hidden="true" />
      <nav className="site-nav" aria-label="Main">
        <a className="brand site-logo" href="/#home" onClick={navigate} aria-label="DigiTech Services Limited home">
          <img className="brand-mark" src="/digitech-mark.svg" width="48" height="48" alt="" />
          <span className="brand-name">DigiTech <small>Services Limited</small></span>
        </a>
        <button className="nav-icon nav-menu" ref={toggle} aria-label="Toggle navigation"
          aria-expanded={menu} aria-controls="main-navigation" onClick={() => setMenu(!menu)}>
          {menu ? <XIcon size={22} /> : <MenuIcon size={22} />}
        </button>
        <div id="main-navigation" className={menu ? "site-links expanded" : "site-links"}>
          {navigation.map(item)}
        </div>
        <button className="nav-icon nav-search" aria-label="Search website" aria-haspopup="dialog" onClick={openSearch}>
          <SearchIcon size={20} />
        </button>
      </nav>
      <dialog className="nav-dialog" ref={dialog} aria-labelledby="panel-title"
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}>
        <div className="panel-content">
          <button className="nav-icon panel-close" aria-label="Close" onClick={() => dialog.current.close()}><XIcon size={22} /></button>
          <h2 id="panel-title">Search</h2>
          <input ref={input} type="search" aria-label="Search website" placeholder="Search services, products and pages…"
            value={query} onChange={event => setQuery(event.target.value)}
            onKeyDown={event => {
              if (event.key === "Enter" && results.length && !event.nativeEvent.isComposing) {
                event.preventDefault();
                dialog.current.querySelector(".site-results > *").click();
              }
            }} />
          <div className="site-results">{results.map(item)}</div>
          {!results.length && <p role="status">No matches. Try “SEO” or “Products”.</p>}
        </div>
      </dialog>
    </header>
  );
}
