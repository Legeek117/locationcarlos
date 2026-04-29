"use client";

import React, { useState } from 'react';
import Navbar from "@/components/Navbar";
import { motion } from 'framer-motion';
import { Plus, LayoutGrid, List, BarChart3, Settings, Save, X, Image as ImageIcon } from 'lucide-react';
import { CARS } from "@/data/cars";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('inventory');
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <Navbar />
      
      <section className="section" style={{ paddingTop: '140px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
            <div>
              <h1 style={{ fontSize: '2.8rem', fontWeight: '900', letterSpacing: '-0.04em' }}>Administration</h1>
              <p style={{ color: 'var(--text-dim)', fontWeight: '500' }}>Gérez votre catalogue et suivez vos performances.</p>
            </div>
            <button onClick={() => setShowAddForm(true)} className="btn-primary" style={{ padding: '1rem 2rem', borderRadius: '100px' }}>
              <Plus size={20} /> Ajouter un véhicule
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
             {/* Stats Cards */}
             <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
                <div style={{ background: '#fff', padding: '2rem', borderRadius: '24px', border: '1px solid var(--border)' }}>
                   <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Véhicules Actifs</div>
                   <div style={{ fontSize: '2.5rem', fontWeight: '900' }}>14</div>
                </div>
                <div style={{ background: '#fff', padding: '2rem', borderRadius: '24px', border: '1px solid var(--border)' }}>
                   <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Locations ce mois</div>
                   <div style={{ fontSize: '2.5rem', fontWeight: '900' }}>42</div>
                </div>
                <div style={{ background: '#fff', padding: '2rem', borderRadius: '24px', border: '1px solid var(--border)' }}>
                   <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Chiffre d'affaires</div>
                   <div style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--primary)' }}>12,850€</div>
                </div>
             </div>

             {/* Inventory Table */}
             <div style={{ background: '#fff', borderRadius: '32px', border: '1px solid var(--border)', overflow: 'hidden' }}>
                <div style={{ padding: '2rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <h3 style={{ fontWeight: '800' }}>Inventaire de la Flotte</h3>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: 'var(--surface)' }}>
                      <tr>
                        <th style={{ textAlign: 'left', padding: '1.5rem 2rem', fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-dim)' }}>VÉHICULE</th>
                        <th style={{ textAlign: 'left', padding: '1.5rem 2rem', fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-dim)' }}>MARQUE</th>
                        <th style={{ textAlign: 'left', padding: '1.5rem 2rem', fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-dim)' }}>TYPE</th>
                        <th style={{ textAlign: 'left', padding: '1.5rem 2rem', fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-dim)' }}>PRIX/JOUR</th>
                        <th style={{ textAlign: 'left', padding: '1.5rem 2rem', fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-dim)' }}>ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CARS.map((car) => (
                        <tr key={car.id} style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '1.5rem 2rem' }}>
                            <div className="flex items-center gap-4">
                               <img src={car.image} alt={car.name} style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                               <span style={{ fontWeight: '700' }}>{car.name}</span>
                            </div>
                          </td>
                          <td style={{ padding: '1.5rem 2rem', fontWeight: '600' }}>{car.brand}</td>
                          <td style={{ padding: '1.5rem 2rem', fontWeight: '600' }}>{car.type}</td>
                          <td style={{ padding: '1.5rem 2rem', fontWeight: '700', color: 'var(--primary)' }}>{car.price}€</td>
                          <td style={{ padding: '1.5rem 2rem' }}>
                             <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer' }}>Modifier</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Add Car Modal */}
      {showAddForm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: '1000', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
           <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ background: '#fff', width: '100%', maxWidth: '600px', borderRadius: '32px', overflow: 'hidden', boxShadow: 'var(--shadow-xl)' }}
           >
              <div style={{ padding: '2rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <h3 style={{ fontWeight: '900' }}>Nouveau véhicule</h3>
                 <button onClick={() => setShowAddForm(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><X /></button>
              </div>
              <div style={{ padding: '2.5rem' }}>
                 <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.8rem', fontWeight: '800' }}>Nom du modèle</label>
                            <input type="text" style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none' }} placeholder="Ex: Panamera Turbo" />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.8rem', fontWeight: '800' }}>Marque</label>
                            <input type="text" style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none' }} placeholder="Ex: Porsche" />
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.8rem', fontWeight: '800' }}>Prix par jour (€)</label>
                        <input type="number" style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none' }} placeholder="250" />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.8rem', fontWeight: '800' }}>Image URL</label>
                        <div style={{ position: 'relative' }}>
                            <ImageIcon size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                            <input type="text" style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none' }} placeholder="https://..." />
                        </div>
                    </div>
                    <button type="button" className="btn-primary" style={{ padding: '1.25rem', marginTop: '1.5rem' }}>
                        <Save size={20} /> Enregistrer le véhicule
                    </button>
                 </form>
              </div>
           </motion.div>
        </div>
      )}
    </main>
  );
}
