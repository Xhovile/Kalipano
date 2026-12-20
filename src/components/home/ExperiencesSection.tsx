"use client";

import { useState, type UIEvent } from "react";
import SectionHeading from "@/components/shared/SectionHeading";
import Icon from "@/components/shared/Icon";
import RotatingImages from "@/components/shared/RotatingImages";
import { experiences } from "@/data/experiences";

export default function ExperiencesSection() {
  const [scrollProgress, setScrollProgress] = useState(0);

  function updateScrollProgress(event: UIEvent<HTMLDivElement>) {
    const element = event.currentTarget;
    const maxScroll = element.scrollWidth - element.clientWidth;
    const progress = maxScroll > 0 ? (element.scrollLeft / maxScroll) * 100 : 0;
    setScrollProgress(progress);
  }

  return (
    <section className="experience-section" id="experiences">
      <div className="page-width">
        <div className="experience-heading-row">
          <SectionHeading
            eyebrow="MAKE IT YOURS"
            title="Experiences beyond the room."
            text="From time on the water to discovering the surrounding countryside, make space for something different."
            light
          />
          <div className="experience-heading-actions">
            <div className="section-aside-note">A PLACE TO<br /><em>DISCOVER</em></div>
            <a className="text-link text-link--light" href="/experiences">Explore all experiences <span>↗</span></a>
          </div>
        </div>
        <div
          className="experience-grid"
          role="region"
          aria-label="Experiences. Scroll horizontally to explore all three cards."
          tabIndex={0}
          onScroll={updateScrollProgress}
        >
          {experiences.map((item) => (
            <article className={"experience-card " + item.className} key={item.number}>
              {item.images && item.images.length > 1
                ? <RotatingImages images={item.images} alt={item.title} />
                : <img src={item.image} alt="" />}
              <div className="experience-overlay" />
              <div className="experience-card-top">
                <span>{item.number}</span>
                <span className="experience-icon"><Icon name={item.icon} size={22} /></span>
              </div>
              <div className="experience-card-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a href="/experiences">Discover this experience <Icon name="arrow" size={16} /></a>
              </div>
            </article>
          ))}
        </div>
        <div
          className="experience-scroll-track"
          role="progressbar"
          aria-label="Experience cards scroll position"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(scrollProgress)}
        >
          <span className="experience-scroll-progress" style={{ width: `${scrollProgress}%` }} />
        </div>
      </div>
    </section>
  );
}
