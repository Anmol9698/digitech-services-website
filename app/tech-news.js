"use client";

import { useEffect, useState } from "react";

export default function TechNews() {
  const [stories, setStories] = useState([]);
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let pending;
    async function refresh() {
      if (document.hidden || pending) return;
      const controller = new AbortController();
      pending = controller;
      const timeout = setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch("/api/tech-news", { signal: controller.signal });
        if (!response.ok) throw new Error("News unavailable");
        const data = await response.json();
        setStories(data.stories);
        setError(false);
      } catch {
        if (pending) setError(true);
      } finally {
        clearTimeout(timeout);
        pending = null;
      }
    }
    refresh();
    const timer = setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("online", refresh);
    return () => {
      pending?.abort();
      pending = null;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("online", refresh);
    };
  }, [retry]);

  return (
    <section id="tech-news" className="section tech-news" aria-labelledby="news-title">
      <div className="container news-inner">
        <div className="news-heading">
          <h2 id="news-title">Latest <span>Tech News</span></h2>
          {stories.length > 3 && (
            <button aria-expanded={expanded} aria-controls="news-list" onClick={() => setExpanded(!expanded)}>
              {expanded ? "Show fewer" : "More headlines"} <span aria-hidden="true">{expanded ? "−" : "+"}</span>
            </button>
          )}
        </div>
        {error ? (
          <p role="status">
            {stories.length ? "Showing earlier headlines." : "Headlines are temporarily unavailable."}{" "}
            <button onClick={() => { setError(false); setRetry(value => value + 1); }}>Retry</button>
          </p>
        ) : !stories.length && <p role="status">Loading headlines…</p>}
        <ul id="news-list" role="list">
          {stories.slice(0, expanded ? 6 : 3).map(({ source, title, published, link }) => (
            <li key={link}>
              <a href={link} target="_blank" rel="noopener noreferrer">
                <div className="news-source">{source}<span aria-hidden="true">↗</span></div>
                <h3>{title}</h3>
                <time dateTime={new Date(published).toISOString()}>
                  {new Date(published).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
                </time>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
