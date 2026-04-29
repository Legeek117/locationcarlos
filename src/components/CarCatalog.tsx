"use client";

import React from 'react';
import { Fuel, Gauge, Settings, Users } from 'lucide-react';

const CARS = [
  {
    id: 1,
    name: "Porsche 911 Carrera",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800",
    price: 250,
    type: "Sport",
    specs: { users: 2, transmission: "Auto", fuel: "Essence", power: "450hp" }
  },
  {
    id: 2,
    name: "Mercedes-Benz G-Class",
    image: "https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?auto=format&fit=crop&q=80&w=800",
    price: 320,
    type: "SUV",
    specs: { users: 5, transmission: "Auto", fuel: "Diesel", power: "585hp" }
  },
  {
    id: 3,
    name: "Audi R8 V10",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=800",
    price: 290,
    type: "Supercar",
    specs: { users: 2, transmission: "Auto", fuel: "Essence", power: "610hp" }
  },
  {
    id: 4,
    name: "BMW M5 Competition",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800",
    price: 210,
    type: "Berline",
    specs: { users: 5, transmission: "Auto", fuel: "Essence", power: "625hp" }
  },
  {
    id: 5,
    name: "Range Rover Sport",
    image: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=800",
    price: 180,
    type: "Luxury SUV",
    specs: { users: 5, transmission: "Auto", fuel: "Diesel", power: "400hp" }
  },
  {
    id: 6,
    name: "Tesla Model S Plaid",
    image: "https://images.unsplash.com/photo-1617788138017-80ad42243c5d?auto=format&fit=crop&q=80&w=800",
    price: 230,
    type: "Electric",
    specs: { users: 5, transmission: "Auto", fuel: "Élec", power: "1020hp" }
  }
];

export default function CarCatalog() {
  return (
    <section id="cars" className="section container">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.8rem' }}>Notre Flotte</span>
        <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Véhicules de Prestige</h2>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
        {CARS.map((car) => (
          <div key={car.id} className="card">
            <div style={{ position: 'relative', height: '240px' }}>
              <img src={car.image} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: '1rem', right: '1rem' }} className="glass">
                <span style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', fontWeight: '600', borderRadius: '100px' }}>{car.type}</span>
              </div>
            </div>
            
            <div style={{ padding: '1.5rem' }}>
              <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700' }}>{car.name}</h3>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)' }}>{car.price}€</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>/jour</span>
                </div>
              </div>

              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div className="flex items-center gap-4" style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>
                  <Users size={16} /> {car.specs.users} Personnes
                </div>
                <div className="flex items-center gap-4" style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>
                  <Settings size={16} /> {car.specs.transmission}
                </div>
                <div className="flex items-center gap-4" style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>
                  <Fuel size={16} /> {car.specs.fuel}
                </div>
                <div className="flex items-center gap-4" style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>
                  <Gauge size={16} /> {car.specs.power}
                </div>
              </div>

              <button className="btn-primary" style={{ width: '100%', padding: '1rem' }}>Réserver maintenant</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
