export const ACADEMIC_PERFORMANCE_DATA = [
  { semester: 'Sem 1', avgGpa: 7.8, passRate: 91, topScore: 9.4 },
  { semester: 'Sem 2', avgGpa: 8.0, passRate: 93, topScore: 9.5 },
  { semester: 'Sem 3', avgGpa: 8.2, passRate: 94, topScore: 9.6 },
  { semester: 'Sem 4', avgGpa: 8.1, passRate: 92, topScore: 9.5 },
  { semester: 'Sem 5', avgGpa: 8.4, passRate: 95, topScore: 9.7 },
  { semester: 'Sem 6', avgGpa: 8.6, passRate: 96, topScore: 9.8 },
];

export const DAILY_ATTENDANCE_DATA = [
  { day: 'Mon', present: 1690, absent: 150, rate: 91.8 },
  { day: 'Tue', present: 1715, absent: 125, rate: 93.2 },
  { day: 'Wed', present: 1660, absent: 180, rate: 90.2 },
  { day: 'Thu', present: 1732, absent: 108, rate: 94.1 },
  { day: 'Fri', present: 1685, absent: 155, rate: 91.6 },
  { day: 'Sat', present: 1540, absent: 300, rate: 83.7 },
];

export const YEAR_WISE_STUDENTS = [
  { year: '1st Year', count: 510, percentage: 27.7 },
  { year: '2nd Year', count: 470, percentage: 25.5 },
  { year: '3rd Year', count: 445, percentage: 24.2 },
  { year: '4th Year', count: 415, percentage: 22.6 },
];

export const INITIAL_STUDENTS = [
  { id: 'STU-101', rollNumber: 'CSE-24-042', name: 'Aarav Sharma', email: 'aarav.sharma@campusconnect.edu', department: 'CSE', semester: 'Sem 6', attendance: '92%', cgpa: '8.92', status: 'Active' },
  { id: 'STU-102', rollNumber: 'ECE-24-019', name: 'Diya Patel', email: 'diya.patel@campusconnect.edu', department: 'ECE', semester: 'Sem 6', attendance: '95%', cgpa: '9.18', status: 'Active' },
  { id: 'STU-103', rollNumber: 'IT-25-008', name: 'Rohan Kulkarni', email: 'rohan.k@campusconnect.edu', department: 'IT', semester: 'Sem 4', attendance: '86%', cgpa: '8.24', status: 'Active' },
  { id: 'STU-104', rollNumber: 'MECH-23-055', name: 'Kabir Verma', email: 'kabir.v@campusconnect.edu', department: 'MECH', semester: 'Sem 8', attendance: '79%', cgpa: '7.85', status: 'Warning' },
  { id: 'STU-105', rollNumber: 'CSE-25-031', name: 'Meera Nair', email: 'meera.n@campusconnect.edu', department: 'CSE', semester: 'Sem 4', attendance: '94%', cgpa: '9.05', status: 'Active' },
  { id: 'STU-106', rollNumber: 'CIVIL-24-014', name: 'Siddharth Joshi', email: 'sid.joshi@campusconnect.edu', department: 'CIVIL', semester: 'Sem 6', attendance: '88%', cgpa: '8.10', status: 'Active' },
  { id: 'STU-107', rollNumber: 'MBA-25-022', name: 'Ananya Gupta', email: 'ananya.g@campusconnect.edu', department: 'MBA', semester: 'Sem 2', attendance: '91%', cgpa: '8.65', status: 'Active' },
  { id: 'STU-108', rollNumber: 'ECE-25-044', name: 'Vikram Singh', email: 'vikram.s@campusconnect.edu', department: 'ECE', semester: 'Sem 4', attendance: '74%', cgpa: '7.40', status: 'Warning' },
  { id: 'STU-109', rollNumber: 'IT-24-011', name: 'Ishita Roy', email: 'ishita.roy@campusconnect.edu', department: 'IT', semester: 'Sem 6', attendance: '96%', cgpa: '9.34', status: 'Active' },
  { id: 'STU-110', rollNumber: 'CSE-26-003', name: 'Nikhil Menon', email: 'nikhil.m@campusconnect.edu', department: 'CSE', semester: 'Sem 2', attendance: '89%', cgpa: '8.45', status: 'Active' },
];

