import React, { useState } from 'react';
import './Pagination.css';

export default function Pagination({ total=42, perPage=6 }){
  const [page, setPage] = useState(1);
  const pages = Math.ceil(total/perPage);
  return (
    <div className="pagination">
      <button disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</button>
      <span>Page {page} of {pages}</span>
      <button disabled={page===pages} onClick={()=>setPage(p=>Math.min(pages,p+1))}>Next</button>
    </div>
  );
}
