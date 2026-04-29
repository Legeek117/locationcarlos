"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Car, ChevronLeft, Mail, Lock, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation d'authentification
    if (email === "admin@luxedrive.bj") {
      router.push("/admin");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <main style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }} className="login-container">
      {/* Left: Visual */}
      <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--foreground)' }}>
        <img 
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200" 
          alt="Login Car" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} 
        />
        <div style={{ position: 'absolute', top: '4rem', left: '4rem' }}>
          <Link href="/" style={{ color: '#fff', fontSize: '1.5rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Car size={32} /> LUXEDRIVE
          </Link>
        </div>
        <div style={{ position: 'absolute', bottom: '4rem', left: '4rem', right: '4rem' }}>
           <h2 style={{ color: '#fff', fontSize: '3rem', fontWeight: '800', lineHeight: '1.1' }}>Le luxe n'attend <br /> que vous.</h2>
           <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: '1.5rem', fontSize: '1.2rem' }}>Connectez-vous pour gérer vos réservations et accéder à des avantages exclusifs.</p>
        </div>
      </div>

      {/* Right: Form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem' }}>
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ width: '100%', maxWidth: '400px' }}
        >
          <Link href="/" className="flex items-center gap-2 mb-8" style={{ color: 'var(--text-dim)', fontWeight: '600', fontSize: '0.9rem' }}>
            <ChevronLeft size={18} /> Retour au site
          </Link>

          <h1 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '0.5rem' }}>Bon retour parmi nous.</h1>
          <p style={{ color: 'var(--text-dim)', marginBottom: '3rem', fontWeight: '500' }}>Veuillez entrer vos informations de connexion.</p>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--foreground)' }}>Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nom@exemple.bj" 
                  style={{ width: '100%', padding: '1.1rem 1.1rem 1.1rem 3rem', borderRadius: '14px', border: '1px solid var(--border)', outline: 'none' }} 
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--foreground)' }}>Mot de passe</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  style={{ width: '100%', padding: '1.1rem 1.1rem 1.1rem 3rem', borderRadius: '14px', border: '1px solid var(--border)', outline: 'none' }} 
                />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ padding: '1.1rem', marginTop: '1rem' }}>
              Se connecter <ArrowRight size={20} />
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
            Pas encore de compte ? <Link href="#" style={{ color: 'var(--primary)', fontWeight: '700' }}>Créer un compte</Link>
          </p>
          
          <div style={{ marginTop: '3rem', padding: '1.5rem', background: 'var(--surface)', borderRadius: '16px', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
            <strong>Note de démo :</strong><br />
            - Admin : `admin@luxedrive.bj`<br />
            - Client : n'importe quel autre email
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .login-container { grid-template-columns: 1fr !important; }
          .login-container > div:first-child { display: none; }
        }
      `}</style>
    </main>
  );
}
