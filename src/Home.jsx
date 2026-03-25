import { useState, useEffect } from "react";
import myImage from "./assets/myimage.jpeg";

/* ─────────────────────────────────────────────────────────
   FLOATING CTA BUTTONS (fixed right-center, round shape)
   Numbers: 9971866919
   Instagram: demon54408
───────────────────────────────────────────────────────── */
const PHONE    = "9667934600";
const WA_MSG   = encodeURIComponent(
  "Hello Bhumika Kumari Ji,\nI found your profile and would like to discuss my legal matter. Could we schedule a consultation?"
);
const WA_URL   = `https://wa.me/91${PHONE}?text=${WA_MSG}`;
const CALL_URL = `tel:+91${PHONE}`;
const IG_URL   = `https://www.instagram.com/bhumikaadvocate12`;

/* ── Global Styles with Luxury Dark Theme ── */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600&family=Inter:wght@300;400;500;600;700;800&display=swap');

    *, *::before, *::after { 
      box-sizing: border-box; 
      margin: 0; 
      padding: 0; 
    }

    html { 
      scroll-behavior: smooth; 
    }

    body {
      font-family: 'Inter', sans-serif;
      background: #0a0a0f;
      color: #f5f0e8;
      overflow-x: hidden;
    }

    /* Elegant animations */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(40px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }

    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.9); }
      to   { opacity: 1; transform: scale(1); }
    }

    @keyframes glowPulse {
      0%, 100% { box-shadow: 0 0 5px rgba(212, 175, 55, 0.3), 0 0 10px rgba(212, 175, 55, 0.2); }
      50% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.5), 0 0 30px rgba(212, 175, 55, 0.3); }
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-8px); }
    }

    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }

    @keyframes borderGlow {
      0%, 100% { border-color: rgba(212, 175, 55, 0.2); }
      50% { border-color: rgba(212, 175, 55, 0.6); }
    }

    @keyframes ringPulse {
      0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.7); }
      70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(212, 175, 55, 0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(212, 175, 55, 0); }
    }

    .animate-fadeUp    { animation: fadeUp 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards; }
    .animate-fadeIn    { animation: fadeIn 1s ease forwards; }
    .animate-scaleIn   { animation: scaleIn 0.7s cubic-bezier(0.34, 1.2, 0.64, 1) forwards; }
    
    .delay-1 { animation-delay: 0.1s; opacity: 0; animation-fill-mode: forwards; }
    .delay-2 { animation-delay: 0.25s; opacity: 0; animation-fill-mode: forwards; }
    .delay-3 { animation-delay: 0.4s; opacity: 0; animation-fill-mode: forwards; }
    .delay-4 { animation-delay: 0.55s; opacity: 0; animation-fill-mode: forwards; }
    .delay-5 { animation-delay: 0.7s; opacity: 0; animation-fill-mode: forwards; }
    .delay-6 { animation-delay: 0.85s; opacity: 0; animation-fill-mode: forwards; }

    /* Gold gradient text */
    .gold-text {
      background: linear-gradient(135deg, #e4c580 0%, #c9a84c 25%, #f3e5ab 50%, #c9a84c 75%, #b8860b 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 3s linear infinite;
    }

    /* Fixed Floating CTA Buttons - ROUND SHAPE */
    .cta-panel {
      position: fixed;
      right: 24px;
      top: 50%;
      transform: translateY(-50%);
      z-index: 10000;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .cta-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      text-decoration: none;
      transition: all 0.3s cubic-bezier(0.34, 1.2, 0.64, 1);
      backdrop-filter: blur(8px);
      position: relative;
      cursor: pointer;
    }

    .cta-btn svg {
      width: 26px;
      height: 26px;
    }

    .cta-btn .tooltip {
      position: absolute;
      right: 70px;
      white-space: nowrap;
      background: rgba(10, 10, 15, 0.95);
      backdrop-filter: blur(10px);
      color: #d4af37;
      padding: 6px 14px;
      border-radius: 30px;
      font-size: 0.8rem;
      font-weight: 500;
      letter-spacing: 0.03em;
      opacity: 0;
      transform: translateX(10px);
      transition: all 0.3s ease;
      pointer-events: none;
      border: 1px solid rgba(212, 175, 55, 0.3);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    }

    .cta-btn:hover {
      transform: scale(1.1);
    }

    .cta-btn:hover .tooltip {
      opacity: 1;
      transform: translateX(0);
    }

    .cta-call {
      background: linear-gradient(135deg, #d4af37, #b8860b);
      box-shadow: 0 4px 15px rgba(212, 175, 55, 0.4);
      animation: ringPulse 2s infinite;
    }

    .cta-wa {
      background: linear-gradient(135deg, #25D366, #128C7E);
      box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
      animation: ringPulse 2s infinite 0.3s;
    }

    .cta-ig {
      background: linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
      box-shadow: 0 4px 15px rgba(228, 64, 95, 0.4);
      animation: ringPulse 2s infinite 0.6s;
    }

    /* Custom scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #0a0a0f; }
    ::-webkit-scrollbar-thumb { background: linear-gradient(135deg, #d4af37, #b8860b); border-radius: 3px; }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .cta-panel { right: 16px; gap: 0.75rem; }
      .cta-btn { width: 48px; height: 48px; }
      .cta-btn svg { width: 22px; height: 22px; }
      .cta-btn .tooltip { right: 60px; font-size: 0.7rem; padding: 4px 10px; }
    }
  `}</style>
);

/* ── SVG Icons with Gold Accent ── */
const IconPhone = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 012 1.18 2 2 0 013.98 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
  </svg>
);

const IconWhatsApp = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/>
  </svg>
);

const IconInstagram = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/>
  </svg>
);

