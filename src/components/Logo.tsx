import React from 'react';
import { Settings, Droplets } from 'lucide-react';

interface LogoProps {
  className?: string;
  iconSize?: number;
  dropSize?: number;
  variant?: 'light' | 'dark';
}

export default function Logo({ className = "", iconSize = 24, variant = 'dark' }: LogoProps) {
  const logoUrl = "https://images.pexels.com/photos/36401983/pexels-photo-36401983.jpeg?auto=compress&cs=tinysrgb&w=200";
  
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <img 
        src={logoUrl} 
        alt="MMEC Logo" 
        style={{ width: iconSize, height: iconSize }}
        className="object-contain"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
