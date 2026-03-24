import { create } from 'zustand';

const DEFAULT_LAYOUT = [
  { i: 'marks',      x: 0, y: 0, w: 2, h: 2, minW: 2, minH: 2 },
  { i: 'attendance', x: 2, y: 0, w: 2, h: 2, minW: 2, minH: 2 },
  { i: 'cgpa',       x: 0, y: 2, w: 1, h: 2, minW: 1, minH: 2 },
  { i: 'credits',    x: 1, y: 2, w: 1, h: 2, minW: 1, minH: 2 },
  { i: 'holiday',    x: 2, y: 2, w: 2, h: 2, minW: 2, minH: 2 },
  { i: 'quicklinks', x: 0, y: 4, w: 2, h: 2, minW: 2, minH: 2 },
  { i: 'study',      x: 2, y: 4, w: 2, h: 2, minW: 2, minH: 2 },
];

export const useWidgetStore = create((set, get) => ({
  layout: DEFAULT_LAYOUT,
  widgets: {
    marks:      { visible: true, title: 'Marks Summary' },
    attendance: { visible: true, title: 'Attendance' },
    cgpa:       { visible: true, title: 'CGPA' },
    credits:    { visible: true, title: 'Credits & Courses' },
    holiday:    { visible: true, title: 'Holidays' },
    quicklinks: { visible: true, title: 'Quick Links' },
    study:      { visible: true, title: 'Study Material' },
  },

  setLayout: (layout) => set({ layout }),

  toggleWidget: (id) => set((state) => ({
    widgets: {
      ...state.widgets,
      [id]: { ...state.widgets[id], visible: !state.widgets[id].visible },
    },
  })),

  updateWidgetTitle: (id, title) => set((state) => ({
    widgets: {
      ...state.widgets,
      [id]: { ...state.widgets[id], title },
    },
  })),

  resetLayout: () => set({ layout: DEFAULT_LAYOUT }),
}));
