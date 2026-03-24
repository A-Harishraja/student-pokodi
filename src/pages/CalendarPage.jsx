import { useEffect, useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Square } from 'lucide-react';
import { BottomNav } from '@/components/BottomNav';
import { PageTransition } from '@/components/PageTransition';

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date('2025-09-01'));
  
  // Hardcoded for demo to match reference image (Sept 2025)
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  const holidays = [4, 9, 13, 26];
  
  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };
  
  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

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
        <div className="flex items-center gap-3">
          <CalendarIcon size={20} color="#4caf50" />
          <h1 className="text-lg font-black" style={{ color: '#1a2e1a' }}>Calender</h1>
        </div>
      </div>

      <div className="px-3 pt-4 space-y-4">
        {/* Calendar Card */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-4 px-2">
            <button onClick={handlePrevMonth} className="p-1"><ChevronLeft size={16} /></button>
            <div className="text-sm font-bold flex gap-2">
               <span>{monthNames[currentDate.getMonth()]}</span>
               <ChevronLeft size={14} className="rotate-[-90deg]" />
               <span>{currentDate.getFullYear()}</span>
               <ChevronLeft size={14} className="rotate-[-90deg]" />
            </div>
            <button onClick={handleNextMonth} className="p-1"><ChevronRight size={16} /></button>
          </div>
          
          <div className="grid grid-cols-7 gap-y-3 gap-x-1 text-center mb-2">
             {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                <div key={d} className="text-xs font-semibold" style={{ color: '#7a9a7a' }}>{d}</div>
             ))}
             
             {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} />
             ))}
             
             {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const isHoliday = holidays.includes(day);
                return (
                  <div key={day} className="flex justify-center items-center">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-colors cursor-pointer"
                      style={{ 
                        background: isHoliday ? '#4caf50' : 'transparent',
                        color: isHoliday ? '#fff' : '#1a2e1a'
                      }}
                    >
                      {day}
                    </div>
                  </div>
                )
             })}
          </div>
        </div>

        {/* Legend */}
        <div className="card p-4 flex items-center gap-3">
           <Square size={20} fill="#4caf50" color="#4caf50" />
           <span className="font-bold text-base" style={{ color: '#1a2e1a' }}>Holiday</span>
        </div>
      </div>

      <BottomNav />
    </PageTransition>
  );
}
