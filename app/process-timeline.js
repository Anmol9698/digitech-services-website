"use client";

import { CodeXmlIcon } from "@animateicons/react/lucide/code-xml-icon";
import { TargetIcon } from "@animateicons/react/lucide/target-icon";
import { RocketIcon as Rocket } from "@animateicons/react/lucide/rocket-icon";
import { SearchIcon as Search } from "@animateicons/react/lucide/search-icon";
import { TrendingUpIcon as TrendingUp } from "@animateicons/react/lucide/trending-up-icon";
import { useEffect, useRef } from "react";

const steps = [
  {
    title: "Discover",
    text: "We start with your goals, customers, and the questions they ask before buying. We review your website, campaigns, and enquiry flow to see where you are losing attention or leads.",
    outcome: "A brief that records your priorities, audience, and what success should look like.",
    icon: Search,
  },
  {
    title: "Strategize",
    text: "We decide what to build first and which channels support it. Together we plan the pages, campaigns, and conversion actions that fit your budget and business goals.",
    outcome: "A prioritized roadmap with a scope, channel plan, and measures of success.",
    icon: TargetIcon,
  },
  {
    title: "Build",
    text: "We turn the plan into working pages and campaigns. You review the design and copy while we test mobile layouts, page speed, enquiry forms, and WhatsApp links.",
    outcome: "A working preview you can review before it goes live.",
    icon: CodeXmlIcon,
  },
  {
    title: "Launch",
    text: "We publish the approved work and check key paths on the live site. We confirm that enquiries reach the right destination and that agreed conversion events are recorded.",
    outcome: "A live site or campaign with verified enquiry and tracking paths.",
    icon: Rocket,
  },
  {
    title: "Optimize",
    text: "We use search, campaign, and enquiry data to see what is working. We prioritize changes to pages, targeting, or messaging based on where they can make the biggest difference.",
    outcome: "A performance review with findings and clear next actions.",
    icon: TrendingUp,
  },
];

export default function ProcessTimeline() {
  const timelineRef = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        delete target.dataset.awaiting;
        target.dataset.revealed = "";
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });

    for (const step of timelineRef.current.children) {
      if (step.getBoundingClientRect().top >= window.innerHeight) step.dataset.awaiting = "";
      observer.observe(step);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <ol className="process-timeline" ref={timelineRef} role="list">
      {steps.map(({ title, text, outcome, icon: Icon }, index) => (
        <li className="process-step" key={title}>
          <span className="process-rail-marker" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <article className="process-card">
            <div className="process-card-top">
              <div className="process-icon"><Icon size={25} aria-hidden="true" /></div>
              <span>Step {index + 1} of {steps.length}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            <div className="process-outcome">
              <strong>What you get</strong>
              <p>{outcome}</p>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
