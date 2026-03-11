import React from 'react';

export default function MasjidLogo({ size = 80, color = '#C9A84C' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Dome */}
      <ellipse cx="50" cy="42" rx="22" ry="18" fill={color} opacity="0.9"/>
      {/* Minaret left */}
      <rect x="16" y="48" width="8" height="30" rx="2" fill={color}/>
      <ellipse cx="20" cy="48" rx="4" ry="5" fill={color}/>
      <rect x="18" y="35" width="4" height="8" rx="1" fill={color}/>
      {/* Minaret right */}
      <rect x="76" y="48" width="8" height="30" rx="2" fill={color}/>
      <ellipse cx="80" cy="48" rx="4" ry="5" fill={color}/>
      <rect x="78" y="35" width="4" height="8" rx="1" fill={color}/>
      {/* Main building */}
      <rect x="28" y="58" width="44" height="20" rx="2" fill={color}/>
      {/* Door */}
      <path d="M44 78 Q44 68 50 68 Q56 68 56 78 Z" fill="#1B5E20"/>
      {/* Windows */}
      <ellipse cx="36" cy="65" rx="4" ry="5" fill="#1B5E20" opacity="0.6"/>
      <ellipse cx="64" cy="65" rx="4" ry="5" fill="#1B5E20" opacity="0.6"/>
      {/* Crescent on dome */}
      <path d="M48 32 Q46 36 50 38 Q54 36 52 32 Q50 29 48 32Z" fill="#1B5E20"/>
      {/* Star */}
      <circle cx="50" cy="28" r="2" fill="#1B5E20"/>
      {/* Letter H integrated */}
      <text x="50" y="52" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1B5E20" fontFamily="serif">হ</text>
    </svg>
  );
}
