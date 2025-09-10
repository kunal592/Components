import React, { useState } from 'react';
import './ContactForm.css';

export default function ContactForm(){
  const [data,setData] = useState({ name:'', email:'', subject:'', message:'' });
  function change(e){ setData({...data,[e.target.name]:e.target.value}); }
  function submit(e){ e.preventDefault(); alert('Message sent!'); setData({ name:'', email:'', subject:'', message:'' }); }
  return (
    <form className="contact" onSubmit={submit}>
      <h3>Contact Us</h3>
      <div className="row">
        <input placeholder="Name" name="name" value={data.name} onChange={change} />
        <input placeholder="Email" name="email" value={data.email} onChange={change} />
      </div>
      <input placeholder="Subject" name="subject" value={data.subject} onChange={change} />
      <textarea rows="4" placeholder="Message" name="message" value={data.message} onChange={change} />
      <button className="btn primary">Send Message</button>
    </form>
  );
}
