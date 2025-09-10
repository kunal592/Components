import React from 'react';
import './ServicesSection.css';

const data = [
  { title:'Personal Styling', desc:'One-on-one virtual styling sessions.'},
  { title:'Fast Shipping', desc:'2–4 day shipping in most regions.'},
  { title:'Gift Wrapping', desc:'Make it special at checkout.'},
  { title:'Size Guide', desc:'Find your perfect fit.'},
];

export default function ServicesSection(){
  return (
    <section className="services section">
      <h2>Our Services</h2>
      <div className="services-grid">
        {data.map((s,i)=> (
          <div key={i} className="service-card">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
