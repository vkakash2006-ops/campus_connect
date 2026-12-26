import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { ROLE_HOME_ROUTES, ROLES } from './utils/constants';
import ProtectedRoute from './routes/ProtectedRoute';

import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminStudentsPage from './pages/admin/AdminStudentsPage';
import AdminFacultyPage from './pages/admin/AdminFacultyPage';
import AdminDepartmentsPage from './pages/admin/AdminDepartmentsPage';
import AdminClassesPage from './pages/admin/AdminClassesPage';
import TimetablePage from './pages/admin/TimetablePage';
import LibraryPage from './pages/admin/LibraryPage';
import MessagesPage from './pages/admin/MessagesPage';
import ReportsPage from './pages/admin/ReportsPage';
import AccountPage from './pages/admin/AccountPage';
import SettingsPage from './pages/admin/SettingsPage';
import HelpPage from './pages/admin/HelpPage';

import StudentDashboard from './pages/student/StudentDashboard';
import StudentAttendancePage from './pages/student/StudentAttendancePage';

import FacultyDashboard from './pages/faculty/FacultyDashboard';
import FacultyClassesPage from './pages/faculty/FacultyClassesPage';

import AttendancePage from './pages/attendance/AttendancePage';
import EventsPage from './pages/events/EventsPage';
import ComplaintsPage from './pages/complaints/ComplaintsPage';

function RootRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }
  return <Navigate to={ROLE_HOME_ROUTES[user.role] || '/login'} replace />;
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<RootRedirect />} />

            {/* Public Authentication Routes */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/students" element={<AdminStudentsPage />} />
                <Route path="/admin/faculty" element={<AdminFacultyPage />} />
                <Route path="/admin/departments" element={<AdminDepartmentsPage />} />
                <Route path="/admin/classes" element={<AdminClassesPage />} />
                <Route path="/admin/timetable" element={<TimetablePage />} />
                <Route path="/admin/library" element={<LibraryPage />} />
                <Route path="/admin/messages" element={<MessagesPage />} />
                <Route path="/admin/reports" element={<ReportsPage />} />
                <Route path="/admin/account" element={<AccountPage />} />
                <Route path="/admin/settings" element={<SettingsPage />} />
                <Route path="/admin/help" element={<HelpPage />} />
              </Route>
            </Route>

            {/* Student Routes */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.STUDENT]} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/attendance" element={<StudentAttendancePage />} />
                <Route path="/student/timetable" element={<TimetablePage />} />
                <Route path="/student/library" element={<LibraryPage />} />
                <Route path="/student/messages" element={<MessagesPage />} />
                <Route path="/student/account" element={<AccountPage />} />
              </Route>
            </Route>

            {/* Faculty Routes */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.FACULTY]} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
                <Route path="/faculty/classes" element={<FacultyClassesPage />} />
                <Route path="/faculty/timetable" element={<TimetablePage />} />
                <Route path="/faculty/messages" element={<MessagesPage />} />
                <Route path="/faculty/account" element={<AccountPage />} />
              </Route>
            </Route>

            {/* Shared Role-Protected Modules */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.FACULTY]} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/attendance" element={<AttendancePage />} />
              </Route>
            </Route>

            <Route
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT]} />
              }
            >
              <Route element={<DashboardLayout />}>
                <Route path="/events" element={<EventsPage />} />
                <Route path="/complaints" element={<ComplaintsPage />} />
              </Route>
            </Route>

            <Route path="*" element={<RootRedirect />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}
