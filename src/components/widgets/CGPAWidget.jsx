import { Star } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function CGPAWidget({ cgpa = 8.4 }) {
  const numRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      { val: 0 },
      {
        val: cgpa,
        duration: 1.5,
        ease: 'power2.out',
        onUpdate: function () {
          if (numRef.current) numRef.current.textContent = this.targets()[0].val.toFixed(2);
        }
      }
    );
  }, [cgpa]);

  const stars = Math.round(cgpa / 2);

  return (
    <div className="h-full p-4 flex flex-col items-center justify-center text-center">
      <Star size={22} color="#f59e0b" fill="#f59e0b" className="mb-2" />
      <p className="text-xs font-semibold mb-1" style={{ color: '#7a9a7a' }}>CGPA</p>
      <p ref={numRef} className="text-3xl font-black gradient-text">0.00</p>
      <div className="flex gap-0.5 mt-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={12}
            fill={i < stars ? '#f59e0b' : 'transparent'}
            color={i < stars ? '#f59e0b' : '#d0e8c0'}
          />
        ))}
      </div>
      <p className="text-xs mt-1" style={{ color: '#7a9a7a' }}>out of 10.0</p>
    </div>
  );
}
