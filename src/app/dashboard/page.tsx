"use client";

import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from 'framer-motion';
import { 
  Clock, 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  LayoutDashboard, 
  User, 
  Settings, 
  LogOut, 
  MessageCircle, 
  CreditCard,
  FileText,
  AlertCircle,
  Car
} from 'lucide-react';
import { getWhatsAppLink } from '@/utils/whatsapp';

const MY_RENTALS = [
  { id: 1, car: "Toyota Land Cruiser Prado", date: "15 Mai - 20 Mai 2026", status: "Terminé", price: 750, payment: "Payé", ref: "LD-9821" },
  { id: 2, car: "Hyundai Santa Fe Luxury", date: "22 Avril - 24 Avril 2026", status: "Terminé", price: 240, payment: "Payé", ref: "LD-7732" },
  { id: 3, car: "Lexus RX 350", date: "10 Juin - 12 Juin 2026", status: "En attente", price: 260, payment: "Partiel", ref: "LD-6612" }
];

export default function DashboardPage() {
  return (
    <main style={{ 
      background: '#f1f5f9',
      backgroundImage: 'url("https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1600")',
      backgroundSize: '1200px',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right bottom',
      backgroundBlendMode: 'soft-light',
      backgroundAttachment: 'fixed'
    }}>

      <Navbar />

      
      <section className="section" style={{ paddingTop: '180px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '4rem' }} className="dash-grid">
            {/* Sidebar */}
            <aside>
              <div style={{ background: '#fff', padding: '2.5rem', borderRadius: '32px', border: '1px solid var(--border)', position: 'sticky', top: '150px', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                  <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary) 0%, #1d4ed8 100%)', margin: '0 auto 1.5rem auto', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2.2rem', fontWeight: '900', boxShadow: '0 15px 30px rgba(37, 99, 235, 0.2)' }}>JD</div>
                  <h3 style={{ fontWeight: '900', fontSize: '1.2rem' }}>Jean Dupont</h3>
                  <div style={{ fontSize: '0.75rem', background: 'rgba(37, 99, 235, 0.05)', color: 'var(--primary)', padding: '0.4rem 1rem', borderRadius: '100px', display: 'inline-block', marginTop: '0.5rem', fontWeight: '800' }}>MEMBRE PLATINUM</div>
                </div>
                
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <button className="nav-btn active"><LayoutDashboard size={18} /> Tableau de bord</button>
                  <button className="nav-btn"><FileText size={18} /> Mes Contrats</button>
                  <button className="nav-btn"><CreditCard size={18} /> Paiements</button>
                  <button className="nav-btn"><User size={18} /> Profil</button>
                  <div style={{ height: '1px', background: 'var(--border)', margin: '1.5rem 0' }}></div>
                  <button className="nav-btn" style={{ color: '#ef4444' }}><LogOut size={18} /> Déconnexion</button>
                </nav>

                <a 
                  href={getWhatsAppLink("Besoin d'assistance pour ma location.")}
                  target="_blank"
                  className="btn-primary" 
                  style={{ width: '100%', marginTop: '2.5rem', padding: '1rem', background: '#25D366', borderRadius: '16px' }}
                >
                  <MessageCircle size={18} /> Support 24/7
                </a>
              </div>
            </aside>

            {/* Main Content */}
            <div>
              <div style={{ marginBottom: '4rem' }}>
                 <h1 style={{ fontSize: '3rem', fontWeight: '900', letterSpacing: '-0.05em' }}>Bonjour, Jean 👋</h1>
                 <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', marginTop: '0.5rem', fontWeight: '500' }}>Voici un aperçu de vos activités de location à Cotonou.</p>
              </div>

              {/* Quick Actions */}
              <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
                <div style={{ background: '#fff', padding: '2rem', borderRadius: '28px', border: '1px solid var(--border)' }}>
                   <div style={{ background: '#ecfdf5', color: '#059669', width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}><CheckCircle2 size={20} /></div>
                   <div style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Locations Réussies</div>
                   <div style={{ fontSize: '2.2rem', fontWeight: '900' }}>08</div>
                </div>
                <div style={{ background: '#fff', padding: '2rem', borderRadius: '28px', border: '1px solid var(--border)' }}>
                   <div style={{ background: '#eff6ff', color: 'var(--primary)', width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}><Clock size={20} /></div>
                   <div style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>À venir</div>
                   <div style={{ fontSize: '2.2rem', fontWeight: '900' }}>02</div>
                </div>
                <div style={{ background: '#fff', padding: '2rem', borderRadius: '28px', border: '1px solid var(--border)' }}>
                   <div style={{ background: '#fff7ed', color: '#ea580c', width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}><AlertCircle size={20} /></div>
                   <div style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Litiges / Retards</div>
                   <div style={{ fontSize: '2.2rem', fontWeight: '900' }}>00</div>
                </div>
              </div>

              {/* Active Rental Alert */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ background: 'var(--foreground)', color: '#fff', padding: '2.5rem', borderRadius: '32px', marginBottom: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}
              >
                <div>
                   <span style={{ fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1px', background: 'rgba(255,255,255,0.1)', padding: '0.4rem 1rem', borderRadius: '100px' }}>LOCATION EN COURS</span>
                   <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginTop: '1rem' }}>Toyota Land Cruiser Prado</h2>
                   <p style={{ opacity: 0.7, marginTop: '0.5rem' }}>Retour prévu le 20 Mai 2026 à l'Aéroport de Cadjehoun.</p>
                </div>
                <button className="btn-primary" style={{ background: '#fff', color: 'var(--foreground)', padding: '1rem 2rem' }}>Détails du contrat</button>
              </motion.div>

              <div style={{ background: '#fff', padding: '3rem', borderRadius: '32px', border: '1px solid var(--border)' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '900' }}>Historique et Facturation</h2>
                    <button style={{ color: 'var(--primary)', fontWeight: '700', border: 'none', background: 'none', fontSize: '0.9rem', cursor: 'pointer' }}>Tout voir</button>
                 </div>
                
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                   {MY_RENTALS.map((rental) => (
                     <div 
                       key={rental.id}
                       style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                     >
                       <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                         <div style={{ background: 'var(--surface)', padding: '1rem', borderRadius: '16px', color: 'var(--primary)' }}>
                           <Car size={24} />
                         </div>
                         <div>
                           <div style={{ fontWeight: '800', fontSize: '1.1rem' }}>{rental.car}</div>
                           <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '0.2rem' }}>Ref: {rental.ref} • {rental.date}</div>
                         </div>
                       </div>
                       <div style={{ textAlign: 'right' }}>
                          <div style={{ fontWeight: '900', fontSize: '1.1rem' }}>{rental.price} €</div>
                          <span style={{ 
                            fontSize: '0.75rem', 
                            fontWeight: '800',
                            color: rental.payment === 'Payé' ? '#16a34a' : '#ea580c'
                          }}>
                            {rental.payment}
                          </span>
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        .nav-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.1rem 1.5rem;
          border-radius: 16px;
          border: none;
          background: transparent;
          color: var(--text-dim);
          font-weight: 700;
          cursor: pointer;
          transition: 0.3s;
          width: 100%;
          text-align: left;
        }
        .nav-btn:hover { background: var(--surface); color: var(--primary); }
        .active { background: var(--foreground) !important; color: #fff !important; }
        @media (max-width: 992px) {
          .dash-grid { grid-template-columns: 1fr !important; }
          aside { position: relative !important; top: 0 !important; }
        }
      `}</style>
    </main>
  );
}
