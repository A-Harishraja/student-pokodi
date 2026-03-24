import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { TrendingUp } from 'lucide-react';

export function MarksWidget({ data }) {
  const numRef = useRef(null);

  useEffect(() => {
    if (!data) return;
    gsap.fromTo(numRef.current,
      { textContent: 0 },
      {
        textContent: data.obtained || 40,
        duration: 1.2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        onUpdate: function () {
          if (numRef.current) numRef.current.textContent = Math.round(this.targets()[0].textContent);
        }
      }
    );
  }, [data]);

  const obtained = data?.totalObtained ?? 40;
  const max = data?.totalMax ?? 80;
  const pct = Math.round((obtained / max) * 100);

  return (
    <div className="h-full p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-base" style={{ color: '#1a2e1a' }}>Marks Summary</h3>
        <TrendingUp size={18} color="#4caf50" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="relative w-24 h-24">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="#e8f5e3" strokeWidth="8" />
            <circle
              cx="40" cy="40" r="34" fill="none"
              stroke="#4caf50" strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${(pct / 100) * 213.6} 213.6`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span ref={numRef} className="text-xl font-black" style={{ color: '#1a2e1a' }}>0</span>
            <span className="text-xs" style={{ color: '#7a9a7a' }}>/{max}</span>
          </div>
        </div>
        <p className="mt-2 text-sm font-medium" style={{ color: '#4a6a4a' }}>{pct}% Overall</p>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {(data?.subjects ?? []).slice(0, 2).map((s, i) => (
          <div key={i} className="card-green rounded-xl p-2 text-center">
            <p className="text-xs font-medium truncate" style={{ color: '#4a6a4a' }}>{s.subject}</p>
            <p className="text-sm font-bold" style={{ color: '#1a2e1a' }}>{s.obtained}/{s.total}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
