import React, { useEffect } from 'react';
import initSkillViz from '../utils/skill-viz.js';

export default function Skills() {
  useEffect(() => {
    initSkillViz();
  }, []);

  return (
    <section id="skills" className="section-track">
      <div className="eyebrow reveal">04 · Skills</div>
      <h2 className="section-title reveal">The tools <em>I trust.</em></h2>
      <p className="section-subtitle reveal">Languages, frameworks and platforms I reach for when building serious work.</p>

{/* Animated proficiency orbs (rendered by skill-viz.js) */}
      <div className="skills-grid reveal">
        <div className="skill-orb" data-skill-name="React" data-skill-color="#D4A574" data-skill-icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"></div>
        <div className="skill-orb" data-skill-name="HTML" data-skill-color="#E8B988" data-skill-icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"></div>
        <div className="skill-orb" data-skill-name="CSS" data-skill-color="#D4A574" data-skill-icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"></div>
        <div className="skill-orb" data-skill-name="Bootstrap" data-skill-color="#D4A574" data-skill-icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg"></div>
        <div className="skill-orb" data-skill-name="Tailwind CSS" data-skill-color="#E8B988" data-skill-icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"></div>
        <div className="skill-orb" data-skill-name="JavaScript" data-skill-color="#E8B988" data-skill-icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"></div>
        <div className="skill-orb" data-skill-name="TypeScript" data-skill-color="#D4A574" data-skill-icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"></div>
        <div className="skill-orb" data-skill-name="FastAPI" data-skill-color="#E8B988" data-skill-icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg"></div>
        <div className="skill-orb" data-skill-name="Figma" data-skill-color="#E8B988" data-skill-icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg"></div>
      </div>
      {/* Categorized */}
      <div className="skill-categories reveal">
        <div className="skill-category">
          <h4>Languages</h4>
          <div className="skill-category-list">
            <span className="skill-tag">JavaScript</span>
            <span className="skill-tag">Python</span>
            <span className="skill-tag">Java</span>
            <span className="skill-tag">HTML / CSS</span>
            <span className="skill-tag">SQL</span>
          </div>
        </div>
        <div className="skill-category">
          <h4>Frameworks</h4>
          <div className="skill-category-list">
            <span className="skill-tag">React</span>
            {/* <span className="skill-tag">Flask</span> */}
            <span className="skill-tag">FastAPI</span>
            <span className="skill-tag">Tailwind CSS</span>
            <span className="skill-tag">Bootstrap</span>
          </div>
        </div>
        <div className="skill-category">
          <h4>AI &amp; Data</h4>
          <div className="skill-category-list">
            <span className="skill-tag">OCR</span>
            <span className="skill-tag">Machine Learning</span>
            <span className="skill-tag">OpenCV</span>
            <span className="skill-tag">Pandas</span>
          </div>
        </div>
        <div className="skill-category">
          <h4>Databases</h4>
          <div className="skill-category-list">
            <span className="skill-tag">SQLite</span>
            <span className="skill-tag">MySQL</span>
            <span className="skill-tag">Supabase</span>
          </div>
        </div>
        <div className="skill-category">
          <h4>Tools</h4>
          <div className="skill-category-list">
            <span className="skill-tag">Git</span>
            <span className="skill-tag">VS Code</span>
            <span className="skill-tag">Figma</span>
            <span className="skill-tag">Postman</span>
          </div>
        </div>
      </div>
    </section>
  );
}
