"use client";

import { useEffect, useRef, useState } from "react";
import { SearchIcon } from "@animateicons/react/lucide/search-icon";
import { SunIcon } from "@animateicons/react/lucide/sun-icon";
import { MoonIcon } from "@animateicons/react/lucide/moon-icon";
import { MenuIcon } from "@animateicons/react/lucide/menu-icon";
import { XIcon } from "@animateicons/react/lucide/x-icon";
import "./site-header.css";

const navigation = [
  ["About", "/#about", "why choose us"],
  ["Services", "/#services", "digital marketing"],
  ["Our Work", "/#work", "portfolio websites projects"],
  ["Products", "/products", "ERP CRM software"],
  ["Careers", null, "jobs openings"],
  ["Blog", null, "articles tips guides"],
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
  ["Privacy Policy", "/privacy-policy", ""],
  ["Terms and Conditions", "/terms-and-conditions", ""],
];

export default function SiteHeader() {
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(false);
  const [panel, setPanel] = useState("");
  const [query, setQuery] = useState("");
  const header = useRef(null);
  const toggle = useRef(null);
  const dialog = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    try {
      if (localStorage.getItem("digitech-theme") === "dark") {
        document.documentElement.dataset.theme = "dark";
        setDark(true);
      }
    } catch { /* Storage may be disabled. */ }
    return () => { delete document.documentElement.dataset.theme; };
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

  useEffect(() => {
    if (!panel) return;
    if (!dialog.current.open) dialog.current.showModal();
    (input.current || dialog.current.querySelector("h2")).focus();
  }, [panel]);

  function changeTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try { localStorage.setItem("digitech-theme", theme); } catch { /* Session only. */ }
  }

  function openPanel(name) {
    if (menu) toggle.current.focus();
    setMenu(false);
    setQuery("");
    setPanel(name);
  }

  function navigate() {
    setMenu(false);
    if (dialog.current.open) dialog.current.close();
  }

  function item([label, href]) {
    return href ? <a key={label} href={href} onClick={navigate}>{label}</a> :
      <button key={label} aria-haspopup="dialog" onClick={() => openPanel(label)}>{label}</button>;
  }

  const results = destinations.filter(([label, , keywords]) =>
    (label + " " + keywords).toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <header className="nav-wrap" ref={header} onKeyDown={event => {
      if (event.key === "Escape" && menu) {
        setMenu(false);
        toggle.current.focus();
      }
    }}>
      <div className="page-progress" aria-hidden="true" />
      <nav className="site-nav" aria-label="Main">
        <a className="site-logo" href="/#home" onClick={navigate} aria-label="DigiTech Services Limited home">
          <span className="brand-mark"><img src="/digitech-logo.jpg" width="969" height="969" alt="" /></span>
          <span>DigiTech <span>Services Limited</span><b>.</b></span>
        </a>
        <button className="nav-icon nav-menu" ref={toggle} aria-label="Toggle navigation"
          aria-expanded={menu} aria-controls="main-navigation" onClick={() => setMenu(!menu)}>
          {menu ? <XIcon size={22} /> : <MenuIcon size={22} />}
        </button>
        <div id="main-navigation" className={menu ? "site-links expanded" : "site-links"}>
          {navigation.map(item)}
        </div>
        <button className="nav-icon nav-search" aria-label="Search website" aria-haspopup="dialog" onClick={() => openPanel("Search")}>
          <SearchIcon size={20} />
        </button>
        <button className="nav-icon" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={changeTheme}>
          {dark ? <MoonIcon size={22} /> : <SunIcon size={23} />}
        </button>
        <a className="nav-talk" href="/#contact" onClick={navigate}>Let’s Talk
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 16 16 4M5 4h11v11" />
          </svg>
        </a>
      </nav>
      <dialog className="nav-dialog" ref={dialog} aria-labelledby="panel-title"
        onClose={() => { if (!dialog.current.open) setPanel(""); }} onClick={event => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}>
        <div className="panel-content">
          <button className="nav-icon panel-close" aria-label="Close" onClick={() => dialog.current.close()}><XIcon size={22} /></button>
          <h2 id="panel-title" tabIndex={-1}>{panel}</h2>
          {panel === "Search" && <>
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
          </>}
          {panel === "Careers" && <>
            <p>Interested in working with DigiTech? Tell us what you do, which role interests you and where we can see your work.</p>
            <a className="nav-talk" href="mailto:anmoldeep0190@gmail.com?subject=Careers%20enquiry">Email the team ↗</a>
          </>}
          {panel === "Blog" && <>
            <details open>
              <summary>Where do mobile leads drop off?</summary>
              <p>Open your ad on a phone. Does the first screen repeat the offer you tapped? If the ad promises a quote, put the quote button beside that offer. Then submit a test enquiry and check that your team receives it with the right service selected.</p>
            </details>
            <details>
              <summary>Which campaign deserves more budget?</summary>
              <p>Track how many enquiries become booked calls. A ₹5,000 campaign with ten bookings costs ₹500 per booking. A ₹3,000 campaign with three costs ₹1,000. Compare those calls with actual sales before moving your budget.</p>
            </details>
          </>}
        </div>
      </dialog>
    </header>
  );
}
