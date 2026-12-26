import { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';

export default function SettingsPage() {
  const toast = useToast();
  const [collegeName, setCollegeName] = useState('CampusConnect Institute of Technology');
  const [academicYear, setAcademicYear] = useState('2026 – 2027');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [attendanceThreshold, setAttendanceThreshold] = useState('75');

  const handleSave = (e) => {
    e.preventDefault();
    toast.success('Platform settings saved.');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">System Settings</h2>
        <p className="text-sm text-slate-500">
          Configure academic term defaults and campus notification rules.
        </p>
      </div>

      <Card>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Institution Name
            </label>
            <input
              type="text"
              value={collegeName}
              onChange={(e) => setCollegeName(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Active Academic Year
              </label>
              <input
                type="text"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Min Attendance Threshold (%)
              </label>
              <input
                type="number"
                value={attendanceThreshold}
                onChange={(e) => setAttendanceThreshold(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-slate-800">Automated Email Alerts</p>
              <p className="text-xs text-slate-500">
                Notify students when attendance drops below threshold
              </p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="w-4 h-4 accent-blue-600"
            />
          </label>

          <div className="flex justify-end pt-2">
            <Button type="submit">Save Configuration</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
