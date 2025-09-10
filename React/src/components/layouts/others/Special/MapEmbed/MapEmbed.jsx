import React from 'react';
import './MapEmbed.css';

export default function MapEmbed(){
  return (
    <div className="map">
      <iframe
        title="Store Location"
        src="https://maps.google.com/maps?q=Connaught%20Place%2C%20New%20Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}
