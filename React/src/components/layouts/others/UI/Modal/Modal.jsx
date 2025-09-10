import React, { useState, useEffect } from 'react';
import './Modal.css';

export default function Modal(){
  const [isOpen, setIsOpen] = useState(false);
  useEffect(()=>{
    function onKey(e){ if(e.key === 'Escape') setIsOpen(false); }
    window.addEventListener('keydown', onKey);
    return ()=> window.removeEventListener('keydown', onKey);
  },[]);
  return (
    <div className="modal-container">
      <button className="btn primary" onClick={()=>setIsOpen(true)}>View Product</button>
      {isOpen && (
        <div className="modal-overlay" onClick={()=>setIsOpen(false)}>
          <div className="modal-content" role="dialog" aria-modal="true" onClick={(e)=>e.stopPropagation()}>
            <button className="close-btn" aria-label="Close" onClick={()=>setIsOpen(false)}>×</button>
            <div className="product">
              <img src="https://via.placeholder.com/400x400?text=Product+Image" alt="Cotton T-Shirt" />
              <div className="product-info">
                <h2>Men's Classic T‑Shirt</h2>
                <p className="price">$29.99</p>
                <p className="desc">Premium cotton tee with a tailored fit. Sustainably made.</p>
                <button className="btn dark">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
