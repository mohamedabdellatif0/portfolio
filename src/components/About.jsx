import React from 'react';

export default function About() {
  return (
    <section id="about" className="section-track">
      <div className="eyebrow reveal">01 · The story so far</div>
      <h2 className="section-title reveal">A curious mind, <em>always building.</em></h2>

      <div className="about-grid">
        <div className="about-body reveal">
          <p className="about-lede">
            I am Mohamed Abdellatif, a passionate <strong>React Frontend Developer</strong> and <strong>UI Designer</strong>, and an Information Systems student at Badr Higher Institutes. I specialize in building responsive, scalable, and pixel-perfect web interfaces using modern technologies.
          </p>
          <p>
            With solid hands-on experience through elite national initiatives—including training at the National Telecommunication Institute (NTI) and serving as a Team Leader in the Digital Egypt Pioneers Initiative (DEPI) for the React Front-End track—I combine strong technical execution with core UI/UX principles to deliver seamless user experiences.
          </p>
          <p>
            My core stack includes HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Tailwind CSS, and Bootstrap, supported by tools like Git and GitHub for version control and Figma for interface design. I am dedicated to writing clean, maintainable code and optimizing applications for performance and long-term scalability.
          </p>
          <p>
            I believe good software should not only look stunning but should also provide a seamless, optimized, and intuitive experience for users.
          </p>
        </div>

        <aside className="about-side reveal">
          <blockquote className="about-pull">
            Keep learning, keep building, and never stop improving.
            <cite>— Working principle</cite>
          </blockquote>

          <div className="eyebrow" style={{ marginTop: '4px' }}>What I work with</div>
          <div className="about-tags">
            <span className="about-tag"><span className="label">LANG</span>JavaScript</span>
            <span className="about-tag"><span className="label">LANG</span>Python</span>
            <span className="about-tag"><span className="label">LANG</span>Java</span>
            <span className="about-tag"><span className="label">DB</span>SQLite · MySQL · Supabase</span>
            <span className="about-tag"><span className="label">FW</span>React · Flask · FastAPI</span>
            <span className="about-tag"><span className="label">AI</span>OCR · Machine Learning</span>
            <span className="about-tag"><span className="label">TOOLS</span>Git · VS Code · Figma</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