export const INITIAL_FACULTY = [
  { id: 'FAC-301', name: 'Dr. Arvind Menon', email: 'arvind.menon@campusconnect.edu', department: 'CSE', designation: 'Professor & HOD', subjects: 'Operating Systems, Cloud Computing', experience: '14 yrs', status: 'Active' },
  { id: 'FAC-302', name: 'Prof. Vikramaditya Rao', email: 'vikram.rao@campusconnect.edu', department: 'CSE', designation: 'Associate Professor', subjects: 'Distributed Systems, AI', experience: '10 yrs', status: 'Active' },
  { id: 'FAC-303', name: 'Dr. Priya Nair', email: 'priya.nair@campusconnect.edu', department: 'ECE', designation: 'Professor & HOD', subjects: 'VLSI Design, Signal Processing', experience: '12 yrs', status: 'Active' },
  { id: 'FAC-304', name: 'Dr. Rajesh Kulkarni', email: 'rajesh.k@campusconnect.edu', department: 'MECH', designation: 'Professor & HOD', subjects: 'Thermodynamics, Fluid Mechanics', experience: '15 yrs', status: 'Active' },
  { id: 'FAC-305', name: 'Prof. Neha Deshpande', email: 'neha.d@campusconnect.edu', department: 'IT', designation: 'Assistant Professor', subjects: 'Database Systems, Web Engineering', experience: '7 yrs', status: 'Active' },
  { id: 'FAC-306', name: 'Dr. Meera Iyer', email: 'meera.iyer@campusconnect.edu', department: 'MBA', designation: 'Professor & HOD', subjects: 'Financial Analytics, Strategy', experience: '13 yrs', status: 'Active' },
];

export const INITIAL_CLASSES = [
  { id: 'CLS-01', code: 'CS-301', name: 'CSE Semester 6 - Section A', department: 'CSE', subject: 'Distributed Systems', faculty: 'Prof. Vikramaditya Rao', students: 62, schedule: 'Mon, Wed, Fri • 09:30 AM' },
  { id: 'CLS-02', code: 'CS-302', name: 'CSE Semester 6 - Section A', department: 'CSE', subject: 'Cloud Computing', faculty: 'Dr. Arvind Menon', students: 62, schedule: 'Tue, Thu • 11:00 AM' },
  { id: 'CLS-03', code: 'EC-301', name: 'ECE Semester 6 - Section B', department: 'ECE', subject: 'VLSI Design', faculty: 'Dr. Priya Nair', students: 58, schedule: 'Mon, Thu • 10:15 AM' },
  { id: 'CLS-04', code: 'IT-204', name: 'IT Semester 4 - Section A', department: 'IT', subject: 'Database Management Systems', faculty: 'Prof. Neha Deshpande', students: 64, schedule: 'Tue, Fri • 02:00 PM' },
  { id: 'CLS-05', code: 'ME-402', name: 'MECH Semester 8 - Section A', department: 'MECH', subject: 'Thermodynamics II', faculty: 'Dr. Rajesh Kulkarni', students: 54, schedule: 'Wed, Fri • 01:00 PM' },
];

export const INITIAL_NOTICES = [
  {
    id: 'NOT-1',
    title: 'Mid-Semester Examination Schedule Published',
    category: 'Examination',
    date: '2026-12-26',
    author: 'Examination Cell',
    content: 'The Spring/Winter Mid-Semester examinations will commence from January 12. Hall tickets are available on the student portal.',
  },
  {
    id: 'NOT-2',
    title: 'Annual TechFest "Innovate 2027" Registration Open',
    category: 'Event',
    date: '2026-12-24',
    author: 'Student Affairs',
    content: 'Teams can register for Hackathon, Robotics, and AI Paper Presentation before January 5.',
  },
  {
    id: 'NOT-3',
    title: 'Library Extended Hours During Exam Prep',
    category: 'Academic',
    date: '2026-12-22',
    author: 'Central Library',
    content: 'Central Library reading halls will remain open until 11:00 PM on weekdays starting next Monday.',
  },
];

