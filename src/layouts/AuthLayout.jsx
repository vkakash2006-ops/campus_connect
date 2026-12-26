import { Outlet } from 'react-router-dom';
import { GraduationCap, ShieldCheck, BarChart3, CalendarCheck } from 'lucide-react';

export default function AuthLayout() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-50">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white p-12 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-400/20 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white text-blue-600 flex items-center justify-center font-extrabold text-xl shadow-md">
            CC
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl tracking-tight">CampusConnect</h1>
            <p className="text-blue-100 text-xs font-medium uppercase tracking-widest">
              College Management Platform
            </p>
          </div>
        </div>

        <div className="relative z-10 space-y-6 max-w-md">
          <h2 className="font-display text-3xl font-bold leading-tight">
            Unified academic operations for students, faculty &amp; administration.
          </h2>
          <p className="text-blue-100 text-sm leading-relaxed">
            Manage attendance, academic performance, timetables, campus events, and student
            support from one modern, role-aware workspace.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3.5">
              <GraduationCap className="w-5 h-5 text-blue-200 mb-1.5" />
              <p className="text-sm font-semibold">Student Portal</p>
              <p className="text-xs text-blue-100/80">Grades, schedules &amp; library</p>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3.5">
              <CalendarCheck className="w-5 h-5 text-blue-200 mb-1.5" />
              <p className="text-sm font-semibold">Smart Attendance</p>
              <p className="text-xs text-blue-100/80">Real-time class tracking</p>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3.5">
              <BarChart3 className="w-5 h-5 text-blue-200 mb-1.5" />
              <p className="text-sm font-semibold">Live Analytics</p>
              <p className="text-xs text-blue-100/80">Department &amp; exam insights</p>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3.5">
              <ShieldCheck className="w-5 h-5 text-blue-200 mb-1.5" />
              <p className="text-sm font-semibold">Role-Based Access</p>
              <p className="text-xs text-blue-100/80">Admin, Faculty &amp; Student</p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-blue-200">
          &copy; {new Date().getFullYear()} CampusConnect. All rights reserved.
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2.5 mb-8 justify-center">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
              CC
            </div>
            <span className="font-display font-bold text-xl text-slate-900">
              CampusConnect
            </span>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
