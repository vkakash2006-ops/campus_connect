import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SearchInput from '../../components/common/SearchInput';
import DataTable from '../../components/tables/DataTable';
import Modal from '../../components/common/Modal';
import { INITIAL_FACULTY } from '../../utils/mockData';
import { DEPARTMENTS } from '../../utils/constants';
import { useToast } from '../../context/ToastContext';

export default function AdminFacultyPage() {
  const toast = useToast();
  const [faculty, setFaculty] = useState(INITIAL_FACULTY);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    department: 'CSE',
    designation: 'Assistant Professor',
    subjects: '',
    experience: '5 yrs',
  });

  const filtered = useMemo(() => {
    return faculty.filter((f) => {
      const matchesDept = deptFilter === 'ALL' || f.department === deptFilter;
      const q = search.toLowerCase();
      const matchesQuery =
        f.name.toLowerCase().includes(q) ||
        f.subjects.toLowerCase().includes(q) ||
        f.email.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [faculty, search, deptFilter]);

  const handleAdd = (e) => {
    e.preventDefault();
    const created = {
      id: `FAC-${300 + faculty.length + 1}`,
      ...form,
      status: 'Active',
    };
    setFaculty((prev) => [created, ...prev]);
    setForm({
      name: '',
      email: '',
      department: 'CSE',
      designation: 'Assistant Professor',
      subjects: '',
      experience: '5 yrs',
    });
    setModalOpen(false);
    toast.success(`${created.name} added to faculty roster.`);
  };

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    {
      key: 'name',
      label: 'Faculty Member',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.name}</p>
          <p className="text-xs text-slate-400">{row.email}</p>
        </div>
      ),
    },
    { key: 'department', label: 'Dept', sortable: true },
    { key: 'designation', label: 'Designation', sortable: true },
    { key: 'subjects', label: 'Assigned Subjects' },
    { key: 'experience', label: 'Experience', sortable: true },
    { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Faculty Directory</h2>
          <p className="text-sm text-slate-500">
            Manage teaching staff, department heads, and subject assignments.
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Faculty
        </Button>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search faculty or subjects..."
            className="sm:w-80"
          />
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Departments</option>
            {DEPARTMENTS.map((d) => (
              <option key={d.id} value={d.code}>
                {d.code}
              </option>
            ))}
          </select>
        </div>
        <DataTable columns={columns} data={filtered} pageSize={6} />
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Faculty Member"
        subtitle="Onboard a new professor or lecturer."
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
              <select
                value={form.department}
                onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.code}>
                    {d.code}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Designation</label>
              <input
                type="text"
                required
                value={form.designation}
                onChange={(e) => setForm((p) => ({ ...p, designation: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Experience</label>
              <input
                type="text"
                required
                value={form.experience}
                onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Subjects</label>
            <input
              type="text"
              required
              placeholder="e.g. Machine Learning, Data Mining"
              value={form.subjects}
              onChange={(e) => setForm((p) => ({ ...p, subjects: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Faculty</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
