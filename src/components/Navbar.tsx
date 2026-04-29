"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Car, Menu, X, User, Phone } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Véhicules', href: '/cars' },
    { name: 'À propos', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav style={{ 
      position: 'fixed', 
      top: isScrolled ? '0' : '30px', 
      left: 0, 
      right: 0, 
      zIndex: 1000, 
      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      padding: '0 1.5rem'
    }}>
      <div className="container" style={{ 
        background: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'white',
        backdropFilter: 'blur(10px)',
        padding: '1.25rem 2.5rem',
        borderRadius: isScrolled ? '0 0 30px 30px' : '24px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        border: '1px solid rgba(0,0,0,0.05)',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ background: 'var(--primary)', color: '#fff', padding: '0.6rem', borderRadius: '14px' }}>
            <Car size={24} />
          </div>
          <span style={{ fontWeight: '900', fontSize: '1.4rem', letterSpacing: '-1.5px', textTransform: 'uppercase', color: 'var(--foreground)' }}>
            LUXE<span style={{ color: 'var(--primary)' }}>DRIVE</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="desktop-menu" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              style={{ 
                fontSize: '0.9rem', 
                fontWeight: '700', 
                color: pathname === link.href ? 'var(--primary)' : 'var(--foreground)',
                padding: '0.75rem 1.25rem',
                borderRadius: '12px',
                transition: '0.3s',
                background: pathname === link.href ? 'var(--surface)' : 'transparent'
              }}
              className="nav-link"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="desktop-menu" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link href="/login" style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-dim)', padding: '0 1rem' }}>Connexion</Link>
          <Link href="/login" className="btn-primary" style={{ padding: '0.9rem 2rem', borderRadius: '16px', fontSize: '0.9rem', fontWeight: '800', boxShadow: '0 10px 20px rgba(37, 99, 235, 0.2)' }}>
             <User size={18} /> Mon Espace
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ display: 'none', background: 'var(--surface)', border: 'none', padding: '0.8rem', borderRadius: '12px' }}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="glass" style={{ margin: '1rem auto', padding: '2rem', borderRadius: '24px', boxShadow: 'var(--shadow-xl)', maxWidth: '500px' }}>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             {navLinks.map((link) => (
               <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: '700', fontSize: '1.1rem', padding: '1rem', borderRadius: '16px', background: pathname === link.href ? 'var(--surface)' : 'transparent' }}>{link.name}</Link>
             ))}
             <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="btn-primary" style={{ padding: '1.25rem' }}>Espace Client</Link>
           </div>
        </div>
      )}

      <style jsx>{`
        @media (max-width: 992px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
        .nav-link:hover { 
          color: var(--primary) !important;
          transform: translateY(-2px);
        }
      `}</style>
    </nav>
  );
}
