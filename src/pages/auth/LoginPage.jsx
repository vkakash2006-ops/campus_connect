import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, UserCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ROLE_HOME_ROUTES, ROLES } from '../../utils/constants';
import Button from '../../components/common/Button';

const ROLE_OPTIONS = [
  { value: ROLES.ADMIN, label: 'Admin', demoEmail: 'admin@campusconnect.edu' },
  { value: ROLES.FACULTY, label: 'Faculty', demoEmail: 'vikram.rao@campusconnect.edu' },
  { value: ROLES.STUDENT, label: 'Student', demoEmail: 'aarav.sharma@campusconnect.edu' },
];

export default function LoginPage() {
  const { login, loading } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [role, setRole] = useState(ROLES.ADMIN);
  const [email, setEmail] = useState('admin@campusconnect.edu');
  const [password, setPassword] = useState('Campus@123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleRoleSwitch = (nextRole) => {
    setRole(nextRole);
    const match = ROLE_OPTIONS.find((r) => r.value === nextRole);
    if (match) setEmail(match.demoEmail);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email address and password.');
      return;
    }

    try {
      const authenticatedUser = await login({ email, password, role });
      toast.success(`Welcome back, ${authenticatedUser.name}!`);
      navigate(ROLE_HOME_ROUTES[authenticatedUser.role] || '/admin/dashboard', {
        replace: true,
      });
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please check your credentials.');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-7 sm:p-8">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-slate-900">Sign in</h2>
        <p className="text-sm text-slate-500 mt-1">
          Select your role and enter your CampusConnect credentials.
        </p>
      </div>

      {/* Role Selector Tabs */}
      <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl mb-5">
        {ROLE_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => handleRoleSwitch(opt.value)}
            className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              role === opt.value
                ? 'bg-white text-blue-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@campusconnect.edu"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
              required
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-slate-700">Password</label>
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-blue-600 hover:text-blue-700"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <Button type="submit" disabled={loading} className="w-full py-2.5">
          <UserCheck className="w-4 h-4" />
          {loading ? 'Signing in...' : `Sign in as ${ROLE_OPTIONS.find((r) => r.value === role)?.label}`}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-slate-500">
        New student?{' '}
        <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700">
          Create a student account
        </Link>
      </p>
    </div>
  );
}
