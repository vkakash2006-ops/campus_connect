import { useNavigate } from 'react-router-dom';
import {
  ClipboardCheck,
  Award,
  BookOpen,
  CalendarDays,
  MessageSquareWarning,
  Clock,
  Library,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/dashboard/StatCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import AcademicPerformanceChart from '../../components/charts/AcademicPerformanceChart';
import {
  ACADEMIC_PERFORMANCE_DATA,
  EXAM_TIMETABLE,
  INITIAL_COMPLAINTS,
  INITIAL_EVENTS,
  INITIAL_MESSAGES,
  INITIAL_NOTICES,
  LIBRARY_BOOKS,
  TIMETABLE_SLOTS,
} from '../../utils/mockData';
import { formatDate } from '../../utils/helpers';

const SUBJECT_ATTENDANCE = [
  { code: 'CS-601', subject: 'Distributed Systems', attended: 34, total: 36, pct: 94 },
  { code: 'CS-602', subject: 'Cloud Computing', attended: 30, total: 34, pct: 88 },
  { code: 'CS-603', subject: 'Compiler Design', attended: 29, total: 32, pct: 91 },
  { code: 'CS-604', subject: 'Artificial Intelligence', attended: 28, total: 30, pct: 93 },
];

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const myComplaints = INITIAL_COMPLAINTS.filter(
    (c) => c.studentName === user?.name || c.studentId === user?.id
  );

  return (
    <div className="space-y-6">
      {/* Personal Profile Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 mb-2">
            {user?.rollNumber || 'CSE-24-042'} &bull; {user?.semester || 'Semester 6'}
          </span>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Welcome back, {user?.name || 'Student'}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {user?.department || 'Computer Science & Engineering'} &bull; Personal Academic Portal
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="secondary" onClick={() => navigate('/student/timetable')}>
            <Clock className="w-4 h-4" />
            Timetable
          </Button>
          <Button onClick={() => navigate('/complaints')}>
            <MessageSquareWarning className="w-4 h-4" />
            Submit Complaint
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Overall Attendance"
          value="91.5%"
          trend="Good Standing"
          subtitle="Min required: 75%"
          icon={ClipboardCheck}
          iconBg="bg-emerald-50 text-emerald-600"
          onClick={() => navigate('/student/attendance')}
        />
        <StatCard
          title="Current CGPA"
          value={user?.cgpa || '8.92'}
          trend="+0.24"
          subtitle="vs last semester"
          icon={Award}
          iconBg="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Issued Library Books"
          value="2"
          subtitle="Next due: Jan 08"
          icon={Library}
          iconBg="bg-indigo-50 text-indigo-600"
          onClick={() => navigate('/student/library')}
        />
        <StatCard
          title="My Complaints"
          value={String(myComplaints.length)}
          subtitle="Track live status"
          icon={MessageSquareWarning}
          iconBg="bg-amber-50 text-amber-600"
          onClick={() => navigate('/complaints')}
        />
      </div>

      {/* Subject-wise Attendance + Academic Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card
          title="Subject-wise Attendance"
          subtitle="Your personal attendance across enrolled courses"
          action={
            <button
              type="button"
              onClick={() => navigate('/student/attendance')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              Full Breakdown
            </button>
          }
        >
          <div className="space-y-4">
            {SUBJECT_ATTENDANCE.map((sub) => (
              <div key={sub.code}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-800">
                    {sub.code} – {sub.subject}
                  </span>
                  <span className="font-bold text-blue-600">
                    {sub.pct}% ({sub.attended}/{sub.total})
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${sub.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Academic Performance" subtitle="Semester-wise GPA progression">
          <AcademicPerformanceChart data={ACADEMIC_PERFORMANCE_DATA} />
        </Card>
      </div>

      {/* Class Timetable + Exam Timetable */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Today's Class Schedule" subtitle="Your upcoming lectures">
          <div className="space-y-2.5">
            {TIMETABLE_SLOTS[0].slots.map((slot, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-sm"
              >
                <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="font-medium text-slate-800">{slot}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Examination Timetable" subtitle="Upcoming Mid-Semester exams">
          <div className="space-y-2.5">
            {EXAM_TIMETABLE.map((ex) => (
              <div
                key={ex.code}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs"
              >
                <div>
                  <p className="font-semibold text-slate-900 text-sm">{ex.subject}</p>
                  <p className="text-slate-500">
                    {ex.code} &bull; {ex.time}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-blue-600">{formatDate(ex.date)}</p>
                  <p className="text-slate-500">{ex.room}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Announcements, Upcoming Events, Complaints & Library */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="College Announcements" subtitle="Latest notices">
          <div className="space-y-3">
            {INITIAL_NOTICES.map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center justify-between mb-1">
                  <Badge variant="In Progress">{n.category}</Badge>
                  <span className="text-[11px] text-slate-400">{formatDate(n.date)}</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">{n.title}</p>
                <p className="text-xs text-slate-500 mt-1">{n.content}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Upcoming Events"
          subtitle="Campus activities"
          action={
            <button
              type="button"
              onClick={() => navigate('/events')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              Browse All
            </button>
          }
        >
          <div className="space-y-3">
            {INITIAL_EVENTS.slice(0, 3).map((evt) => (
              <div key={evt.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-2 text-xs text-blue-600 font-semibold">
                  <CalendarDays className="w-3.5 h-3.5" />
                  {formatDate(evt.date)}
                </div>
                <p className="text-sm font-semibold text-slate-900 mt-1">{evt.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{evt.location}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card title="My Complaints &amp; Messages" subtitle="Recent updates">
          <div className="space-y-3">
            {myComplaints.map((c) => (
              <div
                key={c.id}
                onClick={() => navigate('/complaints')}
                className="p-3 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer hover:border-blue-200"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">{c.id}</span>
                  <Badge>{c.status}</Badge>
                </div>
                <p className="text-sm font-semibold text-slate-900 mt-1">{c.title}</p>
              </div>
            ))}
            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-500 mb-2">Recent Message</p>
              <div className="p-3 rounded-xl bg-blue-50/50 border border-blue-100">
                <p className="text-xs font-semibold text-slate-900">{INITIAL_MESSAGES[0].sender}</p>
                <p className="text-xs text-slate-600 mt-0.5">{INITIAL_MESSAGES[0].subject}</p>
              </div>
            </div>
            <div className="pt-1 text-xs text-slate-500 flex items-center justify-between">
              <span>Library Books Available: {LIBRARY_BOOKS.length}</span>
              <button
                type="button"
                onClick={() => navigate('/student/library')}
                className="font-semibold text-blue-600 cursor-pointer"
              >
                Open Library
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
