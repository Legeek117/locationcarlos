"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Calendar, MapPin, Search, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section style={{ 
      minHeight: '100vh', 
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      padding: '160px 0 100px 0',
      color: '#fff',
      overflow: 'hidden'
    }}>
      {/* Dynamic Background */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        backgroundImage: 'url("https://images.unsplash.com/photo-1594568284297-7c64464062b1?auto=format&fit=crop&q=80&w=1600")', 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: 1
      }} />
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        background: 'linear-gradient(to bottom, rgba(2, 6, 23, 0.85) 0%, rgba(2, 6, 23, 0.4) 50%, rgba(2, 6, 23, 0.9) 100%)',
        zIndex: 2
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '900px', marginBottom: '6rem' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}
          >
            <span style={{ height: '2px', width: '50px', background: 'var(--primary)' }}></span>
            <span style={{ fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem' }}>L'Agence n°1 à Cotonou</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            style={{ 
              fontSize: 'clamp(3.5rem, 8vw, 5.5rem)', 
              fontWeight: '900', 
              lineHeight: '0.9', 
              letterSpacing: '-0.05em', 
              marginBottom: '2.5rem'
            }}
          >
            Location de Voitures <br /> <span style={{ color: 'var(--primary)' }}>de Référence au Bénin</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            style={{ fontSize: '1.4rem', opacity: 0.9, maxWidth: '650px', marginBottom: '4rem', lineHeight: '1.6', fontWeight: '500' }}
          >
            Déplacez-vous avec élégance et sérénité. Nous mettons à votre disposition une flotte de SUVs et berlines (Prado, Santa Fe, Lexus) parfaitement entretenus.
          </motion.p>
        </div>

        {/* Concrete Booking Form */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ 
            background: 'white', 
            padding: '2.5rem', 
            borderRadius: '32px', 
            boxShadow: '0 40px 100px rgba(0,0,0,0.3)',
            color: 'var(--foreground)'
          }}
        >
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', alignItems: 'end' }}>
             <div className="input-group">
                <label className="label"><MapPin size={16} /> Lieu de départ</label>
                <select className="select">
                   <option>Cotonou - Aéroport Cadjehoun</option>
                   <option>Cotonou - Centre Ville (Jak)</option>
                   <option>Porto-Novo</option>
                </select>
             </div>
             <div className="input-group">
                <label className="label"><Calendar size={16} /> Date de début</label>
                <input type="date" className="input" />
             </div>
             <div className="input-group">
                <label className="label"><Clock size={16} /> Heure</label>
                <input type="time" className="input" />
             </div>
             <div className="input-group">
                <label className="label"><Calendar size={16} /> Date de fin</label>
                <input type="date" className="input" />
             </div>
             <button className="btn-primary" style={{ height: '60px', borderRadius: '18px', width: '100%', fontSize: '1rem' }}>
                Rechercher <Search size={20} />
             </button>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          font-weight: 800;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .select, .input {
          padding: 1rem 0;
          border: none;
          border-bottom: 2px solid var(--border);
          outline: none;
          font-weight: 700;
          font-size: 1rem;
          background: transparent;
          color: var(--foreground);
        }
        .select:focus, .input:focus {
          border-color: var(--primary);
        }
        @media (max-width: 768px) {
          h1 { fontSize: 3.5rem !important; }
        }
      `}</style>
    </section>
  );
}
