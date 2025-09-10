import React, { useState } from 'react';
import './SearchBar.css';

export default function SearchBar({ onSearch }){
  const [q,setQ] = useState('');
  function submit(e){ e.preventDefault(); onSearch && onSearch(q); }
  return (
    <form className="search" onSubmit={submit}>
      <input placeholder="Search products..." value={q} onChange={(e)=>setQ(e.target.value)} />
      <button className="btn primary" type="submit">Search</button>
    </form>
  );
}
