import React from 'react';

export default function Marquee() {
  const items = [
    "React Frontend",
    "Backend Engineering",
    "UI/UX Design",
    "AI Integration",
    "Database Management"
  ];

  return (
    <div className="marquee">
      <div className="marquee__track">
        {[...Array(2)].map((_, groupIndex) => (
          <React.Fragment key={groupIndex}>
            {items.map((item, index) => (
              <div className="marquee__item" key={`${groupIndex}-${index}`}>
                {item} <span className="star">✦</span>
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
