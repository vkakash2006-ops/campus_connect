import Card from '../../components/common/Card';

const FAQS = [
  {
    q: 'How do I connect CampusConnect to the MySQL backend?',
    a: 'Set VITE_API_BASE_URL in your .env file to point to the backend API server. All Axios services in src/services/ are pre-structured for seamless integration.',
  },
  {
    q: 'How are role permissions enforced?',
    a: 'ProtectedRoute checks the authenticated user role (Admin, Faculty, or Student) and restricts access to unauthorized routes automatically.',
  },
  {
    q: 'Can faculty edit attendance after submission?',
    a: 'Faculty can mark and review attendance for their assigned classes from the Attendance Management interface.',
  },
];

export default function HelpPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Help &amp; Support</h2>
        <p className="text-sm text-slate-500">
          Quick documentation and answers for CampusConnect users.
        </p>
      </div>

      <Card title="Frequently Asked Questions">
        <div className="space-y-4">
          {FAQS.map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="text-sm font-semibold text-slate-900">{item.q}</h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
