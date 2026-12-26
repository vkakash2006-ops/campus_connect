import { useMemo, useState } from 'react';
import { Plus, Download } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SearchInput from '../../components/common/SearchInput';
import DataTable from '../../components/tables/DataTable';
import Modal from '../../components/common/Modal';
import { INITIAL_STUDENTS } from '../../utils/mockData';
import { DEPARTMENTS } from '../../utils/constants';
import { exportToCsv } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';

export default function AdminStudentsPage() {
  const toast = useToast();
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [form, setForm] = useState({
    name: '',
    rollNumber: '',
    email: '',
    department: 'CSE',
    semester: 'Sem 2',
  });

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const matchesDept = deptFilter === 'ALL' || s.department === deptFilter;
      const q = search.toLowerCase();
      const matchesQuery =
        s.name.toLowerCase().includes(q) ||
        s.rollNumber.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [students, search, deptFilter]);

  const handleAddStudent = (e) => {
    e.preventDefault();
    const next = {
      id: `STU-${100 + students.length + 1}`,
      ...form,
      attendance: '100%',
      cgpa: 'N/A',
      status: 'Active',
    };
    setStudents((prev) => [next, ...prev]);
    setForm({ name: '', rollNumber: '', email: '', department: 'CSE', semester: 'Sem 2' });
    setModalOpen(false);
    toast.success(`Student ${next.name} added successfully.`);
  };

  const columns = [
    { key: 'rollNumber', label: 'Roll No', sortable: true },
    {
      key: 'name',
      label: 'Student',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.name}</p>
          <p className="text-xs text-slate-400">{row.email}</p>
        </div>
      ),
    },
    { key: 'department', label: 'Dept', sortable: true },
    { key: 'semester', label: 'Semester', sortable: true },
    { key: 'attendance', label: 'Attendance', sortable: true },
    { key: 'cgpa', label: 'CGPA', sortable: true },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge>{row.status}</Badge>,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedStudent(row)}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
        >
          View Profile
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Students Directory</h2>
          <p className="text-sm text-slate-500">
            Manage enrolled students, academic standing, and attendance alerts.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              exportToCsv('campusconnect_students.csv', filtered);
              toast.success('Student directory exported as CSV.');
            }}
          >
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="w-4 h-4" />
            Add Student
          </Button>
        </div>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by name, roll number, or email..."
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
                {d.code} – {d.name}
              </option>
            ))}
          </select>
        </div>

        <DataTable columns={columns} data={filtered} pageSize={6} />
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Student"
        subtitle="Enroll a student into CampusConnect."
      >
        <form onSubmit={handleAddStudent} className="space-y-4">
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
              <label className="block text-xs font-semibold text-slate-700 mb-1">Roll Number</label>
              <input
                type="text"
                required
                value={form.rollNumber}
                onChange={(e) => setForm((p) => ({ ...p, rollNumber: e.target.value }))}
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
              <label className="block text-xs font-semibold text-slate-700 mb-1">Semester</label>
              <select
                value={form.semester}
                onChange={(e) => setForm((p) => ({ ...p, semester: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              >
                {['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8'].map(
                  (sem) => (
                    <option key={sem} value={sem}>
                      {sem}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Student</Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(selectedStudent)}
        onClose={() => setSelectedStudent(null)}
        title={selectedStudent?.name || 'Student Profile'}
        subtitle={selectedStudent?.rollNumber}
      >
        {selectedStudent && (
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl">
              <div>
                <p className="text-xs text-slate-500">Department</p>
                <p className="font-semibold text-slate-900">{selectedStudent.department}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Semester</p>
                <p className="font-semibold text-slate-900">{selectedStudent.semester}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Attendance</p>
                <p className="font-semibold text-blue-600">{selectedStudent.attendance}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">CGPA</p>
                <p className="font-semibold text-slate-900">{selectedStudent.cgpa}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-slate-500">Email</p>
              <p className="font-medium text-slate-800">{selectedStudent.email}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
