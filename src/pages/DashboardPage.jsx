import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Settings, RotateCcw, GraduationCap } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { useWidgetStore } from '@/store/useWidgetStore';
import { fetchMarks, fetchAttendance, fetchHolidays } from '@/services/api';
import { mockMarks, mockAttendance, mockHolidays, mockSummary } from '@/services/mockData';
import { WidgetGrid } from '@/components/WidgetGrid';
import { BottomNav } from '@/components/BottomNav';
import { PageTransition } from '@/components/PageTransition';
import { Button } from '@/components/Button';
import { CardSkeleton } from '@/components/Skeleton';

export default function DashboardPage() {
  const { user, isGuest, logout, token } = useAuthStore();
  const { widgets, toggleWidget, resetLayout } = useWidgetStore();
  const navigate = useNavigate();
  const [dashData, setDashData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      if (isGuest) {
        await new Promise((r) => setTimeout(r, 600));
        setDashData({
          marks: { subjects: mockMarks, totalObtained: 40, totalMax: 80 },
          attendance: mockAttendance,
          holidays: mockHolidays,
          ...mockSummary,
        });
      } else {
        try {
          const [marksRes, attRes, holRes] = await Promise.all([
            fetchMarks(),
            fetchAttendance(),
            fetchHolidays(),
          ]);
          setDashData({
            marks: marksRes.data,
            attendance: attRes.data,
            holidays: holRes.data,
          });
        } catch {
          setDashData({
            marks: { subjects: mockMarks, totalObtained: 40, totalMax: 80 },
            attendance: mockAttendance,
            holidays: mockHolidays,
            ...mockSummary,
          });
        }
      }
      setLoading(false);
    };
    loadData();
  }, [isGuest, token]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const hiddenWidgets = Object.entries(widgets).filter(([, w]) => !w.visible);

  return (
    <PageTransition className="min-h-screen pb-24" style={{ background: '#CFE3C1' }}>
      {/* Header */}
      <div
        className="sticky top-0 z-40 px-4 py-3 flex items-center justify-between"
        style={{
          background: 'rgba(207,227,193,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(208,232,192,0.6)',
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #4caf50, #2e7d32)' }}
          >
            <GraduationCap size={18} color="white" />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight" style={{ color: '#1a2e1a' }}>
              {user?.name || 'Student'}
            </p>
            <p className="text-xs" style={{ color: '#7a9a7a' }}>
              {isGuest ? '🙈 Guest Mode' : user?.regNo || ''}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => setShowSettings((v) => !v)}>
            <Settings size={16} />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut size={16} />
          </Button>
        </div>
      </div>

      <div className="px-3 pt-4">
        {/* Settings panel */}
        {showSettings && (
          <div className="card p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm" style={{ color: '#1a2e1a' }}>Widget Settings</h3>
              <Button variant="ghost" size="sm" onClick={resetLayout}>
                <RotateCcw size={14} /> Reset
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(widgets).map(([id, w]) => (
                <button
                  key={id}
                  onClick={() => toggleWidget(id)}
                  className="flex items-center gap-2 p-2 rounded-xl text-xs font-semibold transition-all"
                  style={{
                    background: w.visible ? '#e8f5e3' : '#f5f5f5',
                    border: `1.5px solid ${w.visible ? '#4caf50' : '#ddd'}`,
                    color: w.visible ? '#2e7d32' : '#999',
                  }}
                >
                  <span className={`w-2 h-2 rounded-full ${w.visible ? 'bg-green-500' : 'bg-gray-300'}`} />
                  {w.title}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Restore hidden widgets */}
        {hiddenWidgets.length > 0 && !showSettings && (
          <div className="flex gap-2 mb-3 overflow-x-auto pb-1">
            {hiddenWidgets.map(([id, w]) => (
              <button
                key={id}
                onClick={() => toggleWidget(id)}
                className="text-xs px-3 py-1.5 rounded-full whitespace-nowrap font-semibold"
                style={{ background: '#e8f5e3', color: '#4caf50', border: '1px solid #c8e8b8' }}
              >
                + {w.title}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : (
          <WidgetGrid dashData={dashData} />
        )}
      </div>

      <BottomNav />
    </PageTransition>
  );
}