export const RECENT_ACTIVITIES = [
  { id: 1, type: 'student', text: '14 new student registrations approved for Semester 2', time: '18 mins ago' },
  { id: 2, type: 'attendance', text: 'Prof. Vikramaditya Rao submitted attendance for CSE-3A', time: '42 mins ago' },
  { id: 3, type: 'complaint', text: 'Complaint #CMP-204 assigned to IT & Network team', time: '1 hour ago' },
  { id: 4, type: 'event', text: 'AI & Cloud Workshop added to campus calendar', time: '3 hours ago' },
  { id: 5, type: 'faculty', text: 'Dr. Priya Nair updated VLSI Design syllabus', time: '5 hours ago' },
];

export const INITIAL_MESSAGES = [
  {
    id: 'MSG-1',
    sender: 'Dr. Arvind Menon',
    role: 'HOD – CSE',
    subject: 'Semester 6 Lab Evaluation Schedule',
    preview: 'Please share the updated lab batch allocations before Friday evening.',
    time: '10:24 AM',
    unread: true,
  },
  {
    id: 'MSG-2',
    sender: 'Aarav Sharma',
    role: 'Student (CSE-24-042)',
    subject: 'Bonafide Certificate Request',
    preview: 'Requesting approval for internship bonafide letter submitted yesterday.',
    time: 'Yesterday',
    unread: true,
  },
  {
    id: 'MSG-3',
    sender: 'Examination Cell',
    role: 'Admin Office',
    subject: 'Invigilation Duty Roster',
    preview: 'The draft invigilation schedule for January exams is ready for review.',
    time: 'Dec 24',
    unread: false,
  },
];

export const INITIAL_EVENTS = [
  {
    id: 'EVT-1',
    title: 'Innovate 2027 National Hackathon',
    category: 'Technical',
    date: '2027-01-10',
    time: '09:00 AM – 06:00 PM',
    location: 'Main Auditorium & Innovation Hub',
    description: '24-hour inter-collegiate coding and AI product building competition with industry mentors.',
    registrationInfo: 'Open until Jan 5 • Max 4 members/team',
    registeredCount: 148,
  },
  {
    id: 'EVT-2',
    title: 'Campus Placement Drive: Cloud & Data',
    category: 'Placement',
    date: '2027-01-15',
    time: '10:00 AM – 04:00 PM',
    location: 'Placement Seminar Hall B',
    description: 'Pre-placement talk and technical interviews for final-year CSE, IT, and ECE students.',
    registrationInfo: 'Eligible CGPA >= 7.5 • Register via portal',
    registeredCount: 210,
  },
  {
    id: 'EVT-3',
    title: 'Generative AI & Full-Stack Workshop',
    category: 'Workshop',
    date: '2027-01-20',
    time: '02:00 PM – 05:00 PM',
    location: 'CSE Lab Complex 2',
    description: 'Hands-on session on building production-ready React + AI microservices.',
    registrationInfo: 'Free for all CampusConnect students',
    registeredCount: 85,
  },
  {
    id: 'EVT-4',
    title: 'Annual Inter-Department Sports Meet',
    category: 'Sports',
    date: '2027-01-28',
    time: '08:00 AM – 05:30 PM',
    location: 'University Sports Ground',
    description: 'Track & field, basketball, badminton, and football finals across all departments.',
    registrationInfo: 'Departmental captains submit rosters by Jan 22',
    registeredCount: 320,
  },
];

