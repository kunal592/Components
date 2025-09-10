import React from 'react';
import './SignupForm.css';

export default function SignupForm(){ 
  function submit(e){ e.preventDefault(); alert('SignupForm submitted'); } 
  return (
    <form className="auth" onSubmit={submit}>
      <h3>Signup</h3>
      <input placeholder="Name" name="name" />
<input placeholder="Email" name="email" />
<input placeholder="Password" name="password" />
      <button className="btn primary" type="submit">Signup</button>
    </form>
  );
}
