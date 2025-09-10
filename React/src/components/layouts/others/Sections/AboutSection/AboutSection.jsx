import React from 'react';
import './AboutSection.css';

export default function AboutSection(){
  return (
    <section className="about section">
      <div className="about-text">
        <h2>About Us</h2>
        <p>We design timeless essentials with a focus on comfort, quality, and sustainability.</p>
      </div>
      <img className="about-img" src="https://via.placeholder.com/520x360?text=About+Image" alt="About" />
    </section>
  )
}
