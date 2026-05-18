import { useState, useEffect, useRef } from 'react'
import { useCart } from './context/CartContext'
import Menu from './components/Menu'
import Cart from './components/Cart'

// ── Nav ──────────────────────────────────────────────────────────
function Nav() {
  const { totalQty, setIsOpen } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [bump, setBump] = useState(false)
  const prevQty = useRef(totalQty)

  useEffect(() => {
    if (totalQty !== prevQty.current) {
      setBump(true)
      setTimeout(() => setBump(false), 300)
      prevQty.current = totalQty
    }
  }, [totalQty])

  const closeMobile = () => setMenuOpen(false)

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, width: '100%', zIndex: 1000,
        background: 'rgba(26,18,8,0.96)', backdropFilter: 'blur(8px)',
        padding: '0 2rem', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: 68,
        borderBottom: '1px solid rgba(201,146,42,0.3)',
      }}>
        <a href="#home" style={{
          fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.7rem',
          fontWeight: 900, color: 'var(--gold)', letterSpacing: '0.12em',
          textDecoration: 'none', textTransform: 'uppercase',
        }}>
          Un<span style={{ color: 'var(--cream)' }}>charted</span>
        </a>

        <ul style={{ display: 'flex', gap: '2.2rem', listStyle: 'none' }} className="nav-desktop-links">
          {['home','menu','about','contact'].map(id => (
            <li key={id}>
              <a href={`#${id}`} style={{
                color: 'var(--cream)', textDecoration: 'none',
                fontSize: '0.82rem', fontWeight: 600,
                letterSpacing: '0.14em', textTransform: 'uppercase',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--gold)'}
              onMouseLeave={e => e.target.style.color = 'var(--cream)'}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open cart"
            style={{
              position: 'relative', background: 'none', border: 'none',
              cursor: 'pointer', color: 'var(--cream)',
              display: 'flex', alignItems: 'center', padding: 6,
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--cream)'}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <span style={{
              position: 'absolute', top: -4, right: -4,
              background: 'var(--rust)', color: '#fff',
              fontSize: '0.62rem', fontWeight: 700,
              minWidth: 18, height: 18, borderRadius: 9, padding: '0 4px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: bump ? 'scale(1.5)' : 'scale(1)',
              transition: 'transform 0.2s',
            }}>
              {totalQty}
            </span>
          </button>

          <button
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            className="hamburger-btn"
            style={{ display: 'none', flexDirection: 'column', gap: 5, cursor: 'pointer', background: 'none', border: 'none', padding: 4 }}
          >
            <span style={{ display: 'block', width: 24, height: 2, background: 'var(--cream)', transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
            <span style={{ display: 'block', width: 24, height: 2, background: 'var(--cream)', transition: 'all 0.3s', opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: 'block', width: 24, height: 2, background: 'var(--cream)', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div style={{
          display: 'flex', flexDirection: 'column',
          position: 'fixed', top: 68, left: 0, width: '100%',
          background: 'rgba(26,18,8,0.98)', padding: '1.5rem 2rem 2rem',
          zIndex: 999, gap: '1.2rem', borderBottom: '2px solid var(--gold)',
        }}>
          {['home','menu','about','contact'].map(id => (
            <a key={id} href={`#${id}`} onClick={closeMobile} style={{
              color: 'var(--cream)', textDecoration: 'none',
              fontSize: '1.1rem', fontWeight: 600,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .nav-desktop-links { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}

// ── Hero ─────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="home" style={{
      minHeight: '100vh', background: 'var(--dark)',
      display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
      textAlign: 'center', padding: '8rem 2rem 4rem', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80" alt="World cuisine" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.22 }} loading="eager" />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 50%, rgba(184,74,30,0.18) 0%, transparent 60%), radial-gradient(ellipse at 80% 30%, rgba(201,146,42,0.12) 0%, transparent 55%), radial-gradient(ellipse at 50% 90%, rgba(61,90,62,0.15) 0%, transparent 50%)' }} />
      <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'repeating-linear-gradient(45deg, var(--gold) 0, var(--gold) 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />

      <div className="hero-badge" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', border: '1px solid rgba(201,146,42,0.5)', padding: '0.4rem 1.2rem', borderRadius: '2rem', marginBottom: '1.5rem', position: 'relative' }}>
        A World of Flavor Awaits
      </div>

      <h1 className="hero-title" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(4rem,12vw,9rem)', fontWeight: 900, lineHeight: 0.9, color: 'var(--cream)', position: 'relative' }}>
        Un<em style={{ color: 'var(--gold)', fontStyle: 'italic', display: 'block' }}>charted</em>
      </h1>

      <p className="hero-sub" style={{ fontSize: 'clamp(0.95rem,2vw,1.15rem)', color: 'rgba(245,239,224,0.65)', maxWidth: 480, lineHeight: 1.7, marginTop: '1.5rem', fontWeight: 300, position: 'relative' }}>
        An extraordinary dining journey through the world's most beloved cuisines — from the streets of Bangkok to the trattorias of Naples.
      </p>

      <div className="hero-cta" style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', position: 'relative' }}>
        <a href="#menu" style={{ background: 'var(--gold)', color: 'var(--dark)', fontFamily: "'Barlow', sans-serif", fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.9rem 2.2rem', border: 'none', textDecoration: 'none', borderRadius: 2, display: 'inline-block' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#e0a830'; e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.transform = 'none' }}>
          Explore the Menu
        </a>
        <a href="#about" style={{ background: 'transparent', color: 'var(--cream)', border: '1px solid rgba(245,239,224,0.4)', fontFamily: "'Barlow', sans-serif", fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.9rem 2.2rem', textDecoration: 'none', borderRadius: 2, display: 'inline-block' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(245,239,224,0.4)'; e.currentTarget.style.color = 'var(--cream)'; e.currentTarget.style.transform = 'none' }}>
          Our Story
        </a>
      </div>

      <div className="hero-scroll" style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', color: 'rgba(245,239,224,0.4)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
        Scroll
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(201,146,42,0.6), transparent)' }} />
      </div>
    </section>
  )
}

// ── About ─────────────────────────────────────────────────────────
function About() {
  const stats = [
    { num: '40+', label: 'Countries Represented' },
    { num: '6',   label: 'Years of Adventure' },
    { num: '120+',label: 'Dishes on Rotation' },
    { num: '3★',  label: 'Zagat Rated' },
  ]
  return (
    <section id="about" style={{ padding: '6rem 2rem', background: 'var(--dark)', color: 'var(--cream)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem' }}>Our Story</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 700, lineHeight: 1.15, color: 'var(--cream)' }}>
          Where Every Dish is a <em style={{ fontStyle: 'italic', color: 'var(--rust)' }}>Discovery</em>
        </h2>
        <div className="divider" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', alignItems: 'center', marginTop: '3rem' }}>
          <div>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.85, color: 'rgba(245,239,224,0.78)', marginBottom: '1.2rem' }}>
              Born from a lifelong obsession with world travel, <strong style={{ color: 'var(--gold)', fontWeight: 600 }}>Uncharted</strong> was founded in 2018 by Chef Mara Osei and her partner, sommelier Devraj Pillai. After years of eating their way through 40+ countries, they wanted to create a single destination where guests could experience the world's most vibrant flavors without leaving the table.
            </p>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.85, color: 'rgba(245,239,224,0.78)', marginBottom: '1.2rem' }}>
              Every dish on our menu tells a story — sourced from local farms, inspired by grandmothers' kitchens, and elevated with thoughtful technique. We believe great food is the most honest form of cultural exchange.
            </p>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.85, color: 'rgba(245,239,224,0.78)' }}>
              <strong style={{ color: 'var(--gold)', fontWeight: 600 }}>Our mission:</strong> to introduce curious eaters to dishes and ingredients they've never encountered, while honoring the traditions they come from.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '2rem' }}>
              {stats.map(s => (
                <div key={s.label} style={{ border: '1px solid rgba(201,146,42,0.25)', padding: '1.4rem', borderRadius: 4, background: 'rgba(201,146,42,0.04)' }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.4rem', color: 'var(--gold)', fontWeight: 700 }}>{s.num}</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(245,239,224,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.2rem' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative', borderRadius: 4, overflow: 'hidden', aspectRatio: '4/5', background: 'linear-gradient(135deg, #3D1A08 0%, #5A2A0E 40%, #2C1F0E 100%)' }}>
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" alt="Fine dining" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
            <div style={{ position: 'absolute', inset: 0, border: '2px solid rgba(201,146,42,0.2)', borderRadius: 4, pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', background: 'var(--gold)', color: 'var(--dark)', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.5rem 1rem' }}>
              Est. 2018 · New York City
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Gallery ───────────────────────────────────────────────────────
const SLIDES = [
  { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80', title: 'Moroccan Tagine Night', sub: 'Slow-cooked lamb, apricots, and preserved lemon — a weekly special' },
  { src: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&q=80', title: 'Omakase Sundays', sub: "Chef Mara's weekly Japanese tasting experience — 8 courses, no menu" },
  { src: 'https://images.unsplash.com/photo-1567529692333-de9fd6772897?w=1200&q=80', title: 'West African Feast', sub: 'Yassa, jollof, and egusi — a celebration of West African home cooking' },
  { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80', title: 'Pizza Napoletana', sub: 'Wood-fired in our Italian import oven — 900°F, 90 seconds, perfection' },
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80', title: 'The Dining Room', sub: 'Warm candlelight, reclaimed wood, and global art — our home for you' },
  { src: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&q=80', title: 'Garden-to-Table', sub: 'Partnership with 12 local farms brings daily fresh produce to our kitchen' },
]

function Gallery() {
  const [current, setCurrent] = useState(0)

  const goTo = (n) => setCurrent((n + SLIDES.length) % SLIDES.length)

  useEffect(() => {
    const t = setInterval(() => goTo(current + 1), 4500)
    return () => clearInterval(t)
  }, [current])

  return (
    <section id="gallery" style={{ padding: '6rem 2rem', background: 'var(--dark)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem' }}>Visual Journey</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 700, lineHeight: 1.15, color: 'var(--cream)' }}>
          A Feast for the <em style={{ color: 'var(--gold)' }}>Eyes</em>
        </h2>
        <div className="divider" />

        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 6 }}>
          <div style={{ display: 'flex', transition: 'transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94)', transform: `translateX(-${current * 100}%)` }}>
            {SLIDES.map((s, i) => (
              <div key={i} style={{ minWidth: '100%', position: 'relative', aspectRatio: '16/7', overflow: 'hidden', background: 'var(--dark)' }}>
                <img src={s.src} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', position: 'absolute', inset: 0 }} loading="lazy" />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,18,8,0.8) 0%, transparent 60%)' }} />
                <div style={{ position: 'absolute', bottom: '2rem', left: '2.5rem', color: 'var(--cream)' }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 700 }}>{s.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(245,239,224,0.7)', marginTop: '0.3rem' }}>{s.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {[{ dir: -1, label: '←', cls: 'left: 1rem' }, { dir: 1, label: '→', cls: 'right: 1rem' }].map(({ dir, label, cls }) => (
            <button key={dir} onClick={() => goTo(current + dir)} style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', [dir === -1 ? 'left' : 'right']: '1rem', background: 'rgba(201,146,42,0.9)', color: 'var(--dark)', border: 'none', cursor: 'pointer', width: 46, height: 46, borderRadius: '50%', fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(201,146,42,0.9)'; e.currentTarget.style.transform = 'translateY(-50%)' }}>
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.2rem' }}>
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} style={{ width: 8, height: 8, borderRadius: '50%', background: i === current ? 'var(--gold)' : 'rgba(245,239,224,0.25)', border: 'none', cursor: 'pointer', transform: i === current ? 'scale(1.3)' : 'scale(1)', transition: 'all 0.2s' }} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Contact ───────────────────────────────────────────────────────
function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    e.target.reset()
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" style={{ padding: '6rem 2rem', background: 'var(--warm-white)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem' }}>Find Us</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 700, lineHeight: 1.15, color: 'var(--dark)' }}>
          Visit & <em style={{ fontStyle: 'italic', color: 'var(--rust)' }}>Connect</em>
        </h2>
        <div className="divider" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', marginTop: '3rem' }}>
          <div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { id: 'name',    label: 'Your Name',      type: 'text',  placeholder: 'Jane Smith' },
                { id: 'email',   label: 'Email Address',  type: 'email', placeholder: 'jane@email.com' },
              ].map(f => (
                <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label htmlFor={f.id} style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--light-text)' }}>{f.label}</label>
                  <input id={f.id} type={f.type} placeholder={f.placeholder} required style={{ background: 'white', border: '1.5px solid rgba(201,146,42,0.2)', padding: '0.85rem 1rem', borderRadius: 3, fontFamily: "'Barlow', sans-serif", fontSize: '0.95rem', color: 'var(--dark)', outline: 'none' }}
                    onFocus={e => e.target.style.borderColor = 'var(--gold)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(201,146,42,0.2)'} />
                </div>
              ))}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label htmlFor="message" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--light-text)' }}>Message</label>
                <textarea id="message" placeholder="Reservation request, dietary needs, or just say hello..." required rows={5} style={{ background: 'white', border: '1.5px solid rgba(201,146,42,0.2)', padding: '0.85rem 1rem', borderRadius: 3, fontFamily: "'Barlow', sans-serif", fontSize: '0.95rem', color: 'var(--dark)', outline: 'none', resize: 'vertical' }}
                  onFocus={e => e.target.style.borderColor = 'var(--gold)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(201,146,42,0.2)'} />
              </div>
              <button type="submit" style={{ background: 'var(--dark)', color: 'var(--gold)', border: 'none', cursor: 'pointer', fontFamily: "'Barlow', sans-serif", fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '1rem 2rem', borderRadius: 2, alignSelf: 'flex-start' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--rust)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--dark)'; e.currentTarget.style.transform = 'none' }}>
                Send Message
              </button>
              {sent && <p style={{ color: 'var(--moss)', fontWeight: 600, fontSize: '0.9rem' }}>✓ Message sent! We'll be in touch within 24 hours.</p>}
            </form>
            <div style={{ marginTop: '1.5rem' }}>
              <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', marginBottom: '0.8rem', color: 'var(--dark)' }}>Uncharted Restaurant</h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--light-text)', marginBottom: '0.4rem' }}><strong style={{ color: 'var(--dark)' }}>Address:</strong> 142 West 10th Street, New York, NY 10014</p>
              <p style={{ fontSize: '0.92rem', color: 'var(--light-text)', marginBottom: '0.4rem' }}><strong style={{ color: 'var(--dark)' }}>Phone:</strong> (212) 555-0189</p>
              <p style={{ fontSize: '0.92rem', color: 'var(--light-text)' }}><strong style={{ color: 'var(--dark)' }}>Email:</strong> hello@unchartednyc.com</p>
            </div>
          </div>
          <div style={{ borderRadius: 6, overflow: 'hidden', border: '2px solid rgba(201,146,42,0.2)', minHeight: 350 }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.1623!2d-74.0018!3d40.7306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a87e8a62d3%3A0x63e8b62e4d15fecf!2sWest+Village%2C+New+York%2C+NY!5e0!3m2!1sen!2sus!4v1234567890"
              title="Uncharted location"
              style={{ width: '100%', height: '100%', minHeight: 350, border: 'none' }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: 'var(--dark)', color: 'rgba(245,239,224,0.6)', padding: '3rem 2rem 2rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', paddingBottom: '2.5rem', borderBottom: '1px solid rgba(201,146,42,0.15)' }}>
        <div>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.6rem', fontWeight: 900, color: 'var(--gold)', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'block', marginBottom: '0.8rem' }}>Uncharted</span>
          <p style={{ fontSize: '0.88rem', lineHeight: 1.7, maxWidth: 280 }}>A culinary passport to the world's most extraordinary flavors. Eat curiously. Discover boldly.</p>
          <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1.2rem' }}>
            {['♥', 'f', '▶', '𝕏'].map((icon, i) => (
              <a key={i} href="#" style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(201,146,42,0.12)', border: '1px solid rgba(201,146,42,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', textDecoration: 'none', fontSize: '0.85rem' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.color = 'var(--dark)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(201,146,42,0.12)'; e.currentTarget.style.color = 'var(--gold)' }}>
                {icon}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h5 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>Hours</h5>
          {['Mon – Thu: 5pm – 10pm', 'Fri – Sat: 5pm – 11:30pm', 'Sunday: 11am – 9pm'].map(h => <p key={h} style={{ fontSize: '0.85rem', lineHeight: 1.9 }}>{h}</p>)}
          <p style={{ fontSize: '0.85rem', marginTop: '0.6rem', color: 'var(--gold)' }}>Brunch on weekends!</p>
        </div>
        <div>
          <h5 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>Navigate</h5>
          <ul style={{ listStyle: 'none' }}>
            {[['home','Home'],['menu','Menu'],['about','About'],['gallery','Gallery'],['contact','Contact & Reservations']].map(([id, label]) => (
              <li key={id} style={{ lineHeight: 1.9 }}>
                <a href={`#${id}`} style={{ fontSize: '0.85rem', color: 'rgba(245,239,224,0.6)', textDecoration: 'none' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,239,224,0.6)'}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div style={{ maxWidth: 1100, margin: '0 auto', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <p style={{ fontSize: '0.78rem' }}>© 2024 Uncharted Restaurant · 142 West 10th St, New York, NY</p>
        <p style={{ fontSize: '0.78rem' }}>Made with ❤️ and a well-worn passport</p>
      </div>
    </footer>
  )
}

// ── App ───────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Nav />
      <Cart />
      <main style={{ paddingTop: 68 }}>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
