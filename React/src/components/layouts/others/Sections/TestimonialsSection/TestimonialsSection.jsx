import React from 'react';
import './TestimonialsSection.css';

const items = [
  { name:'Aisha', quote:'Quality is top-notch and super comfy!' },
  { name:'Rahul', quote:'Fast delivery and great fits.' },
  { name:'Maya', quote:'Love the sustainable materials.' },
];

export default function TestimonialsSection(){
  return (
    <section className="testimonials section">
      <h2>Loved by Customers</h2>
      <div className="testimonials-grid">
        {items.map((t,i)=> (
          <div key={i} className="testimonial">
            <p>"{t.quote}"</p>
            <small className="muted">— {t.name}</small>
          </div>
        ))}
      </div>
    </section>
  )
}
