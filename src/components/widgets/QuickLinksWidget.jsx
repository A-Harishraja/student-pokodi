import { useNavigate } from 'react-router-dom';
import { Link2, Calendar, BarChart2, Users } from 'lucide-react';
import { gsap } from 'gsap';
import { useRef } from 'react';

const LINKS = [
  { label: 'Calender', icon: Calendar, path: '/calendar', color: '#4caf50' },
  { label: 'Marks', icon: BarChart2, path: '/marks', color: '#2196f3' },
  { label: 'Attend.', icon: Users, path: '/attendance', color: '#ff9800' },
  { label: 'Links', icon: Link2, path: '#', color: '#9c27b0' },
];

export function QuickLinksWidget() {
  const navigate = useNavigate();
  const btnRefs = useRef([]);

  const handleClick = (path, idx) => {
    const btn = btnRefs.current[idx];
    if (btn) {
      gsap.timeline()
        .to(btn, { scale: 0.88, duration: 0.1, ease: 'power2.in' })
        .to(btn, { scale: 1, duration: 0.22, ease: 'back.out(2)' });
    }
    if (path !== '#') navigate(path);
  };

  return (
    <div className="h-full p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <Link2 size={16} color="#4caf50" />
        <h3 className="font-bold text-base" style={{ color: '#1a2e1a' }}>Quick Links</h3>
      </div>
      <div className="grid grid-cols-2 gap-2 flex-1">
        {LINKS.map(({ label, icon: Icon, path, color }, i) => (
          <button
            key={label}
            ref={(el) => (btnRefs.current[i] = el)}
            onClick={() => handleClick(path, i)}
            className="card-green rounded-xl flex flex-col items-center justify-center gap-1.5 p-3 transition-all hover:shadow-md"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: `${color}22` }}
            >
              <Icon size={16} color={color} />
            </div>
            <span className="text-xs font-semibold" style={{ color: '#1a2e1a' }}>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
