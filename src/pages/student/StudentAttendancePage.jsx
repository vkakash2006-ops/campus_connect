import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const MY_ATTENDANCE_RECORDS = [
  { code: 'CS-601', subject: 'Distributed Systems', attended: 34, total: 36, pct: 94, status: 'Active' },
  { code: 'CS-602', subject: 'Cloud Computing', attended: 30, total: 34, pct: 88, status: 'Active' },
  { code: 'CS-603', subject: 'Compiler Design', attended: 29, total: 32, pct: 91, status: 'Active' },
  { code: 'CS-604', subject: 'Artificial Intelligence', attended: 28, total: 30, pct: 93, status: 'Active' },
];

export default function StudentAttendancePage() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">My Attendance</h2>
        <p className="text-sm text-slate-500">
          Your personal subject-wise attendance summary for the current semester.
        </p>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500 bg-slate-50">
                <th className="py-3 px-4">Code</th>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4">Classes Attended</th>
                <th className="py-3 px-4">Percentage</th>
                <th className="py-3 px-4">Standing</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MY_ATTENDANCE_RECORDS.map((row) => (
                <tr key={row.code} className="hover:bg-blue-50/30">
                  <td className="py-3.5 px-4 font-semibold text-blue-600">{row.code}</td>
                  <td className="py-3.5 px-4 font-medium text-slate-900">{row.subject}</td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {row.attended} / {row.total}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">{row.pct}%</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={row.pct >= 75 ? 'Active' : 'Warning'}>
                      {row.pct >= 75 ? 'Eligible' : 'Low'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
