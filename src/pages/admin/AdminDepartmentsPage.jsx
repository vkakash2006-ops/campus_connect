import { useState } from 'react';
import { Building2, Plus, Users, GraduationCap, BookOpen } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { DEPARTMENTS } from '../../utils/constants';
import { useToast } from '../../context/ToastContext';

export default function AdminDepartmentsPage() {
  const toast = useToast();
  const [departments, setDepartments] = useState(DEPARTMENTS);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', code: '', hod: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    const created = {
      id: form.code.toUpperCase(),
      name: form.name.trim(),
      code: form.code.toUpperCase(),
      hod: form.hod.trim(),
      students: 0,
      faculty: 0,
      courses: 0,
    };
    setDepartments((prev) => [...prev, created]);
    setForm({ name: '', code: '', hod: '' });
    setModalOpen(false);
    toast.success(`Department ${created.code} created.`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Departments</h2>
          <p className="text-sm text-slate-500">
            Academic departments, heads of department, and enrollment capacity.
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Department
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {departments.map((dept) => (
          <Card key={dept.id}>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                    {dept.code}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">{dept.name}</h3>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Head of Dept: <strong className="text-slate-700">{dept.hod}</strong>
            </p>
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center">
              <div className="p-2 rounded-xl bg-slate-50">
                <GraduationCap className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                <p className="text-sm font-bold text-slate-900">{dept.students}</p>
                <p className="text-[11px] text-slate-500">Students</p>
              </div>
              <div className="p-2 rounded-xl bg-slate-50">
                <Users className="w-4 h-4 text-indigo-600 mx-auto mb-1" />
                <p className="text-sm font-bold text-slate-900">{dept.faculty}</p>
                <p className="text-[11px] text-slate-500">Faculty</p>
              </div>
              <div className="p-2 rounded-xl bg-slate-50">
                <BookOpen className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                <p className="text-sm font-bold text-slate-900">{dept.courses}</p>
                <p className="text-[11px] text-slate-500">Courses</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create Department"
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Department Name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Artificial Intelligence & Data Science"
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Code</label>
              <input
                type="text"
                required
                value={form.code}
                onChange={(e) => setForm((p) => ({ ...p, code: e.target.value }))}
                placeholder="e.g. AIDS"
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">HOD Name</label>
              <input
                type="text"
                required
                value={form.hod}
                onChange={(e) => setForm((p) => ({ ...p, hod: e.target.value }))}
                placeholder="e.g. Dr. K. Rao"
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Department</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
