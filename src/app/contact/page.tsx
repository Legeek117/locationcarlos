"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { WHATS_APP_NUMBER, getWhatsAppLink } from '@/utils/whatsapp';

export default function ContactPage() {
  return (
    <main style={{ background: '#fff' }}>
      <Navbar />
      
      <section className="section" style={{ paddingTop: '160px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="section-title"
              style={{ fontSize: '3.5rem' }}
            >
              Contactez Votre Concierge <br /> <span className="text-gradient">à Cotonou</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              style={{ color: 'var(--text-dim)', fontSize: '1.2rem' }}
            >
              Disponible 24h/24 par WhatsApp ou téléphone au Bénin.
            </motion.p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '6rem' }} className="contact-grid">
            {/* Info */}
            <motion.div
               initial={{ opacity: 0, x: -30 }}
               animate={{ opacity: 1, x: 0 }}
            >
              <div style={{ marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '2.5rem' }}>Nos Bureaux</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                  <div className="flex gap-5">
                    <div className="glass" style={{ padding: '1.25rem', borderRadius: '16px', color: 'var(--primary)', background: 'rgba(37, 99, 235, 0.05)', border: 'none' }}><MapPin size={24} /></div>
                    <div>
                      <div style={{ fontWeight: '800', fontSize: '1.1rem' }}>Cotonou, Bénin</div>
                      <div style={{ color: 'var(--text-dim)', marginTop: '0.25rem' }}>Quartier Jak, Avenue Steinmetz</div>
                    </div>
                  </div>
                  <div className="flex gap-5">
                    <div className="glass" style={{ padding: '1.25rem', borderRadius: '16px', color: 'var(--primary)', background: 'rgba(37, 99, 235, 0.05)', border: 'none' }}><Phone size={24} /></div>
                    <div>
                      <div style={{ fontWeight: '800', fontSize: '1.1rem' }}>Téléphone & WhatsApp</div>
                      <div style={{ color: 'var(--text-dim)', marginTop: '0.25rem' }}>{WHATS_APP_NUMBER}</div>
                    </div>
                  </div>
                  <div className="flex gap-5">
                    <div className="glass" style={{ padding: '1.25rem', borderRadius: '16px', color: 'var(--primary)', background: 'rgba(37, 99, 235, 0.05)', border: 'none' }}><Mail size={24} /></div>
                    <div>
                      <div style={{ fontWeight: '800', fontSize: '1.1rem' }}>Support Email</div>
                      <div style={{ color: 'var(--text-dim)', marginTop: '0.25rem' }}>contact@luxedrive.bj</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <a 
                href={getWhatsAppLink("Bonjour Luxe Drive, j'aimerais avoir des informations sur vos services à Cotonou.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary" 
                style={{ width: '100%', padding: '1.5rem', background: '#25D366', fontSize: '1.1rem' }}
              >
                <MessageCircle size={22} /> Discuter sur WhatsApp
              </a>
            </motion.div>

            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ background: '#f8fafc', padding: '4rem', borderRadius: '40px', border: '1px solid var(--border)' }}
            >
              <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="form-row">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontSize: '0.9rem', color: 'var(--foreground)', fontWeight: '700' }}>Nom complet</label>
                    <input type="text" placeholder="Ex: Jean Dupont" style={{ background: '#fff', border: '1px solid var(--border)', padding: '1.25rem', borderRadius: '14px', outline: 'none' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontSize: '0.9rem', color: 'var(--foreground)', fontWeight: '700' }}>Email</label>
                    <input type="email" placeholder="votre@email.com" style={{ background: '#fff', border: '1px solid var(--border)', padding: '1.25rem', borderRadius: '14px', outline: 'none' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontSize: '0.9rem', color: 'var(--foreground)', fontWeight: '700' }}>Message</label>
                  <textarea rows={6} placeholder="Comment pouvons-nous vous aider ?" style={{ background: '#fff', border: '1px solid var(--border)', padding: '1.25rem', borderRadius: '14px', outline: 'none', resize: 'none' }}></textarea>
                </div>
                <button type="submit" className="btn-primary" style={{ padding: '1.5rem', fontSize: '1.1rem' }}>
                  Envoyer ma demande <Send size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        @media (max-width: 992px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 4rem !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
