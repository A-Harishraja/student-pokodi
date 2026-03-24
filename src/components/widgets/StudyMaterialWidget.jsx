import { BookMarked, ExternalLink } from 'lucide-react';

const MATERIALS = [
  { name: 'Cloud Computing Notes', type: 'PDF', url: '#' },
  { name: 'Data Structures Slides', type: 'PPT', url: '#' },
  { name: 'OS Lab Manual', type: 'PDF', url: '#' },
];

const typeColors = {
  PDF: '#f44336',
  PPT: '#ff9800',
  DOC: '#2196f3',
};

export function StudyMaterialWidget() {
  return (
    <div className="h-full p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <BookMarked size={16} color="#4caf50" />
        <h3 className="font-bold text-base" style={{ color: '#1a2e1a' }}>Study Material</h3>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto">
        {MATERIALS.map((m, i) => (
          <a
            key={i}
            href={m.url}
            className="flex items-center gap-3 card-green rounded-xl p-2.5 transition-all hover:shadow-md group"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ background: typeColors[m.type] || '#888' }}
            >
              {m.type}
            </div>
            <p className="text-xs font-medium flex-1 truncate" style={{ color: '#1a2e1a' }}>{m.name}</p>
            <ExternalLink size={12} color="#7a9a7a" className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        ))}
      </div>
    </div>
  );
}
