import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ClipboardCheck,
  Users,
  MessageSquareWarning,
  Plus,
  CalendarDays,
  BarChart3,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import StatCard from '../../components/dashboard/StatCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import AcademicPerformanceChart from '../../components/charts/AcademicPerformanceChart';
import {
  ACADEMIC_PERFORMANCE_DATA,
  INITIAL_CLASSES,
  INITIAL_COMPLAINTS,
  INITIAL_EVENTS,
  INITIAL_NOTICES,
} from '../../utils/mockData';
import { formatDate } from '../../utils/helpers';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);
  const [announcementForm, setAnnouncementForm] = useState({ title: '', content: '' });

  const assignedClasses = INITIAL_CLASSES.slice(0, 3);
  const assignedComplaints = INITIAL_COMPLAINTS.filter(
    (c) => c.assignedTo === user?.name || c.assignedTo === 'Prof. Vikramaditya Rao'
  );

  const handlePublishAnnouncement = (e) => {
    e.preventDefault();
    const created = {
      id: `NOT-${Date.now()}`,
      title: announcementForm.title.trim(),
      category: 'Academic',
      date: new Date().toISOString().slice(0, 10),
      author: user?.name || 'Faculty',
      content: announcementForm.content.trim(),
    };
    setNotices((prev) => [created, ...prev]);
    setAnnouncementForm({ title: '', content: '' });
    setNoticeModalOpen(false);
    toast.success('Class announcement published.');
  };

  return (
    <div className="space-y-6">
      {/* Faculty Profile Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 mb-2">
            {user?.designation || 'Associate Professor'} &bull; {user?.department || 'CSE'}
          </span>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            {user?.name || 'Prof. Vikramaditya Rao'}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Specialization: {user?.specialization || 'Distributed Systems & AI'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="secondary" onClick={() => setNoticeModalOpen(true)}>
            <Plus className="w-4 h-4" />
            Create Announcement
          </Button>
          <Button onClick={() => navigate('/attendance')}>
            <ClipboardCheck className="w-4 h-4" />
            Mark Attendance
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Assigned Classes"
          value={String(assignedClasses.length)}
          subtitle="182 total students"
          icon={BookOpen}
          iconBg="bg-blue-50 text-blue-600"
          onClick={() => navigate('/faculty/classes')}
        />
        <StatCard
          title="Total Students"
          value="182"
          subtitle="Across 3 sections"
          icon={Users}
          iconBg="bg-indigo-50 text-indigo-600"
          onClick={() => navigate('/faculty/classes')}
        />
        <StatCard
          title="Avg Class Attendance"
          value="91.8%"
          trend="+1.5%"
          subtitle="This week"
          icon={BarChart3}
          iconBg="bg-emerald-50 text-emerald-600"
          onClick={() => navigate('/attendance')}
        />
        <StatCard
          title="Assigned Complaints"
          value={String(assignedComplaints.length)}
          subtitle="Requires verification"
          icon={MessageSquareWarning}
          iconBg="bg-amber-50 text-amber-600"
          onClick={() => navigate('/complaints')}
        />
      </div>

      {/* Assigned Classes + Student Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card
          title="Assigned Classes &amp; Subjects"
          subtitle="Quick access to attendance and student rosters"
          action={
            <button
              type="button"
              onClick={() => navigate('/faculty/classes')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              View All
            </button>
          }
        >
          <div className="space-y-3">
            {assignedClasses.map((cls) => (
              <div
                key={cls.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <span className="text-xs font-bold text-blue-600">{cls.code}</span>
                  <h4 className="text-sm font-semibold text-slate-900">{cls.subject}</h4>
                  <p className="text-xs text-slate-500">
                    {cls.name} &bull; {cls.schedule}
                  </p>
                </div>
                <Button size="sm" variant="secondary" onClick={() => navigate('/attendance')}>
                  Take Attendance
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Student Performance Overview" subtitle="Average GPA across your cohorts">
          <AcademicPerformanceChart data={ACADEMIC_PERFORMANCE_DATA} />
        </Card>
      </div>

      {/* Announcements + Upcoming Events + Assigned Complaints */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card
          title="My Announcements"
          action={
            <Button size="sm" onClick={() => setNoticeModalOpen(true)}>
              <Plus className="w-3.5 h-3.5" />
              New
            </Button>
          }
        >
          <div className="space-y-3">
            {notices.slice(0, 3).map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-sm font-semibold text-slate-900">{n.title}</p>
                <p className="text-xs text-slate-500 mt-1">{n.content}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Upcoming Campus Events">
          <div className="space-y-3">
            {INITIAL_EVENTS.slice(0, 3).map((evt) => (
              <div key={evt.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-600">
                  <CalendarDays className="w-3.5 h-3.5" />
                  {formatDate(evt.date)}
                </div>
                <p className="text-sm font-semibold text-slate-900 mt-1">{evt.title}</p>
                <p className="text-xs text-slate-500">{evt.location}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Assigned Complaints"
          action={
            <button
              type="button"
              onClick={() => navigate('/complaints')}
              className="text-xs font-semibold text-blue-600 cursor-pointer"
            >
              Respond
            </button>
          }
        >
          <div className="space-y-3">
            {assignedComplaints.length === 0 ? (
              <p className="text-xs text-slate-500">No complaints currently assigned.</p>
            ) : (
              assignedComplaints.map((c) => (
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
                  <p className="text-xs text-slate-500 mt-0.5">By {c.studentName}</p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      <Modal
        isOpen={noticeModalOpen}
        onClose={() => setNoticeModalOpen(false)}
        title="Create Class Announcement"
      >
        <form onSubmit={handlePublishAnnouncement} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Title</label>
            <input
              type="text"
              required
              value={announcementForm.title}
              onChange={(e) => setAnnouncementForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Lab Viva Rescheduled to Friday"
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Message</label>
            <textarea
              rows={4}
              required
              value={announcementForm.content}
              onChange={(e) => setAnnouncementForm((p) => ({ ...p, content: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setNoticeModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Publish</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
