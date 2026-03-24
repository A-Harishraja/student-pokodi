import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { BarChart2, ChevronDown, ChevronUp } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { fetchMarks } from '@/services/api';
import { mockMarks } from '@/services/mockData';
import { BottomNav } from '@/components/BottomNav';
import { PageTransition } from '@/components/PageTransition';
import { CardSkeleton } from '@/components/Skeleton';

function MarksCard({ subject, index }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const contentRef = useRef(null);
  const pct = subject.percentage;

  useEffect(() => {
    gsap.fromTo(ref.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4, delay: index * 0.07, ease: 'power2.out' }
    );
  }, [index]);

  useEffect(() => {
    if (!contentRef.current) return;
    if (expanded) {
      gsap.fromTo(contentRef.current,
        { height: 0, opacity: 0 },
        { height: 'auto', opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
    } else {
      gsap.to(contentRef.current, { height: 0, opacity: 0, duration: 0.25, ease: 'power2.in' });
    }
  }, [expanded]);

  const getColor = (p) => p >= 75 ? '#4caf50' : p >= 60 ? '#ff9800' : '#f44336';

  return (
    <div ref={ref} className="card overflow-hidden" style={{ opacity: 0 }}>
      {/* Header */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-bold text-base" style={{ color: '#1a2e1a' }}>{subject.subject}</h3>
            <p className="text-xs" style={{ color: '#7a9a7a' }}>{subject.type} · {subject.subjectCode}</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-black" style={{ color: '#1a2e1a' }}>
              {subject.obtained}/<span style={{ color: '#7a9a7a', fontSize: '1rem' }}>{subject.total}</span>
            </p>
            <p className="text-xs font-semibold" style={{ color: getColor(pct) }}>{pct}%</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 rounded-full" style={{ background: '#e8f5e3' }}>
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, background: getColor(pct) }}
          />
        </div>
      </div>

      {/* Expand button */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-center gap-1 py-2 text-xs font-semibold transition-colors"
        style={{ color: '#4caf50', background: '#f0f7eb', borderTop: '1px solid #e0eed8' }}
      >
        {expanded ? 'Hide' : 'Show'} Internals
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {/* Internal breakdown */}
      <div ref={contentRef} style={{ height: 0, overflow: 'hidden' }}>
        <div className="p-4 pt-3">
          <div className="grid grid-cols-3 gap-2">
            {subject.internals?.map((test, i) => (
              <div key={i} className="card-green rounded-xl p-2 text-center">
                <p className="text-xs font-semibold" style={{ color: '#7a9a7a' }}>{test.test}</p>
                <p className="text-sm font-bold" style={{ color: '#1a2e1a' }}>
                  {test.obtained}/<span style={{ color: '#7a9a7a' }}>{test.max}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MarksPage() {
  const { isGuest, token } = useAuthStore();
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const headerRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      if (isGuest) {
        await new Promise((r) => setTimeout(r, 500));
        setMarks(mockMarks);
      } else {
        try {
          const res = await fetchMarks();
          setMarks(res.data?.subjects || res.data || mockMarks);
        } catch {
          setMarks(mockMarks);
        }
      }
      setLoading(false);
    };
    load();
  }, [isGuest, token]);

  const totalObtained = marks.reduce((s, m) => s + (m.obtained || 0), 0);
  const totalMax = marks.reduce((s, m) => s + (m.total || 0), 0);

  return (
    <PageTransition className="min-h-screen pb-24" style={{ background: '#CFE3C1' }}>
      {/* Header */}
      <div
        className="sticky top-0 z-40 px-4 py-3"
        style={{
          background: 'rgba(207,227,193,0.88)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(208,232,192,0.6)',
        }}
      >
        <div className="flex items-center gap-3">
          <BarChart2 size={20} color="#4caf50" />
          <h1 className="text-lg font-black" style={{ color: '#1a2e1a' }}>Marks</h1>
        </div>
      </div>

      <div className="px-3 pt-4 space-y-3">
        {/* Total Banner */}
        {!loading && (
          <div
            ref={headerRef}
            className="card flex items-center justify-between px-5 py-4"
          >
            <span className="text-base font-bold" style={{ color: '#1a2e1a' }}>Total</span>
            <span className="text-2xl font-black gradient-text">{totalObtained}/{totalMax}</span>
          </div>
        )}

        {loading
          ? Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)
          : marks.map((m, i) => <MarksCard key={m.id || i} subject={m} index={i} />)
        }
      </div>

      <BottomNav />
    </PageTransition>
  );
}
