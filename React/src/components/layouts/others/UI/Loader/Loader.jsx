import React from 'react';
import './Loader.css';

export default function Loader(){
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <div className="spinner"></div>
      <span>Loading…</span>
    </div>
  );
}
