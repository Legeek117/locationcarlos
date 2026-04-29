"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Star, Shield, Trophy, Users, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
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
              style={{ fontSize: '4rem' }}
            >
              L'Automobile de Prestige <br /> <span className="text-gradient">au Cœur du Bénin</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.25rem', color: 'var(--text-dim)', lineHeight: '1.8' }}
            >
              Luxe Drive est né de la volonté d'offrir un service de location de classe mondiale à Cotonou. Nous sélectionnons les véhicules les plus exclusifs pour une clientèle exigeante.
            </motion.p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center', marginBottom: '10rem' }} className="about-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 style={{ fontSize: '2.8rem', fontWeight: '800', marginBottom: '2rem', letterSpacing: '-0.02em' }}>Pourquoi nous choisir à Cotonou ?</h2>
              <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
                Naviguer dans les rues de Cotonou exige confort et fiabilité. Chez Luxe Drive, nous garantissons non seulement des véhicules impeccables, mais aussi une assistance locale réactive pour tous vos déplacements au Bénin.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
                <div>
                  <div style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--primary)' }}>100%</div>
                  <div style={{ color: 'var(--text-dim)', fontWeight: '600' }}>Satisfaction Garantie</div>
                </div>
                <div>
                  <div style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--primary)' }}>24h/24</div>
                  <div style={{ color: 'var(--text-dim)', fontWeight: '600' }}>Service Conciergerie</div>
                </div>
              </div>
              <Link href="/cars" className="btn-primary" style={{ marginTop: '3rem' }}>
                Découvrir la flotte <ChevronRight size={20} />
              </Link>
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               style={{ position: 'relative' }}
            >
              <img 
                src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800" 
                alt="Luxe Drive Office" 
                style={{ width: '100%', borderRadius: '40px', boxShadow: '0 40px 80px rgba(37, 99, 235, 0.15)' }} 
              />
            </motion.div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
             {[
               { icon: <Shield size={32} />, title: "Sécurité Bénin", desc: "Véhicules équipés et assurés spécifiquement pour le réseau routier local." },
               { icon: <Star size={32} />, title: "Exclusivité", desc: "Des modèles uniques au Bénin, importés pour votre plaisir exclusif." },
               { icon: <Trophy size={32} />, title: "Leader Local", desc: "Expert n°1 de la location de luxe à Cotonou depuis 5 ans." },
               { icon: <Users size={32} />, title: "Expertise", desc: "Une équipe qui connaît parfaitement Cotonou et ses environs." }
             ].map((item, idx) => (
               <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                style={{ padding: '3rem 2rem', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--border)', background: '#fff' }}
              >
                 <div style={{ color: 'var(--primary)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>{item.icon}</div>
                 <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem', fontWeight: '800' }}>{item.title}</h3>
                 <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem', lineHeight: '1.6' }}>{item.desc}</p>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        @media (max-width: 992px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 4rem !important; }
        }
      `}</style>
    </main>
  );
}
