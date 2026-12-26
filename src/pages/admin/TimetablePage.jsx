import { useState } from 'react';
import { Clock } from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { EXAM_TIMETABLE, TIMETABLE_SLOTS } from '../../utils/mockData';
import { formatDate } from '../../utils/helpers';

export default function TimetablePage() {
  const [tab, setTab] = useState('classes');

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Timetable &amp; Exams</h2>
          <p className="text-sm text-slate-500">
            Weekly lecture schedules and upcoming examination dates.
          </p>
        </div>
        <div className="inline-flex bg-white border border-slate-200 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setTab('classes')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              tab === 'classes' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Class Timetable
          </button>
          <button
            type="button"
            onClick={() => setTab('exams')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              tab === 'exams' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Exam Schedule
          </button>
        </div>
      </div>

      {tab === 'classes' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TIMETABLE_SLOTS.map((dayItem) => (
            <Card key={dayItem.day} title={dayItem.day}>
              <div className="space-y-2.5">
                {dayItem.slots.map((slot, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs"
                  >
                    <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span className="font-medium text-slate-800">{slot}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card title="Mid-Semester Examination Timetable" subtitle="Academic Term 2026–27">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500 bg-slate-50">
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Time</th>
                  <th className="py-3 px-4">Room</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {EXAM_TIMETABLE.map((ex) => (
                  <tr key={ex.code} className="hover:bg-blue-50/30">
                    <td className="py-3 px-4 font-semibold text-blue-600">{ex.code}</td>
                    <td className="py-3 px-4 font-medium text-slate-900">{ex.subject}</td>
                    <td className="py-3 px-4 text-slate-600">{formatDate(ex.date)}</td>
                    <td className="py-3 px-4 text-slate-600">{ex.time}</td>
                    <td className="py-3 px-4">
                      <Badge variant="In Progress">{ex.room}</Badge>
                    </td>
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
