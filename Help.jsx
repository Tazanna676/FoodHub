import React, { useState } from "react";
import { faqSections } from "../data/restaurants";

const ChevDown = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const ChevUp = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

function Accordion({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div>
      {items.map((item, i) => (
        <div key={i} className="accordion-item">
          <button
            className="accordion-trigger"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="accordion-question">{item.q}</span>
            {open === i ? <ChevUp /> : <ChevDown />}
          </button>
          {open === i && (
            <p className="accordion-answer">{item.a}</p>
          )}
        </div>
      ))}
      <div className="accordion-bottom-border" />
    </div>
  );
}

export default function Help() {
  return (
    <div>
      {/* Hero */}
      <div className="help-hero">
        <h1 className="help-hero-title">Help & Support</h1>
        <p className="help-hero-sub">
          Let's take a step ahead and help you better.
        </p>
      </div>

      {/* FAQ Card */}
      <div className="help-card-wrapper">
        <div className="help-card">
          {faqSections.map((section, si) => (
            <div
              key={si}
              className="help-section"
              style={{
                borderBottom:
                  si < faqSections.length - 1 ? "8px solid #f5f5f5" : "none",
              }}
            >
              <h2 className="help-section-title">{section.title}</h2>
              <Accordion items={section.items} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
