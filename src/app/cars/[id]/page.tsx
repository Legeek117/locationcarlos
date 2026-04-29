"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CARS } from "@/data/cars";
import { getWhatsAppLink, getBookingMessage } from "@/utils/whatsapp";
import { Fuel, Gauge, Settings, Users, ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';

export default function CarDetailsPage() {
  const params = useParams();
  const car = CARS.find(c => c.id === params.id);

  if (!car) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="section-title">Véhicule non trouvé</h1>
        <Link href="/cars" className="btn-primary">Retour au catalogue</Link>
      </div>
    );
  }

  return (
    <main style={{ background: '#fff' }}>
      <Navbar />
      
      <section className="section" style={{ paddingTop: '160px' }}>
        <div className="container">
          <Link href="/cars" className="flex items-center gap-2 mb-10" style={{ color: 'var(--text-dim)', fontWeight: '600' }}>
            <ArrowLeft size={20} /> Retour au catalogue
          </Link>

          <div className="grid details-grid" style={{ gridTemplateColumns: '1.2fr 0.8fr', gap: '5rem' }}>
            {/* Left: Images & Info */}
            <div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                style={{ position: 'relative', overflow: 'hidden', borderRadius: '32px', boxShadow: '0 30px 60px rgba(0,0,0,0.1)' }}
              >
                <img src={car.image} alt={car.name} style={{ width: '100%', display: 'block' }} />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ marginTop: '3rem' }}
              >
                <h1 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '1.5rem', letterSpacing: '-0.03em' }}>{car.name}</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-dim)', lineHeight: '1.8', marginBottom: '3rem' }}>
                  {car.description}
                </p>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                  {[
                    { icon: <Users size={24} />, label: "Passagers", value: `${car.specs.users} Pers.` },
                    { icon: <Settings size={24} />, label: "Transmission", value: car.specs.transmission },
                    { icon: <Fuel size={24} />, label: "Carburant", value: car.specs.fuel },
                    { icon: <Gauge size={24} />, label: "Puissance", value: car.specs.power }
                  ].map((spec, idx) => (
                    <div key={idx} className="glass" style={{ padding: '2rem', borderRadius: '24px', border: '1px solid var(--border)' }}>
                      <div style={{ color: 'var(--primary)', marginBottom: '0.75rem' }}>{spec.icon}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: '600' }}>{spec.label}</div>
                      <div style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '0.25rem' }}>{spec.value}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right: Booking Summary */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              style={{ background: 'var(--surface)', padding: '3rem', borderRadius: '40px', height: 'fit-content', position: 'sticky', top: '140px', border: '1px solid var(--border)' }}
            >
              <div style={{ marginBottom: '2.5rem' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-dim)', fontWeight: '600' }}>Prix journalier</span>
                <div style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--primary)', letterSpacing: '-0.02em' }}>
                  {car.price}€ <span style={{ fontSize: '1.1rem', color: 'var(--text-dim)', fontWeight: '500' }}>/ jour</span>
                </div>
              </div>

              <div style={{ marginBottom: '3rem' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.5rem' }}>Luxe Drive Cotonou inclut :</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {[
                    "Assurance Prestige incluse",
                    "Kilométrage illimité au Bénin",
                    "Service Conciergerie 24/7",
                    "Livraison Aéroport Cotonou"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3" style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: '500' }}>
                      <CheckCircle2 size={18} color="#25D366" /> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href={getWhatsAppLink(getBookingMessage(car.name, car.price))} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary" 
                style={{ width: '100%', padding: '1.5rem', fontSize: '1.2rem', background: '#25D366', boxShadow: '0 10px 30px rgba(37, 211, 102, 0.3)' }}
              >
                <MessageCircle size={22} /> Réserver sur WhatsApp
              </a>
              
              <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '1.5rem', fontWeight: '500' }}>
                Réponse instantanée par notre équipe au Bénin.
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        @media (max-width: 1024px) {
          .details-grid { grid-template-columns: 1fr !important; gap: 4rem !important; }
        }
      `}</style>
    </main>
  );
}
