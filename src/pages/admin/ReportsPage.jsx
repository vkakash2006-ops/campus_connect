import { Download } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import AcademicPerformanceChart from '../../components/charts/AcademicPerformanceChart';
import AttendanceBarChart from '../../components/charts/AttendanceBarChart';
import { ACADEMIC_PERFORMANCE_DATA, DAILY_ATTENDANCE_DATA } from '../../utils/mockData';
import { exportToCsv } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';

export default function ReportsPage() {
  const toast = useToast();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Analytics &amp; Reports</h2>
          <p className="text-sm text-slate-500">
            Export semester-wise academic performance and daily attendance datasets.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              exportToCsv('academic_performance.csv', ACADEMIC_PERFORMANCE_DATA);
              toast.success('Academic report exported.');
            }}
          >
            <Download className="w-4 h-4" />
            Academic CSV
          </Button>
          <Button
            onClick={() => {
              exportToCsv('daily_attendance.csv', DAILY_ATTENDANCE_DATA);
              toast.success('Attendance report exported.');
            }}
          >
            <Download className="w-4 h-4" />
            Attendance CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Semester Performance Trend" subtitle="Average CGPA progression">
          <AcademicPerformanceChart data={ACADEMIC_PERFORMANCE_DATA} />
        </Card>
        <Card title="Weekly Attendance Summary" subtitle="Present vs Absent headcount">
          <AttendanceBarChart data={DAILY_ATTENDANCE_DATA} />
        </Card>
      </div>
    </div>
  );
}
