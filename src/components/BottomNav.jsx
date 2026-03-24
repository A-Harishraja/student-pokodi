import { useNavigate, useLocation } from 'react-router-dom';
import { BarChart2, Home, Clock } from 'lucide-react';
import { gsap } from 'gsap';
import { useRef } from 'react';

const NAV_ITEMS = [
  { icon: BarChart2, label: 'Marks', path: '/marks' },
  { icon: Home, label: 'Home', path: '/dashboard' },
  { icon: Clock, label: 'Attendance', path: '/attendance' },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const btnRefs = useRef([]);

  const handleNav = (path, idx) => {
    const btn = btnRefs.current[idx];
    if (btn) {
      gsap.timeline()
        .to(btn, { scale: 0.85, duration: 0.1, ease: 'power2.in' })
        .to(btn, { scale: 1, duration: 0.2, ease: 'back.out(1.7)' });
    }
    navigate(path);
  };

  return (
    <nav
      style={{
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(14px)',
        borderTop: '1px solid #e0eed8',
        boxShadow: '0 -2px 16px rgba(74,124,74,0.10)',
      }}
      className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center px-4 py-3"
    >
      {NAV_ITEMS.map(({ icon: Icon, label, path }, idx) => {
        const active = location.pathname === path;
        return (
          <button
            key={path}
            ref={(el) => (btnRefs.current[idx] = el)}
            onClick={() => handleNav(path, idx)}
            className="flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition-colors btn-press"
            style={{
              color: active ? '#4caf50' : '#7a9a7a',
              background: active ? 'rgba(76,175,80,0.1)' : 'transparent',
            }}
          >
            <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
            <span style={{ fontSize: '0.62rem', fontWeight: active ? 700 : 500 }}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
