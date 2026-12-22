import React, { useState, useRef, useEffect } from 'react';
import Pagination from './Pagination';

const projects = [
  {
    id: '01',
    title: 'Flowlytics',
    italicText: 'Task & Analytics Dashboard',
    desc: 'Collaborative team task management and analytics web application built as the DEPI Round 5 React Front-End capstone project. Features authentication, project and task tracking, real-time messaging, analytics dashboards, Firebase backend integration, and live deployment on Firebase Hosting.',
    stack: ['React', 'Vite', 'Firebase', 'JavaScript', 'CSS3'],
    live: true,
    visitUrl: 'https://flowlytics-907b4.web.app/',
    visitText: 'Live Demo',
    sourceUrl: 'https://github.com/mohamedabdellatif0/Depi-Project-Flowlytics.git',
    image: '/Assets/projects/flowyltic.webp'
  },
  {
    id: '02',
    title: 'Dolce',
    italicText: 'Cake Website',
    desc: 'Responsive custom cake shop website featuring smooth CSS Flexbox/Grid layouts and animations, dynamic JavaScript flavor filtering and active navigation, version control with Git, and live deployment on GitHub Pages.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    live: true,
    visitUrl: 'https://mohamedabdellatif0.github.io/cake-dolce/',
    visitText: 'Live Demo',
    sourceUrl: 'https://github.com/mohamedabdellatif0/cake-dolce.git',
    image: '/Assets/projects/cake-project.webp'
  },
  {
    id: '03',
    title: 'Gadgetize',
    italicText: 'E-Commerce Store',
    desc: 'Responsive online shopping store featuring a dynamic JavaScript shopping cart with real-time price updates, an interactive CSS Grid product catalog with smooth hover effects, Git version control, and live deployment on GitHub Pages.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    live: true,
    visitUrl: 'https://mohamedabdellatif0.github.io/Gadgetize/',
    sourceUrl: 'https://github.com/mohamedabdellatif0/Gadgetize.git',
    image: '/Assets/projects/Gadgetize-project.webp'
  },
];

