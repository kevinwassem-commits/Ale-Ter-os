import React from 'react';

export const Logo = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 240 280" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Ale Terços Logo">
    {/* Beads Path (Simulated with dashed stroke) */}
    <path 
      d="M180 20 C 220 30, 240 80, 210 110 C 180 140, 80 80, 60 130 C 45 165, 80 200, 115 210" 
      stroke="#e1c9a9" 
      strokeWidth="5" 
      strokeDasharray="0 9" 
      strokeLinecap="round"
      className="opacity-100"
    />
    {/* Connection to Cross */}
    <path d="M115 210 L 115 230" stroke="#e1c9a9" strokeWidth="2" />
    {/* Cross */}
    <path d="M115 230 L 115 270 M 100 245 L 130 245" stroke="#e1c9a9" strokeWidth="4" strokeLinecap="round" />
    
    {/* Text 'Ale' */}
    <text x="120" y="130" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="100" fill="#594031" className="font-bold">Ale</text>
    
    {/* Text 'terços' */}
    <text x="160" y="170" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="32" letterSpacing="0.1em" fill="#8c7b6d" className="font-medium">terços</text>
  </svg>
);