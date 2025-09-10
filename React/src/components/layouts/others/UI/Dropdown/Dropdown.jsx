import React, { useState, useRef, useEffect } from 'react';
import './Dropdown.css';

export default function Dropdown(){
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState('Select Category');
  const ref = useRef(null);
  useEffect(()=>{
    function onClick(e){ if(ref.current && !ref.current.contains(e.target)) setOpen(false); }
    window.addEventListener('click', onClick);
    return ()=> window.removeEventListener('click', onClick);
  },[]);
  const options = ['Men', 'Women', 'Kids', 'Accessories'];
  return (
    <div className="dropdown" ref={ref}>
      <button className="dropdown-btn" onClick={()=>setOpen(!open)}>{label} ▾</button>
      {open && (
        <ul className="dropdown-menu">
          {options.map((o,i)=> (
            <li key={i} onClick={()=>{ setLabel(o); setOpen(false); }}>{o}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
