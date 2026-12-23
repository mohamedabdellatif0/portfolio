import React, { useEffect } from 'react';
import initHeroCanvas from '../utils/hero-canvas.js';

export default function Hero() {
  useEffect(() => {
    initHeroCanvas();
  }, []);

  return (
    <>
      <section id="hero" className="section-track">
        <div className="hero-canvas-wrap" aria-hidden="true">
          <canvas id="hero-canvas"></canvas>
        </div>

        <div className="hero-stamp">
          <div>Portfolio</div>
        </div>

        <div className="hero-content">
          {/* Desktop hero-meta */}
          <div className="hero-meta reveal">
            <span>Software Developer</span>
            <span className="sep">·</span>
            <span>React Frontend Developer</span>
            <span className="sep">·</span>
            <span className="dot"></span>
            <span className="gold">Available for Freelance Work</span>
          </div>

          {/* Mobile-only continuous ticker */}
          <div className="hero-meta-ticker" aria-hidden="true">
            <div className="hero-meta-ticker__track">
              {/* Duplicated twice for seamless infinite loop */}
              {[0, 1].map((n) => (
                <span key={n} className="hero-meta-ticker__set">
                  <span className="sep">·</span>
                  <span>Software Developer</span>
                  <span className="sep">·</span>
                  <span>React Frontend Developer</span>
                  <span className="dot"></span>
                  <span className="gold">Available for Freelance Work</span>
                  <span style={{ display: 'inline-block', width: '40px' }}></span>
                </span>
              ))}
            </div>
          </div>

          <h1 className="hero-title reveal">
            <span className="first">Mohamed.</span>
          </h1>

          <div className="hero-deck-wrap">
          <p className="hero-deck reveal notranslate" translate="no">
            I'm a <span className="typed">Software Developer</span> &mdash;
            building scalable web applications and modern digital experiences for real-world needs.
          </p>
          </div>

          <p className="hero-description reveal notranslate" translate="no">
            <span className="desktop-text">
              I’m a Software Engineer who enjoys turning ideas into digital products. I build websites, mobile applications, and AI-powered solutions that solve real-world problems, focusing on simplicity, reliability, and great user experiences.
            </span>
            <span className="mobile-text">
              I’m a software developer who enjoys turning ideas into useful products and building solutions that solve real-world problems.
            </span>
          </p>

          <div className="hero-cta reveal">
            <a href="#projects" className="btn btn--primary magnetic">
              View My Work
            </a>
            <a
              href="https://drive.google.com/file/d/1BLDJHAyC0ivt56ZUlsjJsDanFeCWIEfT/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost magnetic"
            >
              Resume
            </a>
          </div>

          <div className="hero-signature reveal reveal-stagger">
            <div className="hero-sig-item">
              <div className="hero-sig-num">3rd</div>
              <div className="hero-sig-label">BIS STUDENT</div>
            </div>
            <div className="hero-sig-item">
              <div className="hero-sig-num">10<span className="small">+</span></div>
              <div className="hero-sig-label">Projects Built</div>
            </div>
            <div className="hero-sig-item">
              <div className="hero-sig-num">Freelance<span className="small"></span></div>
              <div className="hero-sig-label">Developer</div>
            </div>
          </div>
        </div>

        <div className="hero-portrait reveal">
          <div className="hero-portrait__frame">
            <img src="/Assets/img/ProfilePics/mohamed-hero.jpeg" alt="Mohamed — portrait" />
            <div className="hero-portrait__caption">— Mohamed · 2026 —</div>
          </div>
        </div>
      </section>
    </>
  );
}