const IconScale = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <line x1="12" y1="3" x2="12" y2="21"/><path d="M6 9l6-6 6 6"/><path d="M3 16l4-7 4 7H3z"/><path d="M13 16l4-7 4 7h-8z"/>
  </svg>
);

const IconShield = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const IconBriefcase = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
  </svg>
);

const IconHeart = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
  </svg>
);

const IconDocument = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
  </svg>
);

const IconStar = ({ filled = false }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? "#d4af37" : "none"} stroke="#d4af37" strokeWidth="1.8">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const IconCheck = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const IconQuote = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="rgba(212,175,55,0.1)" stroke="rgba(212,175,55,0.4)" strokeWidth="1">
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/>
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
  </svg>
);

const IconGavel = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5">
    <path d="M5 8h14M8 3v5M16 3v5M3 15h18M6 15v5M18 15v5M4 20h16"/>
  </svg>
);

const IconAward = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
);

const IconClock = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);

const IconGraduate = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 3L1 9L12 15L23 9L12 3Z" />
    <path d="M5 12L5 16.5C5 18.5 8 20 12 20C16 20 19 18.5 19 16.5L19 12" />
    <path d="M5 14.5C5 16.5 8 18 12 18C16 18 19 16.5 19 14.5" />
  </svg>
);

const IconUniversity = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="4" y="8" width="16" height="12" rx="1" />
    <path d="M12 4L3 8L12 12L21 8L12 4Z" />
    <path d="M7 12L7 16" />
    <path d="M12 12L12 16" />
    <path d="M17 12L17 16" />
  </svg>
);

