import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Users,
  Building2,
  BookOpen,
  ClipboardCheck,
  MessageSquareWarning,
  Plus,
  CalendarDays,
  ArrowUpRight,
  Mail,
} from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import MiniCalendar from '../../components/dashboard/MiniCalendar';
import AcademicPerformanceChart from '../../components/charts/AcademicPerformanceChart';
import AttendanceBarChart from '../../components/charts/AttendanceBarChart';
import {
  ACADEMIC_PERFORMANCE_DATA,
  DAILY_ATTENDANCE_DATA,
  EXAM_TIMETABLE,
  INITIAL_EVENTS,
  INITIAL_MESSAGES,
  INITIAL_NOTICES,
  RECENT_ACTIVITIES,
  YEAR_WISE_STUDENTS,
} from '../../utils/mockData';
import { DEPARTMENTS, NOTICE_CATEGORIES } from '../../utils/constants';
import { formatDate, getInitials } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const toast = useToast();

  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);
  const [perfMetric, setPerfMetric] = useState('avgGpa');
  const [newNotice, setNewNotice] = useState({
    title: '',
    category: NOTICE_CATEGORIES[0],
    content: '',
  });

  const handleAddNotice = (e) => {
    e.preventDefault();
    if (!newNotice.title.trim() || !newNotice.content.trim()) return;
    const created = {
      id: `NOT-${Date.now()}`,
      title: newNotice.title.trim(),
      category: newNotice.category,
      date: new Date().toISOString().slice(0, 10),
      author: 'Administration',
      content: newNotice.content.trim(),
    };
    setNotices((prev) => [created, ...prev]);
    setNewNotice({ title: '', category: NOTICE_CATEGORIES[0], content: '' });
    setNoticeModalOpen(false);
    toast.success('Notice published to Notice Board.');
  };

  const totalDeptStudents = DEPARTMENTS.reduce((acc, d) => acc + d.students, 0);

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Admin Overview
          </h2>
          <p className="text-sm text-slate-500">
            Real-time campus metrics, attendance analytics, and academic operations.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Button variant="secondary" onClick={() => navigate('/admin/reports')}>
            View Reports
          </Button>
          <Button onClick={() => setNoticeModalOpen(true)}>
            <Plus className="w-4 h-4" />
            Add Notice
          </Button>
        </div>
      </div>

      {/* 6 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          title="Total Students"
          value="1,840"
          trend="+4.8%"
          subtitle="vs last sem"
          icon={GraduationCap}
          iconBg="bg-blue-50 text-blue-600"
          onClick={() => navigate('/admin/students')}
        />
        <StatCard
          title="Total Faculty"
          value="110"
          trend="+3"
          subtitle="new joined"
          icon={Users}
          iconBg="bg-indigo-50 text-indigo-600"
          onClick={() => navigate('/admin/faculty')}
        />
        <StatCard
          title="Total Departments"
          value="6"
          subtitle="Engineering & MBA"
          icon={Building2}
          iconBg="bg-sky-50 text-sky-600"
          onClick={() => navigate('/admin/departments')}
        />
        <StatCard
          title="Total Courses"
          value="91"
          subtitle="Active this term"
          icon={BookOpen}
          iconBg="bg-violet-50 text-violet-600"
          onClick={() => navigate('/admin/classes')}
        />
        <StatCard
          title="Today's Attendance"
          value="92.4%"
          trend="+1.2%"
          subtitle="1,700 present"
          icon={ClipboardCheck}
          iconBg="bg-emerald-50 text-emerald-600"
          onClick={() => navigate('/attendance')}
        />
        <StatCard
          title="Pending Complaints"
          value="12"
          trend="4 urgent"
          trendPositive={false}
          icon={MessageSquareWarning}
          iconBg="bg-amber-50 text-amber-600"
          onClick={() => navigate('/complaints')}
        />
      </div>

      {/* Row 1: A. Academic Performance + B. Attendance Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card
          title="Academic Performance"
          subtitle="Semester-wise CGPA & pass rate trends"
          action={
            <div className="flex bg-slate-100 p-0.5 rounded-lg text-xs font-medium">
              <button
                type="button"
                onClick={() => setPerfMetric('avgGpa')}
                className={`px-2.5 py-1 rounded-md cursor-pointer ${
                  perfMetric === 'avgGpa' ? 'bg-white text-blue-600 shadow-2xs' : 'text-slate-600'
                }`}
              >
                Avg CGPA
              </button>
              <button
                type="button"
                onClick={() => setPerfMetric('passRate')}
                className={`px-2.5 py-1 rounded-md cursor-pointer ${
                  perfMetric === 'passRate' ? 'bg-white text-blue-600 shadow-2xs' : 'text-slate-600'
                }`}
              >
                Pass %
              </button>
            </div>
          }
        >
          <AcademicPerformanceChart
            data={ACADEMIC_PERFORMANCE_DATA}
            dataKey={perfMetric}
            label={perfMetric === 'avgGpa' ? 'Average CGPA' : 'Pass Rate (%)'}
          />
          <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-100 text-center">
            <div>
              <p className="text-xs text-slate-500">Current Avg CGPA</p>
              <p className="text-base font-bold text-slate-900 mt-0.5">8.6 / 10</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Overall Pass Rate</p>
              <p className="text-base font-bold text-emerald-600 mt-0.5">96.0%</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Top Semester GPA</p>
              <p className="text-base font-bold text-blue-600 mt-0.5">9.8 / 10</p>
            </div>
          </div>
        </Card>

        <Card
          title="Attendance Analytics"
          subtitle="Daily present vs absent students & monthly summary"
          action={
            <button
              type="button"
              onClick={() => navigate('/attendance')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              Manage <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          }
        >
          <AttendanceBarChart data={DAILY_ATTENDANCE_DATA} />
          <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-100 text-center">
            <div>
              <p className="text-xs text-slate-500">Monthly Avg</p>
              <p className="text-base font-bold text-slate-900 mt-0.5">91.4%</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Peak Day</p>
              <p className="text-base font-bold text-blue-600 mt-0.5">Thu (94.1%)</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Low Attendance Alerts</p>
              <p className="text-base font-bold text-amber-600 mt-0.5">28 Students</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Row 2: C. Student Overview + D. Recent Activities + F. Calendar & Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* C. Student Overview */}
        <Card title="Student Overview" subtitle="Department-wise & year-wise distribution">
          <div className="space-y-3">
            {DEPARTMENTS.map((dept) => {
              const pct = Math.round((dept.students / totalDeptStudents) * 100);
              return (
                <div key={dept.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-700">{dept.code}</span>
                    <span className="text-slate-500">
                      {dept.students} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-700 mb-2.5">Year-wise Breakdown</p>
            <div className="grid grid-cols-2 gap-2">
              {YEAR_WISE_STUDENTS.map((y) => (
                <div key={y.year} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-[11px] text-slate-500">{y.year}</p>
                  <p className="text-sm font-bold text-slate-900">{y.count}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* D. Recent Activities */}
        <Card title="Recent Activities" subtitle="Latest campus updates across modules">
          <div className="space-y-4">
            {RECENT_ACTIVITIES.map((act) => (
              <div key={act.id} className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm text-slate-700 leading-snug">{act.text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* F. Calendar and Schedule */}
        <Card
          title="Calendar & Schedule"
          subtitle="Academic dates & upcoming exams"
          action={
            <button
              type="button"
              onClick={() => navigate('/events')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              All Events
            </button>
          }
        >
          <MiniCalendar />
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-2.5">
            {INITIAL_EVENTS.slice(0, 2).map((evt) => (
              <div
                key={evt.id}
                className="flex items-center justify-between gap-2 text-xs p-2 rounded-xl bg-slate-50"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <CalendarDays className="w-4 h-4 text-blue-600 shrink-0" />
                  <span className="font-medium text-slate-800 truncate">{evt.title}</span>
                </div>
                <span className="text-slate-500 shrink-0">{formatDate(evt.date)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between gap-2 text-xs p-2 rounded-xl bg-amber-50/70">
              <span className="font-medium text-amber-900 truncate">
                Exam: {EXAM_TIMETABLE[0].subject}
              </span>
              <span className="text-amber-700 shrink-0">{formatDate(EXAM_TIMETABLE[0].date)}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Row 3: E. Notice Board + G. Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* E. Notice Board */}
        <Card
          title="Notice Board"
          subtitle="Official college announcements"
          action={
            <Button size="sm" onClick={() => setNoticeModalOpen(true)}>
              <Plus className="w-3.5 h-3.5" />
              New Notice
            </Button>
          }
        >
          <div className="space-y-3">
            {notices.map((notice) => (
              <div
                key={notice.id}
                className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-white hover:border-blue-100 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <Badge variant={notice.category === 'Examination' ? 'Warning' : 'In Progress'}>
                    {notice.category}
                  </Badge>
                  <span className="text-xs text-slate-400">{formatDate(notice.date)}</span>
                </div>
                <h4 className="text-sm font-semibold text-slate-900">{notice.title}</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notice.content}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* G. Messages */}
        <Card
          title="Recent Messages"
          subtitle="Direct communication from faculty & students"
          action={
            <button
              type="button"
              onClick={() => navigate('/admin/messages')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              Open Inbox <Mail className="w-3.5 h-3.5" />
            </button>
          }
        >
          <div className="divide-y divide-slate-100">
            {INITIAL_MESSAGES.map((msg) => (
              <div
                key={msg.id}
                onClick={() => navigate('/admin/messages')}
                className="py-3 first:pt-0 last:pb-0 flex items-start gap-3 hover:bg-slate-50/80 px-2 -mx-2 rounded-xl transition-colors cursor-pointer"
              >
                <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">
                  {getInitials(msg.sender)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900 truncate">{msg.sender}</p>
                    <span className="text-xs text-slate-400 shrink-0">{msg.time}</span>
                  </div>
                  <p className="text-xs font-medium text-blue-600">{msg.subject}</p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{msg.preview}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Add Notice Modal */}
      <Modal
        isOpen={noticeModalOpen}
        onClose={() => setNoticeModalOpen(false)}
        title="Publish New Notice"
        subtitle="Announcements appear immediately on Admin, Faculty, and Student dashboards."
      >
        <form onSubmit={handleAddNotice} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Notice Title</label>
            <input
              type="text"
              value={newNotice.title}
              onChange={(e) => setNewNotice((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Semester Registration Deadline Extended"
              required
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
            <select
              value={newNotice.category}
              onChange={(e) => setNewNotice((p) => ({ ...p, category: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
            >
              {NOTICE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Details</label>
            <textarea
              rows={4}
              value={newNotice.content}
              onChange={(e) => setNewNotice((p) => ({ ...p, content: e.target.value }))}
              placeholder="Write announcement details..."
              required
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setNoticeModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Publish Notice</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
