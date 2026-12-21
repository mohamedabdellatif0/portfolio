import React from 'react';

export default function Experience() {
  return (
    <section id="experience" className="section-track">
      <div className="eyebrow reveal">02 · Experience</div>
      <h2 className="section-title reveal">Where I've worked.</h2>
      
      <div className="timeline">
        <article className="timeline-item reveal">
          <div className="timeline-head">
            <span className="timeline-period">2024 — Present</span>
          </div>
          <h3 className="timeline-org">Freelance Frontend Developer</h3>
          <div className="timeline-role">Freelancer</div>
          <ul className="timeline-list">
            <li>Develop custom web applications and business software for clients.</li>
            <li>Build AI-powered tools and automation solutions.</li>
            <li>Create responsive and user-friendly interfaces.</li>
            <li>Transform client ideas into real products.</li>
          </ul>
        </article>

        <article className="timeline-item reveal">
          <div className="timeline-head">
            <span className="timeline-period">Internship | 07/2025 - 12/2026</span>
          </div>
          <h3 className="timeline-org">Digital Egypt Pioneers Initiative (DEPI)</h3>
          <div className="timeline-role">React Frontend Developer (Team Leader)</div>
          <ul className="timeline-list">
            <li>Serving as a Team Leader for the React Front-End development track.</li>
            <li>Leading and coordinating tasks, repository collaborations, and multi-module architectural workflows.</li>
            <li>Directing the layout, routing, and deployment of modern, high-performance web applications.</li>
            <li>Collaborating with team members to ensure pixel-perfect user interfaces and smooth user experiences.</li>
            <li>Providing technical guidance, reviewing code, and supporting team members to achieve project goals efficiently.</li>
          </ul>
        </article>

        <article className="timeline-item reveal">
          <div className="timeline-head">
            <span className="timeline-period">Internship | 10/2025 - 01/2026</span>
          </div>
          <h3 className="timeline-org">National Telecommunication Institute (NTI)</h3>
          <div className="timeline-role"> Web Designer</div>
          <ul className="timeline-list">
            <li>Front-End Development: Mastered building responsive, high-performance websites using HTML5, 
                CSS3 ,Bootstrap and JavaScript (ES6+)</li>
            <li>
                Performance & Optimization: Learned best practices for website speed optimization, debugging, and 
                writing maintainable code for long-term scalability.</li>
            <li>
                Freelance Business Management: Acquired professional skills in client acquisition, project 
                management, personal branding, and delivering winning proposals on platforms like Upwork.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
