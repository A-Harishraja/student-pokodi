import { BookOpen } from 'lucide-react';

export function CreditsWidget({ credits = 20, courses = 10, semester = '5th' }) {
  return (
    <div className="h-full p-4 flex flex-col items-center justify-center text-center">
      <BookOpen size={22} color="#2196f3" className="mb-2" />
      <p className="text-xs font-semibold mb-1" style={{ color: '#7a9a7a' }}>Semester {semester}</p>
      <div className="flex gap-3 mt-1">
        <div className="card-green rounded-xl p-2 flex-1">
          <p className="text-2xl font-black" style={{ color: '#2196f3' }}>{credits}</p>
          <p className="text-xs" style={{ color: '#7a9a7a' }}>Credits</p>
        </div>
        <div className="card-green rounded-xl p-2 flex-1">
          <p className="text-2xl font-black" style={{ color: '#4caf50' }}>{courses}</p>
          <p className="text-xs" style={{ color: '#7a9a7a' }}>Courses</p>
        </div>
      </div>
    </div>
  );
}
