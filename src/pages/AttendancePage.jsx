import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { Users, AlertTriangle, CheckCircle } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { fetchAttendance } from '@/services/api';
import { mockAttendance } from '@/services/mockData';
import { BottomNav } from '@/components/BottomNav';
import { PageTransition } from '@/components/PageTransition';
import { CardSkeleton } from '@/components/Skeleton';

function AttendanceCard({ subject, index }) {
  const ref = useRef(null);
  const pct = subject.percentage;
  const isSafe = pct >= 75;
  const isLow = pct < 75;
  const color = pct >= 80 ? '#4caf50' : pct >= 75 ? '#ff9800' : '#f44336';

  useEffect(() => {
    gsap.fromTo(ref.current,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.4, delay: index * 0.08, ease: 'power2.out' }
    );
  }, [index]);

  return (
    <div
      ref={ref}
      className="card overflow-hidden"
      style={{ borderLeft: `4px solid ${color}`, opacity: 0 }}
    >
      <div className="p-4">
        {/* Title row */}
        <div className="flex items-start justify-between mb-1">
          <div>
            <h3 className="font-bold text-base" style={{ color: '#1a2e1a' }}>{subject.subject}</h3>
            <p className="text-xs" style={{ color: '#7a9a7a' }}>{subject.type}</p>
          </div>
          <div className="flex items-center gap-1.5">
            {isSafe
              ? <CheckCircle size={16} color="#4caf50" />
              : <AlertTriangle size={16} color="#f44336" />
            }
            <span className="text-2xl font-black" style={{ color }}>{pct}%</span>
          </div>
        </div>

        {/* Progress */}
        <div className="h-2 rounded-full my-3" style={{ background: '#e8f5e3' }}>
          <div
            className="h-full rounded-full"
            style={{ width: `${pct}%`, background: color, transition: 'width 0.8s ease' }}
          />
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-2 mb-2">
          {[
            { label: 'Present', value: subject.present, color: '#4caf50' },
            { label: 'Absent', value: subject.absent, color: '#f44336' },
            { label: 'Total', value: subject.total, color: '#2196f3' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="card-green rounded-xl p-2 text-center"
            >
              <p className="text-lg font-black" style={{ color: stat.color }}>{stat.value}</p>
              <p className="text-xs" style={{ color: '#7a9a7a' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Margin */}
        <div
          className="rounded-xl px-3 py-2 text-center"
          style={{
            background: isLow ? '#fff5f5' : '#f0f7eb',
            border: `1px solid ${isLow ? '#ffd5d5' : '#d0e8c0'}`,
          }}
        >
          <p className="text-xs font-semibold" style={{ color }}>
            {subject.margin > 0
              ? `✅ Margin: ${subject.margin} class${subject.margin > 1 ? 'es' : ''} safe`
              : subject.margin === 0
              ? '⚠️ On the edge — don\'t miss any!'
              : `❌ Need to attend ${Math.abs(subject.margin)} more class${Math.abs(subject.margin) > 1 ? 'es' : ''}`
            }
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AttendancePage() {
  const { isGuest, token } = useAuthStore();
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      if (isGuest) {
        await new Promise((r) => setTimeout(r, 500));
        setAttendance(mockAttendance);
      } else {
        try {
          const res = await fetchAttendance();
          setAttendance(res.data?.subjects || res.data || mockAttendance);
        } catch {
          setAttendance(mockAttendance);
        }
      }
      setLoading(false);
    };
    load();
  }, [isGuest, token]);

  const safeCount = attendance.filter((a) => a.percentage >= 75).length;

  return (
    <PageTransition className="min-h-screen pb-24" style={{ background: '#CFE3C1' }}>
      <div
        className="sticky top-0 z-40 px-4 py-3"
        style={{
          background: 'rgba(207,227,193,0.88)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(208,232,192,0.6)',
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users size={20} color="#4caf50" />
            <h1 className="text-lg font-black" style={{ color: '#1a2e1a' }}>Attendance</h1>
          </div>
          {!loading && (
            <span
              className="text-xs font-bold px-3 py-1 rounded-full"
              style={{ background: '#e8f5e3', color: '#4caf50' }}
            >
              {safeCount}/{attendance.length} Safe
            </span>
          )}
        </div>
      </div>

      <div className="px-3 pt-4 space-y-3">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)
          : attendance.map((a, i) => <AttendanceCard key={a.id || i} subject={a} index={i} />)
        }
      </div>

      <BottomNav />
    </PageTransition>
  );
}
