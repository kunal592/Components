import React from 'react';
import './PricingTable.css';

const tiers = [
  { name:'Basic', price: '₹499', features: ['Free shipping over ₹999','Email support','30-day returns']},
  { name:'Plus', price: '₹999', features: ['Priority shipping','Exclusive deals','Early access']},
  { name:'Pro', price: '₹1,999', features: ['VIP support','Free returns','Birthday gift']},
];

export default function PricingTable(){
  return (
    <div className="pricing">
      {tiers.map((t,i)=> (
        <div key={i} className="plan">
          <h3>{t.name}</h3>
          <div className="price">{t.price}</div>
          <ul>{t.features.map((f,ix)=><li key={ix}>{f}</li>)}</ul>
          <button className="btn primary">Choose {t.name}</button>
        </div>
      ))}
    </div>
  );
}
