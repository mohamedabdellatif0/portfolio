import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    {
      label: 'GitHub',
      href: 'https://github.com/mohamedabdellatif0',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mohamed-abdellatif0/',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      label: 'Whats App',
      href: 'https://wa.me/201095860599',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
    },
    {
      label: 'Email',
      href: 'mohamedabdellatifelabd@gmail.com',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
  ];

  return (
    <footer style={{
      background: 'var(--c-bg)',
      borderTop: '1px solid rgba(212, 165, 116, 0.12)',
      padding: '64px 8% 32px',
    }}>

      {/* Top Row */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '48px',
        marginBottom: '48px',
      }}>

        {/* Brand Block */}
        <div style={{ maxWidth: '360px' }}>
          <div style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: '36px',
            color: 'var(--c-gold)',
            marginBottom: '16px',
            lineHeight: 1,
          }}>
            Mohamed.
          </div>
          <p style={{
            color: 'var(--c-warm)',
            fontSize: '14px',
            lineHeight: '1.75',
            opacity: 0.75,
            marginBottom: '28px',
          }}>
            Building practical software and AI-powered solutions for real business.
            Open for freelance, collaboration, and exciting opportunities.
          </p>
          {/* Social Icons */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                title={s.label}
                aria-label={s.label}
                target={s.href.startsWith('mailto') ? undefined : "_blank"}
                rel={s.href.startsWith('mailto') ? undefined : "noopener noreferrer"}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  borderRadius: '999px',
                  border: '1px solid rgba(212, 165, 116, 0.2)',
                  color: 'var(--c-mute)',
                  textDecoration: 'none',
                  fontSize: '14px',
                  transition: 'all 0.25s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--c-gold)'; e.currentTarget.style.color = 'var(--c-gold)'; e.currentTarget.style.background = 'rgba(212,165,116,0.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(212,165,116,0.2)'; e.currentTarget.style.color = 'var(--c-mute)'; e.currentTarget.style.background = 'transparent'; }}
              >
                {s.icon}
                <span>{s.label}</span>
              </a>
            ))}
          </div>

{/* SEO Text Links */}
<div className="official-profiles" style={{ marginTop: '32px', fontSize: '13px', opacity: 0.65, display: 'flex', flexDirection: 'column', gap: '8px' }}>
  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Official Profiles</span>

  <a
    href="https://www.facebook.com/YOUR_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
    style={{ color: 'var(--c-warm)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', width: 'fit-content' }}
    onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
    onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
    <span>Facebook (Mohamed Abdellatif)</span>
  </a>

  <a
    href="https://www.instagram.com/mohamed_abdellatifelabd/"
    target="_blank"
    rel="noopener noreferrer"
    style={{ color: 'var(--c-warm)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', width: 'fit-content' }}
    onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
    onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
    <span>Instagram (@mohamed_abdellatifelabd)</span>
  </a>

  {/* <a
    href="https://wa.me/201095860599"
    target="_blank"
    rel="noopener noreferrer"
    style={{ color: 'var(--c-warm)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', width: 'fit-content' }}
    onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
    onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
    <span>WhatsApp (+20 109 586 0599)</span>
  </a> */}
</div>
        </div>

        {/* Nav Links */}
        <div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--c-gold)',
            marginBottom: '20px',
          }}>
            Navigation
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  style={{
                    color: 'var(--c-warm)',
                    fontSize: '14px',
                    opacity: 0.75,
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--c-gold)'; e.currentTarget.style.opacity = 1; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--c-warm)'; e.currentTarget.style.opacity = 0.75; }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact CTA */}
        <div style={{ maxWidth: '280px' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--c-gold)',
            marginBottom: '20px',
          }}>
            Let's Talk
          </div>
          <p style={{ color: 'var(--c-warm)', fontSize: '14px', lineHeight: '1.7', opacity: 0.75, marginBottom: '20px' }}>
            Have a project in mind? I'd love to hear about it.
          </p>
          <a
            href="mailto:mohamedabdellatifelabd@gmail.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 24px',
              borderRadius: '999px',
              background: 'var(--c-gold)',
              color: '#0E0C0A',
              fontWeight: 600,
              fontSize: '13px',
              letterSpacing: '0.04em',
              textDecoration: 'none',
              transition: 'all 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--c-gold-2)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--c-gold)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Start a Project
          </a>
        </div>

      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', marginBottom: '28px' }} />

      {/* Bottom Bar */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        fontSize: '11px',
        fontFamily: 'var(--font-mono)',
        letterSpacing: '0.1em',
        color: 'var(--c-faint)',
        textTransform: 'uppercase',
      }}>
        <span>© {year} · Mohamed · All rights reserved</span>
        <span>Designed &amp; built with care</span>
      </div>

    </footer>
  );
}
