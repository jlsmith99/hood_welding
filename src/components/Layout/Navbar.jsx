import Link from 'next/link';
import { Menu, Phone } from 'lucide-react';
import { ThemeToggle } from '../ThemeToggle';

export default function Navbar() {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      backgroundColor: 'var(--bg-navbar)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-color)',
      zIndex: 50,
      padding: '1rem 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
            HOOD<span className="text-accent">WELDING</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          <Link href="/services" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Services</Link>
          <Link href="/projects" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Our Work</Link>
          <Link href="/about" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>About</Link>
          <Link href="/pay" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Pay Deposit</Link>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <a href="tel:7027670695" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--text-primary)' }} className="desktop-nav">
            <Phone size={18} className="text-accent" />
            <span className="desktop-nav">(702) 767-0695</span>
          </a>
          <Link href="/contact" className="btn btn-primary desktop-nav">
            Get a Quote
          </Link>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }} className="mobile-menu-btn">
            <Menu size={28} />
          </button>
          <ThemeToggle />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @media (min-width: 768px) {
          .mobile-menu-btn { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
        }
      `}} />
    </nav>
  );
}
