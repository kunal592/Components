import React from 'react';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Refresh Your Wardrobe</h1>
        <p>Discover comfortable, sustainable clothing for every day.</p>
        <div className="hero-actions">
          <button className="btn primary">Shop Men</button>
          <button className="btn">Shop Women</button>
        </div>
      </div>
      <div className="hero-image">
        <img src="https://via.placeholder.com/640x420?text=Hero+Banner" alt="Hero" />
      </div>
    </section>
  );
}
