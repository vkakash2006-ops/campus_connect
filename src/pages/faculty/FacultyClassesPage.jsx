import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import SearchInput from '../../components/common/SearchInput';
import Badge from '../../components/common/Badge';
import { INITIAL_CLASSES, INITIAL_STUDENTS } from '../../utils/mockData';

export default function FacultyClassesPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filteredStudents = INITIAL_STUDENTS.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNumber.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: 'rollNumber', label: 'Roll No', sortable: true },
    { key: 'name', label: 'Student Name', sortable: true },
    { key: 'department', label: 'Dept', sortable: true },
    { key: 'attendance', label: 'Attendance', sortable: true },
    { key: 'cgpa', label: 'CGPA', sortable: true },
    { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Assigned Classes &amp; Students
          </h2>
          <p className="text-sm text-slate-500">
            View your assigned subjects, student rosters, and attendance standings.
          </p>
        </div>
        <Button onClick={() => navigate('/attendance')}>Mark Attendance</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {INITIAL_CLASSES.slice(0, 3).map((cls) => (
          <Card key={cls.id}>
            <span className="text-xs font-bold text-blue-600">{cls.code}</span>
            <h3 className="text-base font-bold text-slate-900 mt-1">{cls.subject}</h3>
            <p className="text-xs text-slate-500 mt-1">{cls.name}</p>
            <p className="text-xs text-slate-500 mt-1">{cls.schedule}</p>
          </Card>
        ))}
      </div>

      <Card title="Student Roster">
        <div className="mb-4">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Filter students..."
            className="sm:w-72"
          />
        </div>
        <DataTable columns={columns} data={filteredStudents} pageSize={6} />
      </Card>
    </div>
  );
}
