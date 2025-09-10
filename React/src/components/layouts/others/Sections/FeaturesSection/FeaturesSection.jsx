import React from 'react';
import './FeaturesSection.css';

const features = [
  { title:'Soft Fabrics', desc:'Premium cotton & blends for all-day comfort.'},
  { title:'Sustainable', desc:'Ethically made, planet-friendly materials.'},
  { title:'Free Returns', desc:'Love it or return it within 30 days.'},
];

export default function FeaturesSection(){
  return (
    <section className="features section">
      <h2>Why Shop With Us</h2>
      <div className="features-grid">
        {features.map((f,i)=> (
          <div key={i} className="feature-card">
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
