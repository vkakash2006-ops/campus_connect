import { useMemo, useState } from 'react';
import { Plus, Eye } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SearchInput from '../../components/common/SearchInput';
import Modal from '../../components/common/Modal';
import { INITIAL_COMPLAINTS } from '../../utils/mockData';
import { COMPLAINT_CATEGORIES, COMPLAINT_STATUSES, ROLES } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function ComplaintsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const isStudent = user?.role === ROLES.STUDENT;
  const isAdmin = user?.role === ROLES.ADMIN;

  const [complaints, setComplaints] = useState(INITIAL_COMPLAINTS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [activeComplaint, setActiveComplaint] = useState(null);

  const [newComplaint, setNewComplaint] = useState({
    title: '',
    category: COMPLAINT_CATEGORIES[0],
    description: '',
  });

  const [manageStatus, setManageStatus] = useState('Pending');
  const [assignTo, setAssignTo] = useState('');
  const [note, setNote] = useState('');

  const visibleComplaints = useMemo(() => {
    return complaints.filter((c) => {
      if (isStudent && c.studentName !== user?.name && c.studentId !== user?.id) {
        return false;
      }
      const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
      const q = search.toLowerCase();
      const matchesQuery =
        c.title.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [complaints, isStudent, user, statusFilter, search]);

  const handleCreateComplaint = (e) => {
    e.preventDefault();
    const today = new Date().toISOString().slice(0, 10);
    const created = {
      id: `CMP-${205 + complaints.length}`,
      title: newComplaint.title.trim(),
      category: newComplaint.category,
      studentName: user?.name || 'Student',
      studentId: user?.id || 'STU-001',
      department: user?.department || 'CSE',
      date: today,
      status: 'Pending',
      assignedTo: 'Unassigned',
      description: newComplaint.description.trim(),
      history: [{ date: today, note: 'Complaint submitted by student.' }],
    };
    setComplaints((prev) => [created, ...prev]);
    setNewComplaint({ title: '', category: COMPLAINT_CATEGORIES[0], description: '' });
    setSubmitModalOpen(false);
    toast.success(`Complaint ${created.id} submitted.`);
  };

  const openManageModal = (c) => {
    setActiveComplaint(c);
    setManageStatus(c.status);
    setAssignTo(c.assignedTo);
    setNote('');
  };

  const handleUpdateComplaint = (e) => {
    e.preventDefault();
    const today = new Date().toISOString().slice(0, 10);
    const historyNote =
      note.trim() || `Status updated to ${manageStatus} (Assigned: ${assignTo || 'Unassigned'}).`;

    setComplaints((prev) =>
      prev.map((c) =>
        c.id === activeComplaint.id
          ? {
              ...c,
              status: manageStatus,
              assignedTo: assignTo || c.assignedTo,
              history: [...c.history, { date: today, note: historyNote }],
            }
          : c
      )
    );
    setActiveComplaint(null);
    toast.success(`Complaint ${activeComplaint.id} updated.`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Complaint Management
          </h2>
          <p className="text-sm text-slate-500">
            {isStudent
              ? 'Submit grievances and track resolution progress in real time.'
              : 'Review, assign, and update student complaint statuses.'}
          </p>
        </div>
        {isStudent && (
          <Button onClick={() => setSubmitModalOpen(true)}>
            <Plus className="w-4 h-4" />
            Submit Complaint
          </Button>
        )}
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by ID, title, or category..."
            className="sm:w-80"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
          >
            <option value="ALL">All Statuses</option>
            {COMPLAINT_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500 bg-slate-50">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Complaint</th>
                <th className="py-3 px-4">Category</th>
                {!isStudent && <th className="py-3 px-4">Student</th>}
                <th className="py-3 px-4">Assigned To</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleComplaints.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-400">
                    No complaints found.
                  </td>
                </tr>
              ) : (
                visibleComplaints.map((c) => (
                  <tr key={c.id} className="hover:bg-blue-50/30">
                    <td className="py-3.5 px-4 font-semibold text-blue-600">{c.id}</td>
                    <td className="py-3.5 px-4 font-medium text-slate-900">{c.title}</td>
                    <td className="py-3.5 px-4 text-slate-600">{c.category}</td>
                    {!isStudent && <td className="py-3.5 px-4 text-slate-700">{c.studentName}</td>}
                    <td className="py-3.5 px-4 text-slate-600">{c.assignedTo}</td>
                    <td className="py-3.5 px-4 text-slate-500">{formatDate(c.date)}</td>
                    <td className="py-3.5 px-4">
                      <Badge>{c.status}</Badge>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Button size="sm" variant="secondary" onClick={() => openManageModal(c)}>
                        <Eye className="w-3.5 h-3.5" />
                        {isStudent ? 'Track' : 'Manage'}
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Student: Submit Complaint Modal */}
      <Modal
        isOpen={submitModalOpen}
        onClose={() => setSubmitModalOpen(false)}
        title="Submit a Complaint"
        subtitle="Your complaint will be routed to the appropriate campus team."
      >
        <form onSubmit={handleCreateComplaint} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Title</label>
            <input
              type="text"
              required
              value={newComplaint.title}
              onChange={(e) => setNewComplaint((p) => ({ ...p, title: e.target.value }))}
              placeholder="Brief summary of the issue"
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
            <select
              value={newComplaint.category}
              onChange={(e) => setNewComplaint((p) => ({ ...p, category: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            >
              {COMPLAINT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              rows={4}
              required
              value={newComplaint.description}
              onChange={(e) => setNewComplaint((p) => ({ ...p, description: e.target.value }))}
              placeholder="Provide detailed information, room/block number, etc."
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setSubmitModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Submit Complaint</Button>
          </div>
        </form>
      </Modal>

      {/* View / Manage Complaint Modal */}
      <Modal
        isOpen={Boolean(activeComplaint)}
        onClose={() => setActiveComplaint(null)}
        title={activeComplaint ? `${activeComplaint.id}: ${activeComplaint.title}` : ''}
        subtitle={activeComplaint ? `${activeComplaint.category} • ${activeComplaint.studentName}` : ''}
      >
        {activeComplaint && (
          <div className="space-y-5">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-sm text-slate-700">
              {activeComplaint.description}
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Complaint History
              </h4>
              <div className="space-y-2">
                {activeComplaint.history.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs">
                    <span className="w-2 h-2 rounded-full bg-blue-600 mt-1 shrink-0" />
                    <div>
                      <p className="font-medium text-slate-800">{h.note}</p>
                      <p className="text-slate-400">{formatDate(h.date)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {!isStudent && (
              <form onSubmit={handleUpdateComplaint} className="pt-4 border-t border-slate-100 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Update Status
                    </label>
                    <select
                      value={manageStatus}
                      onChange={(e) => setManageStatus(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                    >
                      {COMPLAINT_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  {isAdmin && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Assign To
                      </label>
                      <input
                        type="text"
                        value={assignTo}
                        onChange={(e) => setAssignTo(e.target.value)}
                        placeholder="e.g. IT & Network Team"
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Resolution / Action Note
                  </label>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add a note to complaint history..."
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="secondary" onClick={() => setActiveComplaint(null)}>
                    Close
                  </Button>
                  <Button type="submit">Update Complaint</Button>
                </div>
              </form>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
