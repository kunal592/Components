import React, { useState, useRef, useEffect } from 'react';
import './ProfileMenu.css';

export default function ProfileMenu(){
  const [open,setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(()=>{
    function onClick(e){ if(ref.current && !ref.current.contains(e.target)) setOpen(false); }
    window.addEventListener('click', onClick);
    return ()=> window.removeEventListener('click', onClick);
  },[]);

  return (
    <div className="profile" ref={ref}>
      <button className="avatar" onClick={()=>setOpen(!open)}>
        <img src="https://via.placeholder.com/40" alt="Avatar" />
      </button>
      {open && (
        <div className="menu">
          <a href="#profile">My Account</a>
          <a href="#orders">Orders</a>
          <a href="#logout">Logout</a>
        </div>
      )}
    </div>
  );
}
