import { useMemo, useState } from 'react';
import { Check, X, Download, History, ClipboardCheck } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { DEPARTMENTS } from '../../utils/constants';
import { INITIAL_STUDENTS } from '../../utils/mockData';
import { exportToCsv, formatDate } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';

const SUBJECTS_BY_DEPT = {
  CSE: ['Distributed Systems', 'Cloud Computing', 'Compiler Design'],
  ECE: ['VLSI Design', 'Signal Processing', 'Embedded Systems'],
  IT: ['Database Management Systems', 'Web Engineering', 'Computer Networks'],
  MECH: ['Thermodynamics II', 'Fluid Mechanics', 'CAD/CAM'],
  CIVIL: ['Structural Analysis', 'Geotechnical Eng.', 'Surveying'],
  MBA: ['Financial Analytics', 'Strategic Management', 'Marketing'],
};

const INITIAL_HISTORY = [
  { id: 'ATT-101', date: '2026-12-24', department: 'CSE', className: 'Sem 6 - Sec A', subject: 'Distributed Systems', present: 58, absent: 4 },
  { id: 'ATT-102', date: '2026-12-23', department: 'ECE', className: 'Sem 6 - Sec B', subject: 'VLSI Design', present: 52, absent: 6 },
  { id: 'ATT-103', date: '2026-12-22', department: 'IT', className: 'Sem 4 - Sec A', subject: 'Database Management Systems', present: 60, absent: 4 },
];

export default function AttendancePage() {
  const toast = useToast();
  const [tab, setTab] = useState('mark');
  const [department, setDepartment] = useState('CSE');
  const [className, setClassName] = useState('Sem 6 - Sec A');
  const [subject, setSubject] = useState('Distributed Systems');
  const [date, setDate] = useState('2026-12-26');
  const [history, setHistory] = useState(INITIAL_HISTORY);

  const studentsInScope = useMemo(() => {
    const list = INITIAL_STUDENTS.filter((s) => s.department === department);
    return list.length > 0 ? list : INITIAL_STUDENTS.slice(0, 6);
  }, [department]);

  const [attendanceMap, setAttendanceMap] = useState(() => {
    const map = {};
    INITIAL_STUDENTS.forEach((s) => {
      map[s.id] = 'Present';
    });
    return map;
  });

  const handleDeptChange = (nextDept) => {
    setDepartment(nextDept);
    const subs = SUBJECTS_BY_DEPT[nextDept] || ['Core Subject'];
    setSubject(subs[0]);
  };

  const setStatus = (studentId, status) => {
    setAttendanceMap((prev) => ({ ...prev, [studentId]: status }));
  };

  const markAllPresent = () => {
    const updated = { ...attendanceMap };
    studentsInScope.forEach((s) => {
      updated[s.id] = 'Present';
    });
    setAttendanceMap(updated);
    toast.info('All listed students marked Present.');
  };

  const handleSubmitAttendance = () => {
    const presentCount = studentsInScope.filter((s) => attendanceMap[s.id] !== 'Absent').length;
    const absentCount = studentsInScope.length - presentCount;

    const record = {
      id: `ATT-${Date.now().toString().slice(-4)}`,
      date,
      department,
      className,
      subject,
      present: presentCount,
      absent: absentCount,
    };
    setHistory((prev) => [record, ...prev]);
    toast.success(`Attendance submitted for ${subject} (${presentCount} Present, ${absentCount} Absent).`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Attendance Management
          </h2>
          <p className="text-sm text-slate-500">
            Mark daily class attendance, review submission history, and export reports.
          </p>
        </div>
        <div className="inline-flex bg-white border border-slate-200 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setTab('mark')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              tab === 'mark' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            Mark Attendance
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              tab === 'history' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            History &amp; Reports
          </button>
        </div>
      </div>

      {tab === 'mark' ? (
        <Card>
          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
              <select
                value={department}
                onChange={(e) => handleDeptChange(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.code}>
                    {d.code} – {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Class</label>
              <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="Sem 6 - Sec A">Sem 6 - Sec A</option>
                <option value="Sem 6 - Sec B">Sem 6 - Sec B</option>
                <option value="Sem 4 - Sec A">Sem 4 - Sec A</option>
                <option value="Sem 2 - Sec A">Sem 2 - Sec A</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              >
                {(SUBJECTS_BY_DEPT[department] || []).map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          {/* Student List */}
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-slate-500">
              {studentsInScope.length} Students Listed
            </p>
            <Button size="sm" variant="secondary" onClick={markAllPresent}>
              Mark All Present
            </Button>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                  <th className="py-3 px-4">Roll No</th>
                  <th className="py-3 px-4">Student Name</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Mark</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {studentsInScope.map((student) => {
                  const status = attendanceMap[student.id] || 'Present';
                  return (
                    <tr key={student.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-semibold text-slate-700">
                        {student.rollNumber}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900">{student.name}</td>
                      <td className="py-3 px-4">
                        <Badge>{status}</Badge>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => setStatus(student.id, 'Present')}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                              status === 'Present'
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            Present
                          </button>
                          <button
                            type="button"
                            onClick={() => setStatus(student.id, 'Absent')}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                              status === 'Absent'
                                ? 'bg-rose-600 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-700'
                            }`}
                          >
                            <X className="w-3.5 h-3.5" />
                            Absent
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end mt-5">
            <Button onClick={handleSubmitAttendance}>Submit Attendance</Button>
          </div>
        </Card>
      ) : (
        <Card
          title="Attendance Submission History"
          subtitle="Recent class attendance logs & reports"
          action={
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                exportToCsv('attendance_history.csv', history);
                toast.success('Attendance report exported.');
              }}
            >
              <Download className="w-3.5 h-3.5" />
              Export Report
            </Button>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500 bg-slate-50">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Class</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Present</th>
                  <th className="py-3 px-4">Absent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {history.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/30">
                    <td className="py-3 px-4 font-medium text-slate-800">
                      {formatDate(item.date)}
                    </td>
                    <td className="py-3 px-4">{item.department}</td>
                    <td className="py-3 px-4">{item.className}</td>
                    <td className="py-3 px-4 font-medium text-slate-900">{item.subject}</td>
                    <td className="py-3 px-4 font-semibold text-emerald-600">{item.present}</td>
                    <td className="py-3 px-4 font-semibold text-rose-600">{item.absent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
