import React, { useState } from 'react';
import './Form.css';

export default function Form({ onSubmit }){
  const [data, setData] = useState({ name:'', email:'', message:'' });
  const [errors, setErrors] = useState({});
  function handleChange(e){ setData({ ...data, [e.target.name]: e.target.value }); }
  function validate(){
    const e = {};
    if(!data.name.trim()) e.name='Name is required';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email='Valid email required';
    if(data.message.length < 10) e.message='Min 10 characters';
    setErrors(e);
    return Object.keys(e).length===0;
  }
  function submit(e){
    e.preventDefault();
    if(validate()){ onSubmit && onSubmit(data); alert('Form submitted!'); setData({ name:'', email:'', message:''}); }
  }
  return (
    <form className="form" onSubmit={submit}>
      <h3>Quick Message</h3>
      <label>Name<input name="name" value={data.name} onChange={handleChange} /></label>
      {errors.name && <small className="err">{errors.name}</small>}
      <label>Email<input name="email" value={data.email} onChange={handleChange} /></label>
      {errors.email && <small className="err">{errors.email}</small>}
      <label>Message<textarea name="message" rows="4" value={data.message} onChange={handleChange} /></label>
      {errors.message && <small className="err">{errors.message}</small>}
      <button className="btn primary" type="submit">Send</button>
    </form>
  );
}