export default function Projects() {
  const [flippedId, setFlippedId] = useState(null);
  const [active, setActive] = useState(0); // رقم المشروع الظاهر (يبدأ من 0)
  const trackRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);
    const [inView, setInView] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // هل قسم المشاريع ظاهر على الشاشة؟
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // الأيقونة تظهر 5 ثواني كل ما يتغير المشروع الظاهر أو يتقلب الكارت
  useEffect(() => {
    if (!inView) {
      setShowHint(false);
      return;
    }
    setShowHint(true);
    const id = setTimeout(() => setShowHint(false), 2000);
    return () => clearTimeout(id);
  }, [inView, active, flippedId]);

  const updateActive = () => {
    const track = trackRef.current;
    if (!track) return;
    const t = track.getBoundingClientRect();
    const mid = t.left + t.width / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((card, i) => {
      const r = card.getBoundingClientRect();
      const dist = Math.abs(r.left + r.width / 2 - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  };

  const onScroll = () => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(updateActive);
  };

  // بيسكرول بسلاسة للمشروع المطلوب
  const goTo = (i) => {
    const track = trackRef.current;
    const card = track?.children[i];
    if (!card) return;
    const t = track.getBoundingClientRect();
    const r = card.getBoundingClientRect();
    const left = track.scrollLeft + (r.left - t.left) - (t.width - r.width) / 2;
    track.scrollTo({ left, behavior: 'smooth' });
    setFlippedId(null);
  };

  return (
    <section id="projects" className="section-track">
      <div className="eyebrow reveal" style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--c-gold)' }}>
        <span style={{ width: '28px', height: '1px', background: 'var(--c-gold)' }}></span>
        03 · PROJECTS
      </div>
      <h2 className="section-title reveal" style={{ fontSize: 'clamp(36px, 4vw, 52px)', marginBottom: '36px', lineHeight: '1.1' }}>
        Things I've <i style={{ color: 'var(--c-gold)' }}>shipped.</i>
      </h2>

      {/* ── Desktop layout ── */}
      <div className="projects-desktop">
        {projects.map((proj, index) => {
          const isEven = index % 2 === 0;
          return (
            <article key={proj.id} className="project reveal" style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '32px',
              alignItems: 'center',
              flexDirection: isEven ? 'row' : 'row-reverse',
              borderBottom: '1px solid rgba(255,255,255,0.04)',
              paddingBottom: '48px',
              marginBottom: '48px',
            }}>
              {/* Text Side */}
              <div style={{ flex: '1 1 340px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <span style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--c-gold)', fontWeight: '600' }}>PROJECT · {proj.id}</span>
                  <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.06)' }}></div>
                  {proj.live && <span style={{ padding: '3px 10px', border: '1px solid rgba(212,165,116,0.35)', borderRadius: '20px', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--c-gold)' }}>LIVE</span>}
                </div>
                <h3 style={{ fontSize: 'clamp(22px, 3vw, 32px)', marginBottom: '10px', lineHeight: '1.15', fontFamily: 'var(--font-serif)', fontWeight: 400 }}>
                  {proj.title} <i style={{ color: 'var(--c-gold)' }}>{proj.italicText}</i>
                </h3>
                <p style={{ fontSize: '14px', lineHeight: '1.65', color: 'var(--c-warm)', marginBottom: '18px', opacity: '0.8', maxWidth: '440px' }}>{proj.desc}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 22px 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {proj.stack.map((tech, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'rgba(232,238,247,0.9)' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--c-gold)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      {tech}
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <a href={proj.visitUrl} target="_blank" rel="noopener noreferrer" className="proj-desktop-btn">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                    {proj.visitText || 'Live Demo'}
                  </a>
                  {proj.sourceUrl !== '#' && <a href={proj.sourceUrl} target="_blank" rel="noopener noreferrer" className="proj-desktop-btn proj-desktop-btn--ghost">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                    Source
                  </a>}
                </div>
              </div>
              {/* Image Side */}
              <div className="proj-desktop-img">
                {proj.image && <img src={proj.image} alt={proj.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
              </div>
            </article>
          );
        })}
      </div>

      {/* ── Mobile + tablet carousel (سحب يمين وشمال) ── */}
      <div className="projects-mobile" ref={trackRef} onScroll={onScroll}>
        {projects.map((proj, i) => (
          <div
            key={proj.id}
            className={`proj-card ${flippedId === proj.id ? 'is-flipped' : ''}`}
            onClick={() => setFlippedId(flippedId === proj.id ? null : proj.id)}
          >
            <div className="proj-card__inner">
              {/* Front */}
              <div className="proj-card__front">
                {(proj.mobileImage || proj.image) && <img src={proj.mobileImage || proj.image} alt={proj.title} className="proj-card__img" />}
                <div className="proj-card__front-overlay">
                  <h3 className="proj-card__front-title">{proj.title} <i>{proj.italicText}</i></h3>
                  <span
                  className={`proj-card__tap ${showHint && i === active && flippedId !== proj.id ? 'is-visible' : ''}`}
                  aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 14a8 8 0 0 1-8 8" />
                  <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                  <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
                  <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
                  <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                </svg>
                </span>
                </div>
                {/* Glassy bottom bar with buttons */}
                <div className="proj-card__bottom-bar" onClick={(e) => e.stopPropagation()}>
                  <a href={proj.visitUrl} target="_blank" rel="noopener noreferrer" className="proj-card__bar-btn">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                    {proj.visitText || 'Live Demo'}
                  </a>
                  {proj.sourceUrl !== '#' && (
                    <>
                      <div className="proj-card__bar-divider"></div>
                      <a href={proj.sourceUrl} target="_blank" rel="noopener noreferrer" className="proj-card__bar-btn">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                        Source
                      </a>
                    </>
                  )}
                </div>
              </div>
              {/* Back */}
              <div className="proj-card__back">
                {(proj.mobileImage || proj.image) && <div className="proj-card__back-bg" style={{ backgroundImage: `url(${proj.mobileImage || proj.image})` }}></div>}
                <button className="proj-card__close" onClick={(e) => { e.stopPropagation(); setFlippedId(null); }}>✕</button>
                <div className="proj-card__back-content">
                  <h3 className="proj-card__back-title">{proj.title} <i style={{ color: 'var(--c-gold)' }}>{proj.italicText}</i></h3>
                  <p className="proj-card__back-desc">{proj.desc}</p>
                  <ul className="proj-card__stack">
                    {proj.stack.map((tech, i) => (
                      <li key={i}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--c-gold)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="proj-card__back-links">
                    <a href={proj.visitUrl} target="_blank" rel="noopener noreferrer">{proj.visitText ? `${proj.visitText}` : 'Live Demo'}</a>
                    {proj.sourceUrl !== '#' && <a href={proj.sourceUrl} target="_blank" rel="noopener noreferrer">Source</a>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {projects.length > 1 && (
        <Pagination
          page={active + 1}
          totalPages={projects.length}
          onChange={(p) => goTo(p - 1)}
        />
      )}
    </section>
  );
}