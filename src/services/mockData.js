// Mock data for guest mode / API fallback

export const mockUser = {
  name: 'Guest User',
  email: 'guest@srm.edu.in',
  regNo: 'RA2211003010001',
};

export const mockMarks = [
  {
    id: 1,
    subject: 'Cloud Computing',
    subjectCode: 'CS4001',
    type: 'Theory',
    total: 60,
    obtained: 40,
    percentage: 80,
    internals: [
      { test: 'FT-1', max: 30, obtained: 20 },
      { test: 'FT-2', max: 30, obtained: 20 },
      { test: 'FT-3', max: 30, obtained: 20 },
      { test: 'FT-4', max: 30, obtained: 9 },
      { test: 'FT-5', max: 30, obtained: 20 },
      { test: 'FT-6', max: 30, obtained: 20 },
    ],
  },
  {
    id: 2,
    subject: 'Data Structures',
    subjectCode: 'CS2001',
    type: 'Theory',
    total: 100,
    obtained: 72,
    percentage: 72,
    internals: [
      { test: 'FT-1', max: 30, obtained: 25 },
      { test: 'FT-2', max: 30, obtained: 22 },
      { test: 'FT-3', max: 30, obtained: 25 },
      { test: 'FT-4', max: 30, obtained: 18 },
      { test: 'FT-5', max: 30, obtained: 24 },
      { test: 'FT-6', max: 30, obtained: 20 },
    ],
  },
  {
    id: 3,
    subject: 'Operating Systems',
    subjectCode: 'CS3001',
    type: 'Theory',
    total: 100,
    obtained: 55,
    percentage: 55,
    internals: [
      { test: 'FT-1', max: 30, obtained: 18 },
      { test: 'FT-2', max: 30, obtained: 20 },
      { test: 'FT-3', max: 30, obtained: 17 },
      { test: 'FT-4', max: 30, obtained: 16 },
      { test: 'FT-5', max: 30, obtained: 20 },
      { test: 'FT-6', max: 30, obtained: 19 },
    ],
  },
];

export const mockAttendance = [
  {
    id: 1,
    subject: 'Cloud Computing',
    subjectCode: 'LH1111',
    type: 'Theory',
    percentage: 86,
    present: 15,
    absent: 2,
    total: 17,
    margin: 5,
    required: 75,
  },
  {
    id: 2,
    subject: 'Data Structures',
    subjectCode: 'LH2222',
    type: 'Theory',
    percentage: 66,
    present: 15,
    absent: 6,
    total: 21,
    margin: -3,
    required: 75,
  },
  {
    id: 3,
    subject: 'Operating Systems',
    subjectCode: 'LH3333',
    type: 'Theory',
    percentage: 78,
    present: 18,
    absent: 4,
    total: 22,
    margin: 2,
    required: 75,
  },
  {
    id: 4,
    subject: 'Computer Networks',
    subjectCode: 'LH4444',
    type: 'Theory',
    percentage: 91,
    present: 20,
    absent: 2,
    total: 22,
    margin: 8,
    required: 75,
  },
];

export const mockHolidays = [
  { id: 1, date: '2025-09-04', name: 'Holiday', type: 'holiday' },
  { id: 2, date: '2025-09-13', name: 'Holiday', type: 'holiday' },
  { id: 3, date: '2025-09-26', name: 'Holiday', type: 'holiday' },
];

export const mockSummary = {
  totalMarks: 40,
  maxMarks: 80,
  cgpa: 8.4,
  credits: 20,
  courses: 10,
  semester: '5th',
};

export const mockTimetable = [
  { id: 1, subject: 'Cloud Computing', code: 'LH1111', type: 'Theory', startTime: '8:00', endTime: '8:50', status: 'need-attend', needAttend: 4 },
  { id: 2, subject: 'Cloud Computing', code: 'LH1111', type: 'Theory', startTime: '8:00', endTime: '8:50', status: 'margin', marginLeft: 1 },
  { id: 3, subject: 'Cloud Computing', code: 'LH1111', type: 'Theory', startTime: '8:00', endTime: '8:50', status: 'need-attend', needAttend: 4 },
];
