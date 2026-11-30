"use client";

import { Code2, Crosshair, Rocket, Search, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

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
    icon: Crosshair,
  },
  {
    title: "Build",
    text: "We turn the plan into working pages and campaigns. You review the design and copy while we test mobile layouts, page speed, enquiry forms, and WhatsApp links.",
    outcome: "A working preview you can review before it goes live.",
    icon: Code2,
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

function getScrollRange(track, stage) {
  const stickyTop = Number.parseFloat(getComputedStyle(stage).top);
  const distance = track.clientHeight - stage.offsetHeight;
  if (!Number.isFinite(stickyTop) || distance <= 0) return null;
  return { start: window.scrollY + track.getBoundingClientRect().top - stickyTop, distance };
}

function getCardPosition(progress) {
  const step = Math.floor(progress);
  const fraction = progress - step;
  const slide = Math.max(0, Math.min(1, (fraction - 0.3) / 0.4));
  return step + slide * slide * (3 - 2 * slide);
}

export default function ProcessTimeline() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const [active, setActive] = useState(0);
  const last = steps.length - 1;

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const motion = window.matchMedia("(min-height: 650px) and (prefers-reduced-motion: no-preference)");
    const supportsSlide = CSS.supports("transform", "translateY(calc((1 - 0) * (100% + 12px)))");
    let frame = 0;
    let canSlide = false;

    function scheduleUpdate() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const range = canSlide ? getScrollRange(track, stage) : null;
        if (!range) {
          stage.style.removeProperty("--process-scroll-position");
          return;
        }
        const progress = Math.max(0, Math.min(last, ((window.scrollY - range.start) / range.distance) * last));
        stage.style.setProperty("--process-scroll-position", getCardPosition(progress));
        setActive(Math.round(progress));
      });
    }

    function updateLayout() {
      canSlide = motion.matches && supportsSlide;
      track.toggleAttribute("data-scroll-ready", canSlide);
      if (canSlide && stage.offsetHeight + 126 > window.innerHeight) {
        canSlide = false;
        track.removeAttribute("data-scroll-ready");
      }
      scheduleUpdate();
    }

    const observer = new ResizeObserver(updateLayout);
    observer.observe(stage);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", updateLayout);
    motion.addEventListener("change", updateLayout);
    updateLayout();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", updateLayout);
      motion.removeEventListener("change", updateLayout);
    };
  }, [last]);

  return (
    <div className="process-timeline" ref={trackRef}>
      <div className="process-stage" ref={stageRef} style={{ "--process-last": last }}>
        <ol className="process-rail" aria-hidden="true">
          {steps.map(({ title }, index) => (
            <li
              key={title}
              className="process-rail-marker"
              data-reached={index <= active ? "" : undefined}
              data-current={index === active ? "" : undefined}
            >
              {String(index + 1).padStart(2, "0")}
            </li>
          ))}
        </ol>
        <div className="process-panels">
          {steps.map(({ title, text, outcome, icon: Icon }, index) => (
            <article
              className="process-card"
              key={title}
              style={{ "--process-step": index }}
            >
              <div className="process-card-top">
                <div className="process-icon"><Icon size={25} aria-hidden="true" /></div>
                <span>Step {String(index + 1).padStart(2, "0")} of {String(steps.length).padStart(2, "0")}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="process-outcome">
                <strong>What you get</strong>
                <p>{outcome}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
