import { useRef } from 'react';
import { gsap } from 'gsap';

export function Card({ children, className = '', onClick, hover = false, style = {} }) {
  const ref = useRef(null);

  const handleMouseEnter = () => {
    if (!hover) return;
    gsap.to(ref.current, {
      scale: 1.025,
      boxShadow: '0 8px 28px rgba(74,124,74,0.18)',
      duration: 0.25,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!hover) return;
    gsap.to(ref.current, {
      scale: 1,
      boxShadow: '0 2px 12px rgba(74,124,74,0.10)',
      duration: 0.25,
      ease: 'power2.out',
    });
  };

  return (
    <div
      ref={ref}
      className={`card ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={style}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

export function GreenCard({ children, className = '', style = {} }) {
  return (
    <div className={`card-green ${className}`} style={style}>
      {children}
    </div>
  );
}
