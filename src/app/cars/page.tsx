"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CARS, BRANDS } from "@/data/cars";
import { getWhatsAppLink, getBookingMessage } from "@/utils/whatsapp";
import { Fuel, Gauge, Settings, Users, Search, Filter } from 'lucide-react';

export default function CarsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");

  const filteredCars = CARS.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand === "All" || car.brand === selectedBrand;
    return matchesSearch && matchesBrand;
  });

  return (
    <main style={{ 
      background: '#f1f5f9', // Slightly darker base to make the white image pop
      backgroundImage: 'url("https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1600")',
      backgroundSize: '1200px',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      backgroundBlendMode: 'soft-light', // Better for visibility
      backgroundAttachment: 'fixed'
    }}>

      <Navbar />

      
      <section className="section" style={{ paddingTop: '160px' }}>
        <div className="container">
          {/* Header & Controls */}
          <div style={{ marginBottom: '5rem' }}>
            <h1 className="section-title">Catalogue de Prestige</h1>
            
            <div className="flex justify-between items-center" style={{ flexWrap: 'wrap', gap: '2rem' }}>
              {/* Brand Filter */}
              <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                {BRANDS.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(brand)}
                    style={{
                      padding: '0.75rem 1.5rem',
                      borderRadius: '100px',
                      border: '1px solid var(--border)',
                      background: selectedBrand === brand ? 'var(--primary)' : '#fff',
                      color: selectedBrand === brand ? '#fff' : 'var(--foreground)',
                      fontWeight: '700',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      transition: '0.3s'
                    }}
                  >
                    {brand}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
                <Search size={20} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                <input 
                  type="text" 
                  placeholder="Rechercher un modèle..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ width: '100%', padding: '1rem 1rem 1rem 3.5rem', borderRadius: '100px', border: '1px solid var(--border)', outline: 'none', fontWeight: '600' }}
                />
              </div>
            </div>
          </div>

          {/* Catalog Grid */}
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2.5rem' }}>
            <AnimatePresence>
              {filteredCars.map((car) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={car.id} 
                  className="card"
                >
                  <div style={{ position: 'relative', height: '260px' }}>
                    <img src={car.image} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', top: '1rem', right: '1rem' }} className="glass">
                      <span style={{ padding: '0.4rem 1rem', fontSize: '0.75rem', fontWeight: '800', borderRadius: '100px' }}>{car.brand}</span>
                    </div>
                  </div>
                  
                  <div style={{ padding: '2rem' }}>
                    <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                      <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{car.name}</h3>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '1.3rem', fontWeight: '900', color: 'var(--primary)' }}>{car.price}€</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', display: 'block' }}>/ jour</span>
                      </div>
                    </div>

                    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                      <div className="flex items-center gap-3" style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: '600' }}>
                        <Users size={16} /> {car.specs.users} Pers.
                      </div>
                      <div className="flex items-center gap-3" style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: '600' }}>
                        <Settings size={16} /> {car.specs.transmission}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Link href={`/cars/${car.id}`} className="btn-primary" style={{ flex: 1, background: 'var(--foreground)' }}>Explorer</Link>
                      <a href={getWhatsAppLink(getBookingMessage(car.name, car.price))} className="btn-primary" style={{ background: '#25D366' }}>
                         WhatsApp
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredCars.length === 0 && (
            <div style={{ textAlign: 'center', padding: '10rem 0' }}>
              <h2 style={{ color: 'var(--text-dim)' }}>Aucun véhicule ne correspond à votre recherche.</h2>
              <button onClick={() => { setSearchTerm(""); setSelectedBrand("All"); }} className="btn-primary" style={{ marginTop: '2rem' }}>Voir tout le catalogue</button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
