import React, { useState } from 'react';
import './FAQSection.css';

const faqs = [
  { q:'What is your return policy?', a:'Free returns within 30 days in original condition.'},
  { q:'Do you ship internationally?', a:'Yes, we ship to 40+ countries.'},
  { q:'How do I track my order?', a:'You will receive a tracking link via email.'},
];

export default function FAQSection(){
  const [open, setOpen] = useState(null);
  return (
    <section className="faq section">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqs.map((f,i)=> (
          <div className="faq-item" key={i}>
            <button className="faq-q" onClick={()=> setOpen(open===i? null : i)}>{f.q}</button>
            {open===i && <p className="faq-a">{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
