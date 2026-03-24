import { useEffect, useRef } from 'react';
import ReactGridLayout from 'react-grid-layout';
const { Responsive, WidthProvider } = ReactGridLayout;
import { gsap } from 'gsap';
import { GripVertical, Pencil, EyeOff } from 'lucide-react';
import { useWidgetStore } from '@/store/useWidgetStore';
import { MarksWidget } from './widgets/MarksWidget';
import { AttendanceWidget } from './widgets/AttendanceWidget';
import { CGPAWidget } from './widgets/CGPAWidget';
import { CreditsWidget } from './widgets/CreditsWidget';
import { HolidayWidget } from './widgets/HolidayWidget';
import { QuickLinksWidget } from './widgets/QuickLinksWidget';
import { StudyMaterialWidget } from './widgets/StudyMaterialWidget';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

const WIDGET_MAP = {
  marks: { component: MarksWidget, dataKey: 'marks' },
  attendance: { component: AttendanceWidget, dataKey: 'attendance' },
  cgpa: { component: CGPAWidget, dataKey: 'cgpa' },
  credits: { component: CreditsWidget, dataKey: 'credits' },
  holiday: { component: HolidayWidget, dataKey: 'holidays' },
  quicklinks: { component: QuickLinksWidget, dataKey: null },
  study: { component: StudyMaterialWidget, dataKey: null },
};

function WidgetShell({ id, title, children, onHide }) {
  const ref = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(ref.current, {
      y: -3,
      boxShadow: '0 12px 32px rgba(74,124,74,0.18)',
      duration: 0.25,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(ref.current, {
      y: 0,
      boxShadow: '0 2px 12px rgba(74,124,74,0.10)',
      duration: 0.25,
      ease: 'power2.out',
    });
  };

  return (
    <div
      ref={ref}
      className="card h-full overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Drag handle */}
      <div
        className="drag-handle flex items-center justify-between px-3 pt-2 pb-1 cursor-grab active:cursor-grabbing"
        style={{ borderBottom: '1px solid #e8f5e3' }}
      >
        <div className="flex items-center gap-1">
          <GripVertical size={14} color="#b8d4a8" />
          <span className="text-xs font-semibold" style={{ color: '#7a9a7a' }}>{title}</span>
        </div>
        <div className="flex gap-1">
          <button onClick={onHide} className="p-1 rounded hover:bg-red-50 transition-colors">
            <EyeOff size={12} color="#aaa" />
          </button>
        </div>
      </div>
      <div className="h-[calc(100%-36px)] overflow-hidden">
        {children}
      </div>
    </div>
  );
}

export function WidgetGrid({ dashData }) {
  const { layout, widgets, setLayout, toggleWidget } = useWidgetStore();
  const gridRef = useRef(null);

  useEffect(() => {
    const items = gridRef.current?.querySelectorAll('.react-grid-item');
    if (!items) return;
    gsap.fromTo(items,
      { opacity: 0, y: 24, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, stagger: 0.06, duration: 0.5, ease: 'power2.out' }
    );
  }, []);

  const visibleLayout = layout.filter((item) => widgets[item.i]?.visible);

  const getWidgetData = (key) => {
    if (!key || !dashData) return undefined;
    return dashData[key];
  };

  return (
    <div ref={gridRef}>
      <ResponsiveGridLayout
        className="layout"
        layouts={{ lg: visibleLayout, md: visibleLayout, sm: visibleLayout }}
        cols={{ lg: 4, md: 4, sm: 2, xs: 2, xxs: 1 }}
        rowHeight={110}
        draggableHandle=".drag-handle"
        onLayoutChange={(newLayout) => setLayout(newLayout)}
        margin={[12, 12]}
        containerPadding={[0, 0]}
      >
        {visibleLayout.map((item) => {
          const widgetConfig = WIDGET_MAP[item.i];
          if (!widgetConfig) return null;
          const { component: Component, dataKey } = widgetConfig;
          const data = getWidgetData(dataKey);
          const widgetMeta = widgets[item.i];

          return (
            <div key={item.i}>
              <WidgetShell
                id={item.i}
                title={widgetMeta?.title || item.i}
                onHide={() => toggleWidget(item.i)}
              >
                <Component data={data} {...(data && typeof data === 'object' && !Array.isArray(data) ? data : {})} />
              </WidgetShell>
            </div>
          );
        })}
      </ResponsiveGridLayout>
    </div>
  );
}
