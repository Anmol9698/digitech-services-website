"use client";

import { Code2, Crosshair, Rocket, Search, TrendingUp } from "lucide-react";
import { useEffect, useRef } from "react";

const steps = [
  { title: "Discover", text: "Understand your business, audience, goals and opportunities.", icon: Search },
  { title: "Strategize", text: "Choose the right mix of website, ads, SEO and lead generation.", icon: Crosshair },
  { title: "Build", text: "Design and develop an experience that is fast, clear and conversion-focused.", icon: Code2 },
  { title: "Launch", text: "Deploy, connect tracking and put your digital system to work.", icon: Rocket },
  { title: "Optimize", text: "Use performance data to improve visibility, leads and results.", icon: TrendingUp },
];

export default function ProcessTimeline() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const entries = Array.from(timeline.querySelectorAll(".process-step"));
    const markers = entries.map((entry) => entry.querySelector(".process-marker"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function update() {
      frame = 0;
      const centers = markers.map((marker) => {
        const { top, height } = marker.getBoundingClientRect();
        return top + height / 2;
      });
      const length = centers[centers.length - 1] - centers[0];
      const scrollLine = window.innerHeight * 0.65;
      const progress = Math.min(1, Math.max(0, (scrollLine - centers[0]) / Math.max(length, 1)));
      timeline.style.setProperty("--timeline-length", length + "px");
      timeline.style.setProperty("--timeline-progress", progress);
      entries.forEach((entry, index) => {
        entry.toggleAttribute("data-reached", centers[index] <= scrollLine);
      });
    }

    function scheduleUpdate() {
      if (!motion.matches && !frame) frame = requestAnimationFrame(update);
    }

    function updateMotion() {
      if (motion.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        timeline.style.removeProperty("--timeline-progress");
        entries.forEach((entry) => entry.removeAttribute("data-reached"));
      } else {
        scheduleUpdate();
      }
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(timeline);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    motion.addEventListener("change", updateMotion);
    updateMotion();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <ol className="process-timeline" ref={timelineRef} role="list">
      {steps.map(({ title, text, icon: Icon }, index) => (
        <li className="process-step" key={title}>
          <span className="process-marker" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div className="process-card">
            <Icon className="process-icon" size={22} aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
