import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import SearchInput from '../../components/common/SearchInput';
import DataTable from '../../components/tables/DataTable';
import Modal from '../../components/common/Modal';
import { INITIAL_CLASSES } from '../../utils/mockData';
import { DEPARTMENTS } from '../../utils/constants';
import { useToast } from '../../context/ToastContext';

export default function AdminClassesPage() {
  const toast = useToast();
  const [classes, setClasses] = useState(INITIAL_CLASSES);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    code: '',
    name: '',
    department: 'CSE',
    subject: '',
    faculty: '',
    schedule: '',
  });

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return classes.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [classes, search]);

  const handleAdd = (e) => {
    e.preventDefault();
    const created = { id: `CLS-${Date.now()}`, ...form, students: 60 };
    setClasses((prev) => [created, ...prev]);
    setForm({ code: '', name: '', department: 'CSE', subject: '', faculty: '', schedule: '' });
    setModalOpen(false);
    toast.success(`Class ${created.code} created.`);
  };

  const columns = [
    { key: 'code', label: 'Course Code', sortable: true },
    { key: 'name', label: 'Class / Section', sortable: true },
    { key: 'subject', label: 'Subject', sortable: true },
    { key: 'faculty', label: 'Instructor', sortable: true },
    { key: 'students', label: 'Enrolled', sortable: true },
    { key: 'schedule', label: 'Schedule' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Classes &amp; Courses</h2>
          <p className="text-sm text-slate-500">
            Manage active class sections, subject allocations, and weekly schedules.
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Class
        </Button>
      </div>

      <Card>
        <div className="mb-5">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by course code, class, or subject..."
            className="sm:w-80"
          />
        </div>
        <DataTable columns={columns} data={filtered} pageSize={6} />
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Class Section">
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Course Code</label>
              <input
                type="text"
                required
                placeholder="CS-305"
                value={form.code}
                onChange={(e) => setForm((p) => ({ ...p, code: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
              <select
                value={form.department}
                onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.code}>
                    {d.code}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Class Name</label>
            <input
              type="text"
              required
              placeholder="CSE Semester 6 - Section B"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
            <input
              type="text"
              required
              placeholder="Machine Learning"
              value={form.subject}
              onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Faculty</label>
              <input
                type="text"
                required
                placeholder="Prof. Rao"
                value={form.faculty}
                onChange={(e) => setForm((p) => ({ ...p, faculty: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Schedule</label>
              <input
                type="text"
                required
                placeholder="Mon, Wed • 10:00 AM"
                value={form.schedule}
                onChange={(e) => setForm((p) => ({ ...p, schedule: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Class</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
