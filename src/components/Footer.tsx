"use client";

import React from 'react';
import Link from 'next/link';
import { Car, Mail, Phone, MapPin, Link2 } from 'lucide-react';
import { WHATS_APP_NUMBER } from '@/utils/whatsapp';

export default function Footer() {
  return (
    <footer id="contact" style={{ 
      background: '#f8fafc', 
      backgroundImage: 'url("https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1600")',
      backgroundSize: '600px',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right bottom',
      backgroundBlendMode: 'soft-light',
      padding: '3rem 0 1.5rem 0', 
      borderTop: '1px solid var(--border)',
      fontSize: '0.85rem'
    }}>
      <div className="container">
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          {/* Brand */}
          <div>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800', fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--primary)' }}>
              <Car size={24} />
              <span style={{ letterSpacing: '-1px', color: 'var(--foreground)' }}>LUXE<span style={{ color: 'var(--primary)' }}>DRIVE</span></span>
            </Link>
            <p style={{ color: 'var(--text-dim)', lineHeight: '1.6', marginBottom: '1rem', maxWidth: '250px' }}>
              Référence du luxe automobile au Bénin. Excellence et confort à Cotonou.
            </p>
            <div className="flex gap-2">
              <a href="#" className="glass" style={{ padding: '0.5rem', borderRadius: '8px', color: 'var(--primary)', background: '#fff' }}><Link2 size={16} /></a>
              <a href="#" className="glass" style={{ padding: '0.5rem', borderRadius: '8px', color: 'var(--primary)', background: '#fff' }}><Link2 size={16} /></a>
            </div>
          </div>

          {/* Links */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', gridColumn: 'span 2' }}>
            <div>
              <h4 style={{ fontSize: '0.9rem', fontWeight: '800', marginBottom: '1rem', textTransform: 'uppercase' }}>Services</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li><Link href="/cars" style={{ color: 'var(--text-dim)', fontWeight: '600' }}>Flotte</Link></li>
                <li><Link href="#" style={{ color: 'var(--text-dim)', fontWeight: '600' }}>Mariage</Link></li>
                <li><Link href="#" style={{ color: 'var(--text-dim)', fontWeight: '600' }}>Aéroport</Link></li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: '0.9rem', fontWeight: '800', marginBottom: '1rem', textTransform: 'uppercase' }}>Infos</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li><Link href="/about" style={{ color: 'var(--text-dim)', fontWeight: '600' }}>Histoires</Link></li>
                <li><Link href="/contact" style={{ color: 'var(--text-dim)', fontWeight: '600' }}>Contact</Link></li>
                <li><Link href="#" style={{ color: 'var(--text-dim)', fontWeight: '600' }}>CGV</Link></li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: '800', marginBottom: '1rem', textTransform: 'uppercase' }}>Contact</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li className="flex items-center gap-3" style={{ color: 'var(--text-dim)' }}>
                <MapPin size={16} color="var(--primary)" /> <span>Jak, Cotonou</span>
              </li>
              <li className="flex items-center gap-3" style={{ color: 'var(--text-dim)' }}>
                <Phone size={16} color="var(--primary)" /> <span>{WHATS_APP_NUMBER}</span>
              </li>
              <li className="flex items-center gap-3" style={{ color: 'var(--text-dim)' }}>
                <Mail size={16} color="var(--primary)" /> <span>contact@luxedrive.bj</span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          <p>© {new Date().getFullYear()} Luxe Drive Bénin.</p>
          <div className="flex gap-4">
             <Link href="#">Confidentialité</Link>
             <Link href="#">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
