"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/utils/whatsapp";

export default function CTASection() {
  return (
    <section style={{ 
      padding: '12rem 0',
      position: 'relative',
      overflow: 'hidden',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
    }}>
      {/* Background Image with Overlay */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        backgroundImage: 'url("https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1600")', 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Parallax effect
        zIndex: 1
      }} />
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        background: 'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)',
        zIndex: 2
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{ maxWidth: '650px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--primary)', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '2rem' }}>
            <div style={{ width: '40px', height: '2px', background: 'var(--primary)' }}></div>
             L'expérience Béninoise
          </div>
          <h2 style={{ fontSize: '4.5rem', fontWeight: '900', lineHeight: '1.1', marginBottom: '2rem', letterSpacing: '-0.04em' }}>Votre Voyage, <br /> Notre Engagement.</h2>
          <p style={{ fontSize: '1.25rem', opacity: 0.8, marginBottom: '4rem', lineHeight: '1.7' }}>
            De l'aéroport de Cadjehoun aux rues de Cotonou, Luxe Drive vous accompagne avec des véhicules fiables et un service irréprochable.
          </p>
          
          <div className="flex gap-6" style={{ flexWrap: 'wrap' }}>
            <Link href="/cars" className="cta-btn-white">
               Réserver maintenant <ArrowRight size={20} />
            </Link>
            <a 
              href={getWhatsAppLink("Bonjour, je souhaite réserver un véhicule.")} 
              className="cta-btn-blur"
            >
               <MessageCircle size={20} /> WhatsApp
            </a>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .cta-btn-white {
          background: #fff;
          color: var(--foreground);
          padding: 1.5rem 3.5rem;
          border-radius: 100px;
          font-weight: 800;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
          transition: 0.4s;
        }
        .cta-btn-white:hover {
          transform: translateY(-5px);
          box-shadow: 0 30px 60px rgba(0,0,0,0.3);
        }
        .cta-btn-blur {
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          color: #fff;
          padding: 1.5rem 3.5rem;
          border-radius: 100px;
          font-weight: 800;
          font-size: 1.1rem;
          border: 1px solid rgba(255,255,255,0.2);
          display: flex;
          align-items: center;
          gap: 1rem;
          transition: 0.4s;
        }
        .cta-btn-blur:hover {
          background: rgba(255,255,255,0.2);
          transform: translateY(-3px);
        }
        @media (max-width: 768px) {
          h2 { font-size: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
