import React from 'react';
import './ForgotPassword.css';

export default function ForgotPassword(){ 
  function submit(e){ e.preventDefault(); alert('ForgotPassword submitted'); } 
  return (
    <form className="auth" onSubmit={submit}>
      <h3>ForgotPassword</h3>
      <input placeholder="Email" name="email" />
      <button className="btn primary" type="submit">ForgotPassword</button>
    </form>
  );
}