export const INITIAL_COMPLAINTS = [
  {
    id: 'CMP-201',
    title: 'Projector not working in Lecture Hall 304',
    category: 'Infrastructure',
    studentName: 'Aarav Sharma',
    studentId: 'STU-2024-042',
    department: 'CSE',
    date: '2026-12-22',
    status: 'In Progress',
    assignedTo: 'Maintenance & AV Team',
    description: 'HDMI port on the podium projector is loose and flickers during lectures.',
    history: [
      { date: '2026-12-22', note: 'Complaint submitted by student.' },
      { date: '2026-12-23', note: 'Assigned to Maintenance & AV Team.' },
    ],
  },
  {
    id: 'CMP-202',
    title: 'Campus Wi-Fi intermittent in Hostel Block B',
    category: 'IT & Network',
    studentName: 'Diya Patel',
    studentId: 'STU-2024-019',
    department: 'ECE',
    date: '2026-12-24',
    status: 'Pending',
    assignedTo: 'Unassigned',
    description: 'Signal drops frequently after 8 PM on the 3rd floor of Block B.',
    history: [{ date: '2026-12-24', note: 'Complaint submitted by student.' }],
  },
  {
    id: 'CMP-203',
    title: 'Request for additional reference copies in Library',
    category: 'Library',
    studentName: 'Aarav Sharma',
    studentId: 'STU-2024-042',
    department: 'CSE',
    date: '2026-12-18',
    status: 'Resolved',
    assignedTo: 'Central Library Desk',
    description: 'Only 2 copies of Designing Data-Intensive Applications are available for 60 students.',
    history: [
      { date: '2026-12-18', note: 'Complaint submitted by student.' },
      { date: '2026-12-19', note: 'Assigned to Central Library Desk.' },
      { date: '2026-12-21', note: '5 additional copies procured and shelved.' },
    ],
  },
  {
    id: 'CMP-204',
    title: 'Discrepancy in Semester 5 Internal Marks',
    category: 'Examination',
    studentName: 'Rohan Kulkarni',
    studentId: 'STU-2025-008',
    department: 'IT',
    date: '2026-12-25',
    status: 'Pending',
    assignedTo: 'Prof. Vikramaditya Rao',
    description: 'Lab assignment 3 score was not included in the published internal total.',
    history: [
      { date: '2026-12-25', note: 'Complaint submitted by student.' },
      { date: '2026-12-26', note: 'Assigned to Prof. Vikramaditya Rao for verification.' },
    ],
  },
];

export const LIBRARY_BOOKS = [
  { id: 'BK-101', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', category: 'Computer Science', available: 5, total: 7, status: 'Active' },
  { id: 'BK-102', title: 'Introduction to Algorithms (CLRS)', author: 'Cormen et al.', category: 'Computer Science', available: 8, total: 12, status: 'Active' },
  { id: 'BK-103', title: 'Clean Architecture', author: 'Robert C. Martin', category: 'Software Eng.', available: 3, total: 4, status: 'Active' },
  { id: 'BK-104', title: 'Digital Signal Processing', author: 'John G. Proakis', category: 'Electronics', available: 0, total: 5, status: 'Issued' },
  { id: 'BK-105', title: 'Engineering Thermodynamics', author: 'P.K. Nag', category: 'Mechanical', available: 6, total: 8, status: 'Active' },
];

export const TIMETABLE_SLOTS = [
  { day: 'Monday', slots: ['09:30 Distributed Systems (LH-301)', '11:00 Cloud Computing (LH-302)', '02:00 AI Lab (Lab-1)'] },
  { day: 'Tuesday', slots: ['09:30 Compiler Design (LH-301)', '11:00 Cloud Computing (LH-302)', '02:00 DBMS (LH-204)'] },
  { day: 'Wednesday', slots: ['09:30 Distributed Systems (LH-301)', '11:00 Software Engineering (LH-305)', '02:00 Project Seminar'] },
  { day: 'Thursday', slots: ['09:30 Compiler Design (LH-301)', '11:00 Cloud Computing (LH-302)', '02:00 Networks Lab (Lab-3)'] },
  { day: 'Friday', slots: ['09:30 Distributed Systems (LH-301)', '11:00 Elective Seminar', '02:00 Sports / Club Hour'] },
];

export const EXAM_TIMETABLE = [
  { code: 'CS-601', subject: 'Distributed Systems', date: '2027-01-12', time: '10:00 AM – 01:00 PM', room: 'Exam Hall A' },
  { code: 'CS-602', subject: 'Cloud Computing', date: '2027-01-14', time: '10:00 AM – 01:00 PM', room: 'Exam Hall B' },
  { code: 'CS-603', subject: 'Compiler Design', date: '2027-01-16', time: '10:00 AM – 01:00 PM', room: 'Exam Hall A' },
  { code: 'CS-604', subject: 'Artificial Intelligence', date: '2027-01-19', time: '10:00 AM – 01:00 PM', room: 'Exam Hall C' },
];
