import React, { useState, useEffect } from 'react';
import './Carousel.css';

const slides = [
  { title:'Cozy Hoodies', subtitle:'Stay warm in style', img:'https://via.placeholder.com/1200x420?text=Hoodies' },
  { title:'New Denim', subtitle:'Fits for every body', img:'https://via.placeholder.com/1200x420?text=Denim' },
  { title:'Athleisure', subtitle:'Move with comfort', img:'https://via.placeholder.com/1200x420?text=Athleisure' },
];

export default function Carousel(){
  const [i, setI] = useState(0);
  useEffect(()=>{
    const id = setInterval(()=> setI((p)=> (p+1)%slides.length), 4000);
    return ()=> clearInterval(id);
  },[]);
  const prev = ()=> setI((i-1+slides.length)%slides.length);
  const next = ()=> setI((i+1)%slides.length);
  return (
    <div className="carousel">
      {slides.map((s,idx)=> (
        <div className={`slide ${idx===i?'active':''}`} key={idx} style={{backgroundImage:`url(${s.img})`}}>
          <div className="overlay">
            <h3>{s.title}</h3>
            <p>{s.subtitle}</p>
          </div>
        </div>
      ))}
      <button className="nav prev" onClick={prev}>‹</button>
      <button className="nav next" onClick={next}>›</button>
      <div className="dots">
        {slides.map((_,d)=>(
          <button key={d} className={`dot ${d===i?'on':''}`} onClick={()=>setI(d)} aria-label={`Go to slide ${d+1}`}></button>
        ))}
      </div>
    </div>
  );
}
