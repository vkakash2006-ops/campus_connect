export const ROLES = {
  ADMIN: 'admin',
  STUDENT: 'student',
  FACULTY: 'faculty',
};

export const ROLE_LABELS = {
  admin: 'Administrator',
  student: 'Student',
  faculty: 'Faculty',
};

export const ROLE_HOME_ROUTES = {
  admin: '/admin/dashboard',
  student: '/student/dashboard',
  faculty: '/faculty/dashboard',
};

export const COMPLAINT_STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected'];

export const COMPLAINT_CATEGORIES = [
  'Academic',
  'Infrastructure',
  'Hostel & Mess',
  'Library',
  'Transport',
  'IT & Network',
  'Examination',
  'Other',
];

export const EVENT_CATEGORIES = [
  'Technical',
  'Cultural',
  'Sports',
  'Workshop',
  'Seminar',
  'Placement',
];

export const NOTICE_CATEGORIES = [
  'Academic',
  'Examination',
  'Event',
  'Holiday',
  'Urgent',
  'General',
];

export const DEPARTMENTS = [
  { id: 'CSE', name: 'Computer Science & Engineering', code: 'CSE', hod: 'Dr. Arvind Menon', students: 420, faculty: 24, courses: 18 },
  { id: 'ECE', name: 'Electronics & Communication', code: 'ECE', hod: 'Dr. Priya Nair', students: 340, faculty: 20, courses: 16 },
  { id: 'MECH', name: 'Mechanical Engineering', code: 'MECH', hod: 'Dr. Rajesh Kulkarni', students: 290, faculty: 18, courses: 15 },
  { id: 'CIVIL', name: 'Civil Engineering', code: 'CIVIL', hod: 'Dr. Sunita Deshmukh', students: 230, faculty: 15, courses: 14 },
  { id: 'IT', name: 'Information Technology', code: 'IT', hod: 'Dr. Vikram Sethi', students: 310, faculty: 19, courses: 16 },
  { id: 'MBA', name: 'Business Administration', code: 'MBA', hod: 'Dr. Meera Iyer', students: 250, faculty: 14, courses: 12 },
];

export const ADMIN_NAV_ITEMS = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: 'LayoutDashboard', section: 'main' },
  { label: 'Students', path: '/admin/students', icon: 'GraduationCap', section: 'main' },
  { label: 'Faculty', path: '/admin/faculty', icon: 'Users', section: 'main' },
  { label: 'Departments', path: '/admin/departments', icon: 'Building2', section: 'main' },
  { label: 'Classes', path: '/admin/classes', icon: 'BookOpen', section: 'main' },
  { label: 'Attendance', path: '/attendance', icon: 'ClipboardCheck', section: 'academic' },
  { label: 'Events', path: '/events', icon: 'CalendarDays', section: 'academic' },
  { label: 'Timetable', path: '/admin/timetable', icon: 'Clock', section: 'academic' },
  { label: 'Library', path: '/admin/library', icon: 'Library', section: 'academic' },
  { label: 'Complaints', path: '/complaints', icon: 'MessageSquareWarning', section: 'operations' },
  { label: 'Messages', path: '/admin/messages', icon: 'Mail', section: 'operations' },
  { label: 'Reports', path: '/admin/reports', icon: 'BarChart3', section: 'operations' },
  { label: 'Account', path: '/admin/account', icon: 'UserCircle', section: 'system' },
  { label: 'Settings', path: '/admin/settings', icon: 'Settings', section: 'system' },
  { label: 'Help', path: '/admin/help', icon: 'HelpCircle', section: 'system' },
];

export const STUDENT_NAV_ITEMS = [
  { label: 'Dashboard', path: '/student/dashboard', icon: 'LayoutDashboard', section: 'main' },
  { label: 'Attendance', path: '/student/attendance', icon: 'ClipboardCheck', section: 'main' },
  { label: 'Timetable', path: '/student/timetable', icon: 'Clock', section: 'main' },
  { label: 'Events', path: '/events', icon: 'CalendarDays', section: 'academic' },
  { label: 'Library', path: '/student/library', icon: 'Library', section: 'academic' },
  { label: 'Complaints', path: '/complaints', icon: 'MessageSquareWarning', section: 'operations' },
  { label: 'Messages', path: '/student/messages', icon: 'Mail', section: 'operations' },
  { label: 'Account', path: '/student/account', icon: 'UserCircle', section: 'system' },
];

export const FACULTY_NAV_ITEMS = [
  { label: 'Dashboard', path: '/faculty/dashboard', icon: 'LayoutDashboard', section: 'main' },
  { label: 'Classes & Students', path: '/faculty/classes', icon: 'BookOpen', section: 'main' },
  { label: 'Mark Attendance', path: '/attendance', icon: 'ClipboardCheck', section: 'main' },
  { label: 'Timetable', path: '/faculty/timetable', icon: 'Clock', section: 'academic' },
  { label: 'Events', path: '/events', icon: 'CalendarDays', section: 'academic' },
  { label: 'Complaints', path: '/complaints', icon: 'MessageSquareWarning', section: 'operations' },
  { label: 'Messages', path: '/faculty/messages', icon: 'Mail', section: 'operations' },
  { label: 'Account', path: '/faculty/account', icon: 'UserCircle', section: 'system' },
];
