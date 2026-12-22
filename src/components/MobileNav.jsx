import React, { useState, useEffect } from "react";

const navLinks = [
  {
    label: "Home",
    href: "#hero",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
      </svg>
    ),
  },
  {
    label: "About",
    href: "#about",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    label: "Experience",
    href: "#experience",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
  },
  {
    label: "Projects",
    href: "#projects",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    label: "Skills",
    href: "#skills",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    label: "Education",
    href: "#education",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10L12 5 2 10l10 5 10-5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    label: "Contact",
    href: "#contact",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 6l-10 7L2 6" />
      </svg>
    ),
  },
];
const socialItems = [
    // {
    //   key: "github",
    //   label: "GitHub",
    //   href: "https://github.com/mohamedabdellatif0",
    //   icon: (
    //     <svg
    //       width="13"
    //       height="13"
    //       viewBox="0 0 24 24"
    //       fill="none"
    //       stroke="currentColor"
    //       strokeWidth="2"
    //       strokeLinecap="round"
    //       strokeLinejoin="round"
    //     >
    //       <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    //     </svg>
    //   ),
    // },
    // {
    //   key: "linkedin",
    //   label: "LinkedIn",
    //   href: "https://www.linkedin.com/in/mohamed-abdellatif0/",
    //   icon: (
    //     <svg
    //       width="13"
    //       height="13"
    //       viewBox="0 0 24 24"
    //       fill="none"
    //       stroke="currentColor"
    //       strokeWidth="2"
    //       strokeLinecap="round"
    //       strokeLinejoin="round"
    //     >
    //       <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    //       <rect x="2" y="9" width="4" height="12" />
    //       <circle cx="4" cy="4" r="2" />
    //     </svg>
    //   ),
    // },
    // {
    //   key: "whatsapp",
    //   label: "WhatsApp",
    //   href: "https://wa.me/201095860599",
    //   icon: (
    //     <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    //       <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    //     </svg>
    //   ),
    // },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeKey, setActiveKey] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setIsOpen(false);

  const getSocialStyle = (key) => {
    const highlighted = activeKey === key;
    return {
      width: "30px",
      height: "30px",
      borderRadius: "50%",
      background: highlighted
        ? "rgba(212,165,116,0.22)"
        : "rgba(255,255,255,0.06)",
      border: highlighted
        ? "1px solid var(--c-gold)"
        : "1px solid rgba(212,165,116,0.15)",
      boxShadow: highlighted ? "0 0 12px rgba(212,165,116,0.28)" : "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: highlighted ? "var(--c-gold)" : "rgba(232,238,247,0.65)",
      textDecoration: "none",
      transition: "all 0.2s ease",
      transform: highlighted ? "scale(0.96)" : "scale(1)",
    };
  };

  return (
    <>
      {/* Floating Pill Header — mobile only */}
      <header
        className="mobile-nav"
        style={{
          position: "fixed",
          top: "14px",
          left: "50%",
          transform: "translate(-50%, 0)",
          zIndex: 1000,
          width: "calc(100% - 32px)",
          maxWidth: "420px",
          display: "none",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 16px",
          background: scrolled
            ? "rgba(22, 18, 14, 0.92)"
            : "rgba(22, 18, 14, 0.75)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: "999px",
          border: "1px solid rgba(212, 165, 116, 0.15)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          transition:
            "background 0.35s ease, box-shadow 0.35s ease, transform 0.4s ease",
        }}
      >
        {/* Brand */}
        <a
          href="#hero"
          onClick={close}
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "22px",
              color: "var(--c-gold)",
              lineHeight: 1,
            }}
          >
            Mohamed Abdellatif
          </span>
          {/* <span
            style={{
              fontSize: "12px",
              letterSpacing: "0.15em",
              textTransform: "none",
              color: "rgba(232,238,247,0.65)",
              fontWeight: 500,
            }}
          >
            Abdellatif
          </span> */}
        </a>

        {/* Right: social dots + hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {socialItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              title={item.label}
              style={getSocialStyle(item.key)}
              onMouseEnter={() => setActiveKey(item.key)}
              onMouseLeave={() => setActiveKey(null)}
              onMouseDown={() => setActiveKey(item.key)}
              onTouchStart={() => setActiveKey(item.key)}
              onBlur={() => setActiveKey(null)}
            >
              {item.icon}
            </a>
          ))}

          {/* Hamburger */}
          <button
            onClick={() => setIsOpen((o) => !o)}
            aria-label="Menu"
            style={{
              background: isOpen ? "var(--c-gold)" : "rgba(255,255,255,0.06)",
              border: "1px solid rgba(212,165,116,0.2)",
              borderRadius: "50%",
              width: "34px",
              height: "34px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: isOpen ? "#0E0C0A" : "rgba(232,238,247,0.8)",
              transition: "all 0.25s",
              flexShrink: 0,
            }}
          >
            {isOpen ? (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M3 7h18M3 12h12M3 17h8" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Slide-down Menu */}
      <div
        style={{
          position: "fixed",
          top: isOpen ? "72px" : "14px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 998,
          width: "calc(100% - 32px)",
          maxWidth: "420px",
          background: "rgba(18, 14, 11, 0.97)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderRadius: "24px",
          border: "1px solid rgba(212,165,116,0.12)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          padding: isOpen ? "16px 0" : "0",
          maxHeight: isOpen ? "550px" : "0px",
          overflow: "hidden",
          opacity: isOpen ? 1 : 0,
          transition: "all 0.45s cubic-bezier(0.76, 0, 0.24, 1)",
          pointerEvents: isOpen ? "all" : "none",
          display: "none",
        }}
        className="mobile-drawer"
      >
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={close}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "13px 24px",
              color: "rgba(232,238,247,0.85)",
              textDecoration: "none",
              fontSize: "15px",
              fontWeight: 500,
              letterSpacing: "0.02em",
              borderBottom:
                i < navLinks.length - 1
                  ? "1px solid rgba(255,255,255,0.04)"
                  : "none",
              transition: "color 0.2s, background 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--c-gold)";
              e.currentTarget.style.background = "rgba(212,165,116,0.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(232,238,247,0.85)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            <span>{link.label}</span>
            <span style={{ display: "flex", alignItems: "center", opacity: 0.65 }}>
              {link.icon}
            </span>
          </a>
        ))}
      </div>

      {/* Backdrop tap to close */}
      {isOpen && (
        <div
          onClick={close}
          style={{ position: "fixed", inset: 0, zIndex: 997 }}
        />
      )}
    </>
  );
}