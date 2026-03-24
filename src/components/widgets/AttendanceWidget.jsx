import { Users } from 'lucide-react';

export function AttendanceWidget({ data }) {
  const subjects = data ?? [];

  const getColor = (pct) => {
    if (pct >= 80) return '#4caf50';
    if (pct >= 75) return '#ff9800';
    return '#f44336';
  };

  return (
    <div className="h-full p-4 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-base" style={{ color: '#1a2e1a' }}>Attendance</h3>
        <Users size={18} color="#4caf50" />
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto">
        {subjects.slice(0, 3).map((s, i) => (
          <div key={i} className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium truncate max-w-[65%]" style={{ color: '#4a6a4a' }}>{s.subject}</span>
              <span className="text-xs font-bold" style={{ color: getColor(s.percentage) }}>{s.percentage}%</span>
            </div>
            <div className="h-1.5 rounded-full" style={{ background: '#e8f5e3' }}>
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${s.percentage}%`, background: getColor(s.percentage) }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
