import { CalendarDays } from 'lucide-react';

export function HolidayWidget({ holidays = [] }) {
  const upcoming = holidays.slice(0, 3);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', weekday: 'short' });
  };

  return (
    <div className="h-full p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-4 h-4 rounded-sm bg-green-500" />
        <h3 className="font-bold text-base" style={{ color: '#1a2e1a' }}>Holidays</h3>
        <CalendarDays size={16} color="#7a9a7a" className="ml-auto" />
      </div>
      {upcoming.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm" style={{ color: '#7a9a7a' }}>No upcoming holidays</p>
        </div>
      ) : (
        <div className="flex-1 space-y-2">
          {upcoming.map((h, i) => (
            <div key={i} className="flex items-center gap-3 card-green rounded-xl p-2.5">
              <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate" style={{ color: '#1a2e1a' }}>{h.name}</p>
                <p className="text-xs" style={{ color: '#7a9a7a' }}>{formatDate(h.date)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
