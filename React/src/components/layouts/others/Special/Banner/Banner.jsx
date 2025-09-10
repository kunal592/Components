import React, { useState } from 'react';
import './Banner.css';

export default function Banner({ message }){
  const [open,setOpen] = useState(true);
  if(!open) return null;
  return (
    <div className="banner">
      <span>{message}</span>
      <button onClick={()=>setOpen(false)} aria-label="Dismiss">×</button>
    </div>
  );
}
