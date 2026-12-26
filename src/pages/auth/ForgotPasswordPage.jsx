import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';

export default function ForgotPasswordPage() {
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    toast.success('Password reset instructions sent to your email.');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-7 sm:p-8">
      {submitted ? (
        <div className="text-center space-y-4 py-2">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">Check your inbox</h2>
          <p className="text-sm text-slate-500">
            We sent a password reset link to <strong className="text-slate-700">{email}</strong>.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <Link
              to="/reset-password"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
            >
              Continue to Reset Password
            </Link>
            <Link
              to="/login"
              className="text-xs font-medium text-slate-500 hover:text-slate-800 py-1.5"
            >
              Back to Sign in
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold text-slate-900">Forgot Password</h2>
            <p className="text-sm text-slate-500 mt-1">
              Enter your registered college email to receive a reset link.
            </p>
          </div>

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
                  required
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
                />
              </div>
            </div>

            <Button type="submit" className="w-full py-2.5">
              Send Reset Link
            </Button>
          </form>

          <Link
            to="/login"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Sign in
          </Link>
        </>
      )}
    </div>
  );
}
