"use client";

import { MessageCircleIcon as MessageCircle } from "@animateicons/react/lucide/message-circle-icon";
import { SendIcon as Send } from "@animateicons/react/lucide/send-icon";
import { XIcon as X } from "@animateicons/react/lucide/x-icon";
import { useEffect, useRef, useState } from "react";

const topics = [
  {
    label: "Services",
    prompt: "What services do you offer?",
    match: /\b(services?|offer|help)\b/i,
    answer: "DigiTech offers website development, Google Ads, Meta Ads, SEO, and lead generation. Tell me which service you’re interested in, or explore the full list.",
    link: { label: "Explore services", href: "#services" },
  },
  {
    label: "Pricing",
    prompt: "How much does a project cost?",
    match: /\b(price|pricing|cost|costs|quote|budget|estimate|how much)\b/i,
    answer: "Pricing depends on what you need. Share your goals, the services you’re considering, and any target launch date so the team can discuss scope and pricing.",
    link: { label: "Request a quote", href: "#contact" },
  },
  {
    label: "Start a project",
    prompt: "How do I start a project?",
    match: /\b(start|contact|enquir(?:e|y|ies)|talk|whatsapp|email|phone)\b/i,
    answer: "Tell us about your business, what you’d like to improve, and your timeline in the enquiry form.",
    link: { label: "Start an enquiry", href: "#contact" },
  },
];

const serviceAnswers = [
  [/\b(website|websites|web development|e-?commerce|storefront)\b/i, "DigiTech builds responsive business and e-commerce websites. Share your current site, the pages you need, and what visitors should be able to do."],
  [/\b(google ads|search ads|ppc)\b/i, "Google Ads can help you reach people searching for your products or services. Share your target market, monthly ad budget, and the action you want people to take."],
  [/\b(meta ads|facebook|instagram|social ads)\b/i, "DigiTech runs Meta campaigns across Facebook and Instagram. Tell the team whether your priority is awareness or enquiries, and who you want to reach."],
  [/\b(seo|search visibility|rank(?:ing|ings)?)\b/i, "DigiTech works on on-page, technical, and local SEO. Share your website and the locations or searches you want to be found for."],
  [/\b(lead generation|generate leads|lead capture)\b/i, "DigiTech connects landing pages, enquiry forms, WhatsApp, and ads. Tell the team how leads reach you today and what a qualified enquiry looks like."],
];

function getReply(question) {
  const quote = topics[1];
  if (quote.match.test(question)) return quote;
  const service = serviceAnswers.find(([match]) => match.test(question));
  if (service) return { answer: service[1], link: topics[2].link };
  if (/\b(timeline|how long|delivery|launch date|process)\b/i.test(question)) {
    return {
      answer: "Timing depends on the scope and how quickly content and approvals are ready. The team works through discovery, strategy, build, launch, and optimization.",
      link: { label: "See how we work", href: "#process" },
    };
  }
  if (/\b(portfolio|examples|past work|case stud(?:y|ies))\b/i.test(question)) {
    return { answer: "You can explore DigiTech’s website, storefront, and campaign projects in Our Work.", link: { label: "View projects", href: "#work" } };
  }
  return topics.find(({ match }) => match.test(question)) || {
    answer: "I can help with DigiTech’s services, pricing enquiries, and how to start a project. For anything more specific, send the team an enquiry.",
    link: { label: "Contact DigiTech", href: "#contact" },
  };
}

const greeting = {
  id: 0,
  answer: "Hi! Ask me about DigiTech’s services, project pricing, or how to get started.",
};

export default function SiteChat() {
  const [open, setOpen] = useState(false);
  const [welcome, setWelcome] = useState("pending");
  const [footerInView, setFooterInView] = useState(false);
  const [message, setMessage] = useState("");
  const [conversation, setConversation] = useState([greeting]);
  const launcherRef = useRef(null);
  const headingRef = useRef(null);
  const logRef = useRef(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (welcome !== "pending") return;
    const timer = window.setTimeout(() => setWelcome("visible"), 5000);
    return () => window.clearTimeout(timer);
  }, [welcome]);

  function openChat() {
    setWelcome("dismissed");
    setOpen(true);
  }

  function dismissWelcome() {
    setWelcome("dismissed");
    launcherRef.current?.focus();
  }

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(([entry]) => {
      setFooterInView(entry.isIntersecting);
      if (entry.isIntersecting) setOpen(false);
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (open) headingRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (open && log) log.scrollTop = log.scrollHeight;
  }, [conversation, open]);

  function closeChat() {
    setOpen(false);
    launcherRef.current?.focus();
  }

  function sendQuestion(question) {
    const text = question.trim();
    if (!text) return;
    const id = nextId.current++;
    setConversation((items) => [...items, { id, text, ...getReply(text) }]);
    setMessage("");
  }

  return (
    <div className="site-chat" hidden={footerInView} onKeyDown={(event) => {
      if ((open || welcome === "visible") && event.key === "Escape") {
        event.stopPropagation();
        if (open) closeChat();
        else dismissWelcome();
      }
    }}>
      <button
        className="chat-launcher"
        type="button"
        ref={launcherRef}
        aria-expanded={open}
        aria-controls="site-chat-panel"
        aria-label={open ? "Close chat" : "Open chat"}
        onClick={() => open ? closeChat() : openChat()}
      >
        {open ? <X size={21} aria-hidden="true" /> : <MessageCircle size={21} aria-hidden="true" />}
      </button>

      {welcome === "visible" && !open && (
        <div className="chat-welcome">
          <button type="button" onClick={openChat} aria-controls="site-chat-panel">
            Hello! How can I help you?
          </button>
          <button type="button" aria-label="Dismiss greeting" onClick={dismissWelcome}>
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <section id="site-chat-panel" className="chat-panel" hidden={!open} aria-labelledby="site-chat-title">
        <header className="chat-header">
          <h2 id="site-chat-title" tabIndex={-1} ref={headingRef}>
            <span className="chat-live-dot" aria-hidden="true" />
            DigiTech Assistant
          </h2>
        </header>
        <div className="chat-log" role="log" aria-label="Conversation" ref={logRef}>
          {conversation.map(({ id, text, answer, link }) => (
            <div className="chat-turn" key={id}>
              {text && <p className="chat-message chat-message-user">{text}</p>}
              <div className="chat-message chat-message-assistant">
                <p>{answer}</p>
                {link && (
                  <a href={link.href} onClick={closeChat}>
                    {link.label}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="chat-prompts" aria-label="Suggested questions">
          {topics.map(({ label, prompt }) => (
            <button type="button" key={prompt} onClick={() => sendQuestion(prompt)}>{label}</button>
          ))}
        </div>
        <form className="chat-form" onSubmit={(event) => {
          event.preventDefault();
          sendQuestion(message);
        }}>
          <input aria-label="Your question" placeholder="Ask a question…" value={message} maxLength={300} onChange={(event) => setMessage(event.target.value)} />
          <button type="submit" aria-label="Send question" disabled={!message.trim()}><Send size={18} aria-hidden="true" /></button>
        </form>
      </section>
    </div>
  );
}
