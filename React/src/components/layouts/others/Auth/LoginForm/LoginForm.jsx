import React from 'react';
import './LoginForm.css';

export default function LoginForm(){ 
  function submit(e){ e.preventDefault(); alert('LoginForm submitted'); } 
  return (
    <form className="auth" onSubmit={submit}>
      <h3>Login</h3>
      <input placeholder="Email" name="email" />
<input placeholder="Password" name="password" />
      <button className="btn primary" type="submit">Login</button>
    </form>
  );
}
