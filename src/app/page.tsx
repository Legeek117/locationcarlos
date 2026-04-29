"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { CARS } from "@/data/cars";
import { Fuel, Users, ArrowRight, Shield, Zap, Music } from "lucide-react";

export default function Home() {
  const featuredCars = CARS.slice(0, 3);

  return (
    <main style={{ background: '#fff' }}>
      <Navbar />
      <Hero />
      
      {/* Features Overview */}
      <section className="section" style={{ background: 'var(--background)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
            <h2 className="section-title">Pourquoi nous à Cotonou ?</h2>
            <p style={{ color: 'var(--text-dim)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>Une qualité de service constant et des véhicules entretenus pour les routes du Bénin.</p>
          </div>

          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            {[
              { icon: <Shield size={32} />, title: "Sécurité Bénin", desc: "Tous nos véhicules sont assurés et géolocalisés pour votre sérénité." },
              { icon: <Zap size={32} />, title: "Disponibilité 24/7", desc: "Livraison rapide à l'aéroport Cadjehoun ou à domicile." },
              { icon: <Music size={32} />, title: "Options Premium", desc: "Climatisation renforcée et systèmes audio haute fidélité." }
            ].map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                style={{ padding: '4rem 3rem', borderRadius: '40px', background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <div style={{ color: 'var(--primary)', marginBottom: '2rem' }}>{f.icon}</div>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '900' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-dim)', lineHeight: '1.6' }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Fleet */}
      <section className="section container">
        <div className="flex justify-between items-end" style={{ marginBottom: '5rem', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 0 }}>Notre Sélection Locale</h2>
            <p style={{ color: 'var(--text-dim)', marginTop: '1rem' }}>Les modèles les plus fiables et confortables pour le Bénin.</p>
          </div>
          <Link href="/cars" className="btn-primary" style={{ padding: '1rem 2.5rem', borderRadius: '100px' }}>
            Catalogue Complet <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '3.5rem' }}>
          {featuredCars.map((car, idx) => (
            <motion.div 
              key={car.id} 
              className="card"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div style={{ position: 'relative', height: '280px', overflow: 'hidden' }}>
                <img src={car.image} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
                  <span style={{ padding: '0.6rem 1.4rem', fontSize: '0.8rem', fontWeight: '800', borderRadius: '100px', background: 'var(--primary)', color: '#fff', boxShadow: '0 10px 20px rgba(37, 99, 235, 0.2)' }}>{car.brand}</span>
                </div>
              </div>
              
              <div style={{ padding: '2.5rem' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: '900' }}>{car.name}</h3>
                </div>
                <div className="flex gap-6" style={{ marginBottom: '2.5rem', fontSize: '0.95rem', color: 'var(--text-dim)', fontWeight: '700' }}>
                  <span className="flex items-center gap-2"><Users size={18} color="var(--primary)" /> {car.specs.users} Pers.</span>
                  <span className="flex items-center gap-2"><Fuel size={18} color="var(--primary)" /> {car.specs.fuel}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontWeight: '900', color: 'var(--foreground)', fontSize: '1.5rem' }}>{car.price}€<span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: '500' }}>/jour</span></div>
                    <Link href={`/cars/${car.id}`} className="btn-primary" style={{ padding: '0.8rem 1.5rem', borderRadius: '100px' }}>Réserver</Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection />

      <Footer />
    </main>
  );
}