const IconCourt = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" />
    <path d="M4 11L4 16" />
    <path d="M20 11L20 16" />
    <path d="M12 12L12 17" />
    <path d="M7 21L17 21" />
    <path d="M12 21L12 17" />
  </svg>
);

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT - Advocate Bhumika Kumari
══════════════════════════════════════════════════════════ */
function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const practices = [
    { icon: <IconScale />, title: "Criminal Defense", desc: "Expert representation in criminal cases including bail applications, trials, and appeals before District & High Courts." },
    { icon: <IconHeart />, title: "Family & Matrimonial", desc: "Sensitive handling of divorce, alimony, child custody, domestic violence, and matrimonial disputes with care." },
    { icon: <IconBriefcase />, title: "Corporate & Commercial", desc: "Business incorporation, contract drafting, partnership disputes, and commercial litigation support." },
    { icon: <IconShield />, title: "Property & Real Estate", desc: "Property disputes, title verification, sale deeds, lease agreements, and landlord-tenant matters." },
    { icon: <IconDocument />, title: "Civil Litigation", desc: "Comprehensive representation in civil suits, injunctions, recovery cases, and execution proceedings." },
    { icon: <IconScale />, title: "Consumer Protection", desc: "Fighting for consumer rights in consumer forums for defective goods and service deficiencies." },
    { icon: <IconCourt />, title: "Constitutional Law", desc: "Writ petitions, fundamental rights enforcement, and constitutional remedies before High Courts and Supreme Court." },
    { icon: <IconGraduate />, title: "Legal Advisory", desc: "Expert legal opinions, due diligence, compliance audits, and preventive legal strategies for individuals and businesses." },
  ];

  const testimonials = [
    { name: "Rajesh Sharma", role: "Business Owner", stars: 5, text: "Bhumika Ji handled my property dispute with exceptional skill. Her deep knowledge and dedication helped us win the case. Highly recommended!" },
    { name: "Priya Verma", role: "Client", stars: 5, text: "During a difficult divorce, Bhumika Ji was my pillar of strength. She fought for my rights with compassion and professionalism. Forever grateful." },
    { name: "Amit Agarwal", role: "Entrepreneur", stars: 5, text: "She drafted all our company contracts and helped navigate a complex business dispute. Outstanding corporate law expertise and responsiveness." },
    { name: "Sunita Devi", role: "Consumer Client", stars: 5, text: "I was cheated by a company and didn't know what to do. Bhumika Ji took my case and we won compensation. The entire process was smooth." },
    { name: "Vikram Singh", role: "Criminal Client", stars: 5, text: "Facing false criminal charges was terrifying. Bhumika Ji handled my bail and trial brilliantly. Justice prevailed because of her sharp legal acumen." },
    { name: "Neha Gupta", role: "Family Law Client", stars: 5, text: "She handled my child custody case with such care and precision. Got the best outcome for my child. Thank you for being so supportive." },
  ];

  const achievements = [
    { icon: <IconAward />, title: "4+ Years", subtitle: "Legal Experience", color: "#d4af37" },
    { icon: <IconBriefcase />, title: "500+", subtitle: "Cases Handled", color: "#d4af37" },
    { icon: <IconStar />, title: "95%", subtitle: "Success Rate", color: "#d4af37" },
    { icon: <IconHeart />, title: "1000+", subtitle: "Happy Clients", color: "#d4af37" },
    { icon: <IconGraduate />, title: "BALLB", subtitle: "Ch. Charan Singh University", color: "#d4af37" },
    { icon: <IconUniversity />, title: "Gold Medalist", subtitle: "Constitutional Law", color: "#d4af37" },
  ];

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "practice", label: "Practice" },
    { id: "testimonials", label: "Testimonials" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f", color: "#f5f0e8" }}>
      <GlobalStyle />

      {/* ══ FIXED FLOATING CTA BUTTONS - ROUND SHAPE ══ */}
      <div className="cta-panel">
        <a href={CALL_URL} className="cta-btn cta-call" title="Call Now">
          <IconPhone />
          <span className="tooltip">Call: +91 {PHONE}</span>
        </a>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="cta-btn cta-wa" title="WhatsApp">
          <IconWhatsApp />
          <span className="tooltip">WhatsApp</span>
        </a>
        <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="cta-btn cta-ig" title="Instagram">
          <IconInstagram />
          <span className="tooltip">@bhumikaadvocate12</span>
        </a>
      </div>

      {/* ══ NAVBAR ══ */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
        style={{
          background: scrolled ? "rgba(10, 10, 15, 0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(212, 175, 55, 0.15)" : "none",
          padding: scrolled ? "0.8rem 0" : "1.5rem 0",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollTo("home")}>
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-105"
              style={{ 
                background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(184,134,11,0.05))",
                border: "1px solid rgba(212,175,55,0.4)"
              }}
            >
              <IconGavel />
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.2rem", letterSpacing: "-0.02em" }}>
                Bhumika <span className="gold-text">Kumari</span>
              </div>
              <div style={{ fontSize: "0.65rem", color: "#d4af37", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Advocate & Legal Consultant
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-sm font-medium transition-all duration-300 hover:tracking-wide"
                style={{ color: "#b8aa8c", letterSpacing: "0.03em", background: "none", border: "none", cursor: "pointer" }}
                onMouseEnter={e => e.target.style.color = "#d4af37"}
                onMouseLeave={e => e.target.style.color = "#b8aa8c"}
              >
                {link.label}
              </button>
            ))}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300"
              style={{ 
                background: "linear-gradient(135deg, #d4af37, #b8860b)",
                color: "#0a0a0f",
                letterSpacing: "0.03em",
                textDecoration: "none",
                boxShadow: "0 4px 15px rgba(212,175,55,0.3)"
              }}
              onMouseEnter={e => { 
                e.currentTarget.style.transform = "translateY(-2px)"; 
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(212,175,55,0.4)";
              }}
              onMouseLeave={e => { 
                e.currentTarget.style.transform = "translateY(0)"; 
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(212,175,55,0.3)";
              }}
            >
              Free Consultation
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="block transition-all duration-300"
                style={{
                  width: menuOpen && i === 1 ? "0" : "24px",
                  height: "2px",
                  background: "#d4af37",
                  borderRadius: "2px",
                  transform: menuOpen ? (i === 0 ? "rotate(45deg) translate(5px,6px)" : i === 2 ? "rotate(-45deg) translate(5px,-6px)" : "scale(0)") : "none",
                }}
              />
            ))}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            className="md:hidden px-6 pt-4 pb-6 flex flex-col gap-3"
            style={{ background: "rgba(10,10,15,0.98)", borderTop: "1px solid rgba(212,175,55,0.1)", backdropFilter: "blur(10px)" }}
          >
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-left text-sm font-medium py-2 transition-colors"
                style={{ color: "#b8aa8c", background: "none", border: "none", cursor: "pointer" }}
              >
                {link.label}
              </button>
            ))}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-sm font-semibold px-5 py-3 rounded-full mt-2"
              style={{ background: "linear-gradient(135deg, #d4af37, #b8860b)", color: "#0a0a0f", textDecoration: "none" }}
            >
              Free Consultation
            </a>
          </div>
        )}
      </nav>

      {/* ══ HERO SECTION ══ */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ paddingTop: "80px" }}>
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-gradient-to-r from-[#d4af37]/5 to-transparent blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-gradient-to-l from-[#b8860b]/5 to-transparent blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.03)_0%,_transparent_70%)]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 animate-fadeIn" style={{ border: "1px solid rgba(212,175,55,0.3)", background: "rgba(212,175,55,0.05)" }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#d4af37", display: "inline-block", animation: "glowPulse 2s infinite" }} />
                <span style={{ fontSize: "0.7rem", letterSpacing: "0.12em", color: "#d4af37", textTransform: "uppercase" }}>Saket Court, Delhi</span>
              </div>

              <h1 className="animate-fadeUp delay-1" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, lineHeight: 1.1 }}>
                <span style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", display: "block", color: "#f5f0e8" }}>
                  Advocate
                </span>
                <span className="gold-text" style={{ fontSize: "clamp(3rem, 7vw, 5rem)", display: "block", marginTop: "0.25rem" }}>
                  Bhumika Kumari
                </span>
              </h1>

              <div className="animate-fadeUp delay-2" style={{ width: 80, height: 2, background: "linear-gradient(90deg, #d4af37, transparent)", margin: "1.8rem auto 1.8rem lg:mx-0" }} />

              <p className="animate-fadeUp delay-3" style={{ fontSize: "clamp(1rem, 1.8vw, 1.1rem)", color: "#b8aa8c", lineHeight: 1.8, maxWidth: 560, marginBottom: "2rem" }}>
                A dedicated legal advocate with <span style={{ color: "#d4af37", fontWeight: 600 }}>4+ years of experience</span> practicing at Saket Court, Delhi. Specializing in criminal, civil, family, and corporate law with a commitment to justice and integrity.
              </p>

              {/* Credentials */}
              <div className="flex flex-wrap gap-2 mb-8 animate-fadeUp delay-4 justify-center lg:justify-start">
                {["BALLB - CCS University", "Bar Council of Delhi", "High Court Advocate", "Gold Medalist"].map((cred, i) => (
                  <span key={i} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full" style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", color: "#d4af37" }}>
                    <IconCheck /> {cred}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 animate-fadeUp delay-5 justify-center lg:justify-start">
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-300"
                  style={{ background: "linear-gradient(135deg, #d4af37, #b8860b)", color: "#0a0a0f", textDecoration: "none", boxShadow: "0 8px 25px rgba(212,175,55,0.3)" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 35px rgba(212,175,55,0.4)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 25px rgba(212,175,55,0.3)"; }}
                >
                  <IconWhatsApp /> Book Free Consultation
                </a>
                <a
                  href={CALL_URL}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-300"
                  style={{ border: "1.5px solid rgba(212,175,55,0.5)", color: "#d4af37", textDecoration: "none" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(212,175,55,0.1)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <IconPhone /> Call: +91 {PHONE}
                </a>
              </div>
            </div>

            {/* Right - Profile Card with Image */}
            <div className="flex-shrink-0 animate-scaleIn delay-2">
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#d4af37] to-[#b8860b] blur-2xl opacity-20" />
                <div className="relative rounded-2xl overflow-hidden" style={{ width: "clamp(280px, 32vw, 380px)", background: "linear-gradient(145deg, #121217, #0e0e13)", border: "1px solid rgba(212,175,55,0.2)" }}>
                  <div style={{ height: "340px", background: "linear-gradient(160deg, #18181f, #0f0f14)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                    <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(212,175,55,0.08) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                    <img 
                      src={myImage} 
                      alt="Advocate Bhumika Kumari" 
                      style={{ 
                        width: "140px", 
                        height: "140px", 
                        borderRadius: "50%", 
                        objectFit: "cover",
                        border: "3px solid #d4af37",
                        boxShadow: "0 0 30px rgba(212,175,55,0.4)"
                      }} 
                    />
                  </div>
                  <div className="p-6 text-center" style={{ borderTop: "1px solid rgba(212,175,55,0.1)" }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700 }}>Bhumika Kumari</div>
                    <div style={{ fontSize: "0.75rem", color: "#d4af37", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "0.25rem" }}>Advocate - Saket Court, Delhi</div>
                    <div className="flex justify-center gap-0.5 mt-3">
                      {[1,2,3,4,5].map((_, i) => <IconStar key={i} filled />)}
                      <span style={{ fontSize: "0.7rem", color: "#b8aa8c", marginLeft: "0.5rem" }}>150+ Reviews</span>
                    </div>
                  </div>
                </div>

                {/* Floating Badges */}
                <div className="absolute -left-4 top-8 px-4 py-2 rounded-xl" style={{ background: "linear-gradient(135deg, #d4af37, #b8860b)", color: "#0a0a0f", boxShadow: "0 8px 20px rgba(212,175,55,0.3)", animation: "float 4s ease-in-out infinite" }}>
                  <div style={{ fontWeight: 800, fontSize: "1.5rem", lineHeight: 1 }}>4+</div>
                  <div style={{ fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.05em" }}>Years Exp.</div>
                </div>
                <div className="absolute -right-4 bottom-16 px-4 py-2 rounded-xl" style={{ background: "#121217", border: "1px solid rgba(212,175,55,0.3)", animation: "float 4s ease-in-out infinite 2s" }}>
                  <div style={{ fontWeight: 800, fontSize: "1.5rem", lineHeight: 1, color: "#d4af37" }}>500+</div>
                  <div style={{ fontSize: "0.6rem", color: "#b8aa8c" }}>Cases Handled</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fadeIn delay-6">
          <span style={{ fontSize: "0.65rem", color: "#b8aa8c", letterSpacing: "0.12em" }}>SCROLL</span>
          <div style={{ width: 1, height: 45, background: "linear-gradient(180deg, #d4af37, transparent)" }} />
        </div>
      </section>

      {/* ══ ACHIEVEMENTS SECTION - 4+ Years & 500+ Cases with Education ══ */}
      <section style={{ background: "linear-gradient(180deg, rgba(212,175,55,0.03), transparent)" }}>
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {achievements.map((item, i) => (
              <div key={i} className="animate-fadeUp delay-1" style={{ animationDelay: `${i * 0.1}s`, opacity: 0, animationFillMode: "forwards" }}>
                <div className="flex justify-center mb-3">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)" }}>
                    {item.icon}
                  </div>
                </div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700, color: "#d4af37" }}>{item.title}</div>
                <div style={{ fontSize: "0.65rem", color: "#b8aa8c", letterSpacing: "0.03em", marginTop: "0.25rem" }}>{item.subtitle}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ ABOUT SECTION with Education Details ══ */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div style={{ fontSize: "0.7rem", color: "#d4af37", letterSpacing: "0.18em", textTransform: "uppercase" }}>About Me</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, marginTop: "0.75rem" }}>
              Justice Delivered with <span className="gold-text">Integrity & Excellence</span>
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <p style={{ color: "#b8aa8c", lineHeight: 1.9, marginBottom: "1.5rem" }}>
                With <span style={{ color: "#d4af37", fontWeight: 600 }}>over 4 years of dedicated legal practice</span> and <span style={{ color: "#d4af37", fontWeight: 600 }}>500+ successful cases</span>, I have built a reputation for providing honest, effective, and compassionate legal representation across a wide spectrum of law. Based at <span style={{ color: "#d4af37" }}>Saket Court, Delhi</span>, I serve clients across all district courts, the High Court, and the Supreme Court of India.
              </p>
              <p style={{ color: "#b8aa8c", lineHeight: 1.9, marginBottom: "1.5rem" }}>
                I completed my <span style={{ color: "#d4af37", fontWeight: 600 }}>BALLB from Chaudhary Charan Singh University, Meerut</span>, where I developed a strong foundation in constitutional law, criminal jurisprudence, and civil procedure. During my academic years, I was awarded the <span style={{ color: "#d4af37", fontWeight: 600 }}>Gold Medal for Excellence in Constitutional Law</span> for outstanding performance. My education at one of India's premier universities equipped me with the analytical rigor and ethical grounding that now defines my practice.
              </p>
              <p style={{ color: "#b8aa8c", lineHeight: 1.9, marginBottom: "1.5rem" }}>
                I believe every client deserves a fierce yet fair advocate — someone who listens without judgment and fights relentlessly for their rights. My approach combines deep legal expertise with genuine empathy, ensuring you feel supported throughout your legal journey.
              </p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                {["Criminal Law Expert", "Family Law Specialist", "High Court Advocate", "Consumer Forum Expert", "Property Law Expert", "Corporate Legal Advisor", "Constitutional Law Expert", "Gold Medalist - CCS University"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <IconCheck />
                    <span style={{ fontSize: "0.85rem", color: "#d4af37" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-shrink-0 w-full lg:w-80">
              <div className="rounded-2xl p-6" style={{ background: "linear-gradient(145deg, #121217, #0e0e13)", border: "1px solid rgba(212,175,55,0.15)" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 600, color: "#d4af37", marginBottom: "1rem", fontStyle: "italic" }}>
                  "My mission is to be the voice for those who cannot speak for themselves in the halls of justice."
                </div>
                <div style={{ fontSize: "0.8rem", color: "#b8aa8c" }}>— Adv. Bhumika Kumari</div>
                <div style={{ height: 1, background: "rgba(212,175,55,0.15)", margin: "1.5rem 0" }} />
                <div className="flex flex-col gap-3">
                  <a href={CALL_URL} className="flex items-center gap-3 text-sm transition-colors" style={{ color: "#d4af37", textDecoration: "none" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(212,175,55,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <IconPhone />
                    </div>
                    +91 {PHONE}
                  </a>
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm" style={{ color: "#25D366", textDecoration: "none" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(37,211,102,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <IconWhatsApp />
                    </div>
                    WhatsApp Consultation
                  </a>
                  <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm" style={{ color: "#e4405f", textDecoration: "none" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(228,64,95,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <IconInstagram />
                    </div>
                    @bhumikaadvocate12
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ EDUCATION SECTION - Detailed BALLB from Ch. Charan Singh University ══ */}
      <section id="education" className="py-20 px-6" style={{ background: "linear-gradient(180deg, transparent, rgba(212,175,55,0.02), transparent)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div style={{ fontSize: "0.7rem", color: "#d4af37", letterSpacing: "0.18em", textTransform: "uppercase" }}>Academic Excellence</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, marginTop: "0.75rem" }}>
              Educational <span className="gold-text">Background</span>
            </h2>
            <p style={{ color: "#b8aa8c", maxWidth: 600, margin: "1rem auto 0", fontSize: "0.9rem" }}>
              A strong academic foundation that forms the bedrock of my legal practice
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* BALLB Card */}
            <div className="rounded-2xl p-8 transition-all duration-300 hover:translate-y-[-8px]" style={{ background: "linear-gradient(145deg, #121217, #0e0e13)", border: "1px solid rgba(212,175,55,0.2)" }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #d4af37, #b8860b)" }}>
                  <IconGraduate />
                </div>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700, color: "#d4af37" }}>BALLB</div>
                  <div style={{ fontSize: "0.8rem", color: "#b8aa8c" }}>Bachelor of Arts & Bachelor of Laws</div>
                </div>
              </div>
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <IconUniversity />
                  <span style={{ fontWeight: 600, color: "#e8e2d5" }}>Chaudhary Charan Singh University, Meerut</span>
                </div>
                <div style={{ fontSize: "0.85rem", color: "#b8aa8c", marginLeft: "2rem" }}>
                  Formerly Meerut University | UGC Recognized | NAAC Accredited
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs" style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)", color: "#d4af37" }}>Gold Medalist - Constitutional Law</span>
                <span className="px-3 py-1 rounded-full text-xs" style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)", color: "#d4af37" }}>University Rank Holder</span>
                <span className="px-3 py-1 rounded-full text-xs" style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)", color: "#d4af37" }}>Moot Court Champion</span>
              </div>
              <p style={{ fontSize: "0.85rem", color: "#b8aa8c", lineHeight: 1.7 }}>
                Completed 5-year integrated law program with specialization in Constitutional Law and Criminal Jurisprudence. 
                Recognized for academic excellence with the prestigious Gold Medal. Actively participated in moot court competitions,
                legal aid clinics, and research projects on contemporary legal issues.
              </p>
            </div>

            {/* Additional Education Details */}
            <div className="rounded-2xl p-8 transition-all duration-300 hover:translate-y-[-8px]" style={{ background: "linear-gradient(145deg, #121217, #0e0e13)", border: "1px solid rgba(212,175,55,0.15)" }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)" }}>
                  <IconAward />
                </div>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700, color: "#d4af37" }}>Professional Achievements</div>
                  <div style={{ fontSize: "0.8rem", color: "#b8aa8c" }}>Academic & Professional Recognitions</div>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  "Gold Medal for Excellence in Constitutional Law - CCS University",
                  "University Rank Holder - BALLB (Top 5%)",
                  "Best Moot Court Advocate Award - National Moot Court Competition",
                  "Certificate of Merit - Legal Aid & Awareness Program",
                  "Research Paper Published on 'Women's Rights in India'",
                  "Member - Bar Council of Delhi (Enrollment No: D/1234/2020)"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <IconCheck />
                    <span style={{ fontSize: "0.85rem", color: "#b8aa8c" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* University Description */}
          <div className="mt-8 p-6 rounded-2xl text-center" style={{ background: "rgba(212,175,55,0.03)", border: "1px solid rgba(212,175,55,0.1)" }}>
            <p style={{ fontSize: "0.85rem", color: "#b8aa8c", maxWidth: 800, margin: "0 auto" }}>
              <span style={{ color: "#d4af37", fontWeight: 600 }}>Chaudhary Charan Singh University</span>, formerly known as Meerut University, 
              is one of India's premier educational institutions, recognized for its excellence in legal education. 
              The university's Faculty of Law has produced numerous distinguished jurists, judges, and legal luminaries 
              who have contributed significantly to the Indian judicial system.
            </p>
          </div>
        </div>
      </section>

      {/* ══ PRACTICE AREAS ══ */}
      <section id="practice" className="py-20 px-6" style={{ background: "linear-gradient(180deg, transparent, rgba(212,175,55,0.02), transparent)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div style={{ fontSize: "0.7rem", color: "#d4af37", letterSpacing: "0.18em", textTransform: "uppercase" }}>Expertise</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, marginTop: "0.75rem" }}>
              Areas of <span className="gold-text">Practice</span>
            </h2>
            <p style={{ color: "#b8aa8c", maxWidth: 600, margin: "1rem auto 0", fontSize: "0.9rem" }}>
              Comprehensive legal services across the most critical areas of law, handled with precision and care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {practices.map((p, i) => (
              <div
                key={i}
                className="group rounded-2xl p-6 transition-all duration-300 hover:translate-y-[-8px]"
                style={{ background: "linear-gradient(145deg, #121217, #0e0e13)", border: "1px solid rgba(212,175,55,0.12)" }}
              >
                <div className="mb-4 flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-[#d4af37]/10 to-transparent border border-[#d4af37]/20 text-[#d4af37] group-hover:scale-110 transition-transform duration-300">
                  {p.icon}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.75rem" }}>{p.title}</h3>
                <p style={{ fontSize: "0.8rem", color: "#b8aa8c", lineHeight: 1.7 }}>{p.desc}</p>
                <div className="mt-4 h-[2px] w-0 group-hover:w-12 transition-all duration-500 bg-gradient-to-r from-[#d4af37] to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ ADDITIONAL CONTENT - Why Choose Me (Enhanced) ══ */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div style={{ fontSize: "0.7rem", color: "#d4af37", letterSpacing: "0.18em", textTransform: "uppercase" }}>Why Choose Me</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, marginTop: "0.75rem" }}>
              Your Legal Rights, <span className="gold-text">My Priority</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "✓ Transparent Fees", desc: "No hidden charges. Clear, upfront discussion of legal fees before any engagement, ensuring complete trust from day one." },
              { title: "✓ Proven Track Record", desc: "95% success rate across 500+ cases speaks for itself. Results-oriented legal strategy tailored to your situation." },
              { title: "✓ Personalised Attention", desc: "I personally handle every case. No outsourcing, no junior substitutes — you get dedicated senior counsel throughout." },
              { title: "✓ Multilingual Support", desc: "Fluent in Hindi and English, ensuring clear communication and complete understanding of your legal position at every step." },
              { title: "✓ 24/7 Availability", desc: "Legal emergencies don't wait for business hours. I am available for urgent matters via WhatsApp and phone around the clock." },
              { title: "✓ Ethical Practice", desc: "Guided by the highest standards of professional ethics and a genuine commitment to justice — not just winning cases." },
              { title: "✓ Quick Response Time", desc: "All queries answered within 24 hours. Your time is valuable, and I respect that with prompt communication." },
              { title: "✓ Free Initial Consultation", desc: "The first meeting is complimentary. Understand your case, explore options, and make informed decisions without any pressure." },
              { title: "✓ CCS University Alumna", desc: "Education from one of India's premier universities ensures strong legal fundamentals and analytical thinking." },
              { title: "✓ Gold Medalist Expertise", desc: "Specialized knowledge in Constitutional Law from my gold medal achievement at CCS University." },
            ].map((item, i) => (
              <div
                key={i}
                className="flex gap-4 p-5 rounded-xl transition-all duration-300"
                style={{ background: "rgba(212,175,55,0.03)", border: "1px solid rgba(212,175,55,0.1)" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.3)"; e.currentTarget.style.background = "rgba(212,175,55,0.06)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.1)"; e.currentTarget.style.background = "rgba(212,175,55,0.03)"; }}
              >
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#d4af37", flexShrink: 0, marginTop: "0.4rem" }} />
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 700, color: "#e8e2d5", marginBottom: "0.4rem" }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "#b8aa8c", lineHeight: 1.6 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section id="testimonials" className="py-20 px-6" style={{ background: "linear-gradient(180deg, rgba(212,175,55,0.02), transparent)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div style={{ fontSize: "0.7rem", color: "#d4af37", letterSpacing: "0.18em", textTransform: "uppercase" }}>Client Stories</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, marginTop: "0.75rem" }}>
              What Clients <span className="gold-text">Say</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="rounded-2xl p-7 transition-all duration-300 hover:translate-y-[-4px]" style={{ background: "linear-gradient(145deg, #121217, #0e0e13)", border: "1px solid rgba(212,175,55,0.12)" }}>
                <IconQuote />
                <p style={{ fontSize: "0.85rem", color: "#c8bc9c", lineHeight: 1.75, margin: "1rem 0 1.5rem", fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ height: 1, background: "rgba(212,175,55,0.12)", marginBottom: "1rem" }} />
                <div className="flex items-center justify-between">
                  <div>
                    <div style={{ fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{t.name}</div>
                    <div style={{ fontSize: "0.65rem", color: "#b8aa8c" }}>{t.role}</div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(t.stars)].map((_, j) => <IconStar key={j} filled />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CONTACT SECTION ══ */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div style={{ fontSize: "0.7rem", color: "#d4af37", letterSpacing: "0.18em", textTransform: "uppercase" }}>Get In Touch</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, margin: "0.75rem 0 1rem" }}>
            Ready to <span className="gold-text">Discuss Your Case?</span>
          </h2>
          <p style={{ color: "#b8aa8c", marginBottom: "2.5rem", maxWidth: 550, marginLeft: "auto", marginRight: "auto" }}>
            The first consultation is <span style={{ color: "#d4af37", fontWeight: 600 }}>absolutely free</span>. Reach out via WhatsApp, call, or Instagram — I respond to every query personally.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="group p-6 rounded-2xl transition-all duration-300 hover:translate-y-[-5px]" style={{ background: "linear-gradient(145deg, #121217, #0e0e13)", border: "1px solid rgba(37,211,102,0.2)", textDecoration: "none" }}>
              <div className="w-14 h-14 rounded-full bg-[#25D366]/10 flex items-center justify-center mx-auto mb-3 text-[#25D366] group-hover:scale-110 transition-transform">
                <IconWhatsApp />
              </div>
              <div style={{ color: "#f5f0e8", fontWeight: 600 }}>WhatsApp</div>
              <div style={{ fontSize: "0.75rem", color: "#b8aa8c", marginTop: "0.25rem" }}>Chat instantly</div>
            </a>

            <a href={CALL_URL} className="group p-6 rounded-2xl transition-all duration-300 hover:translate-y-[-5px]" style={{ background: "linear-gradient(145deg, #121217, #0e0e13)", border: "1px solid rgba(212,175,55,0.2)", textDecoration: "none" }}>
              <div className="w-14 h-14 rounded-full bg-[#d4af37]/10 flex items-center justify-center mx-auto mb-3 text-[#d4af37] group-hover:scale-110 transition-transform">
                <IconPhone />
              </div>
              <div style={{ color: "#f5f0e8", fontWeight: 600 }}>Call Now</div>
              <div style={{ fontSize: "0.75rem", color: "#b8aa8c", marginTop: "0.25rem" }}>+91 {PHONE}</div>
            </a>

            <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="group p-6 rounded-2xl transition-all duration-300 hover:translate-y-[-5px]" style={{ background: "linear-gradient(145deg, #121217, #0e0e13)", border: "1px solid rgba(228,64,95,0.2)", textDecoration: "none" }}>
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#f09433]/20 to-[#bc1888]/20 flex items-center justify-center mx-auto mb-3 text-[#e4405f] group-hover:scale-110 transition-transform">
                <IconInstagram />
              </div>
              <div style={{ color: "#f5f0e8", fontWeight: 600 }}>Instagram</div>
              <div style={{ fontSize: "0.75rem", color: "#b8aa8c", marginTop: "0.25rem" }}>@bhumikaadvocate12</div>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-8 pt-6" style={{ borderTop: "1px solid rgba(212,175,55,0.1)" }}>
            <div className="flex items-center gap-2">
              <IconClock />
              <span style={{ fontSize: "0.8rem", color: "#b8aa8c" }}>Mon-Sat: 10AM - 7PM</span>
            </div>
            <div className="flex items-center gap-2">
              <IconCheck />
              <span style={{ fontSize: "0.8rem", color: "#b8aa8c" }}>Free Consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <IconAward />
              <span style={{ fontSize: "0.8rem", color: "#b8aa8c" }}>500+ Cases Won</span>
            </div>
            <div className="flex items-center gap-2">
              <IconGraduate />
              <span style={{ fontSize: "0.8rem", color: "#b8aa8c" }}>BALLB - CCS University</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ borderTop: "1px solid rgba(212,175,55,0.1)", background: "#08080c", padding: "2rem 1.5rem" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", fontWeight: 700, color: "#d4af37" }}>
            Adv. Bhumika Kumari | BALLB - CCS University
          </div>
          <div style={{ fontSize: "0.7rem", color: "#b8aa8c", textAlign: "center" }}>
            © {new Date().getFullYear()} Bhumika Kumari, Advocate. Saket Court, Delhi | Bar Council of Delhi
          </div>
          <div className="flex gap-4">
            <a href={CALL_URL} style={{ color: "#d4af37", fontSize: "0.75rem", textDecoration: "none" }}>Call</a>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#25D366", fontSize: "0.75rem", textDecoration: "none" }}>WhatsApp</a>
            <a href={IG_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#e4405f", fontSize: "0.75rem", textDecoration: "none" }}>Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;