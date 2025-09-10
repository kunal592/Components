import React from 'react';
import './BlogCard.css';

export default function BlogCard({ title, excerpt, image }){
  return (
    <article className="blogcard">
      <img src={image} alt={title} />
      <div className="content">
        <h3>{title}</h3>
        <p>{excerpt}</p>
        <a href="#read">Read more →</a>
      </div>
    </article>
  );
}
