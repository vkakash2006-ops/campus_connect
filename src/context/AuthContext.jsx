import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ROLES } from '../utils/constants';

const AuthContext = createContext(null);

const STORAGE_KEY_USER = 'campusconnect_user';
const STORAGE_KEY_TOKEN = 'campusconnect_token';

const DEMO_USERS = {
  [ROLES.ADMIN]: {
    id: 'ADM-1001',
    name: 'Dr. Eleanor Vance',
    email: 'admin@campusconnect.edu',
    role: ROLES.ADMIN,
    department: 'Administration',
    designation: 'Dean of Academics',
    phone: '+1 (555) 234-8890',
  },
  [ROLES.STUDENT]: {
    id: 'STU-2024-042',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@campusconnect.edu',
    role: ROLES.STUDENT,
    department: 'Computer Science & Engineering',
    semester: 'Semester 6',
    rollNumber: 'CSE-24-042',
    cgpa: '8.92',
    phone: '+1 (555) 482-1190',
  },
  [ROLES.FACULTY]: {
    id: 'FAC-308',
    name: 'Prof. Vikramaditya Rao',
    email: 'vikram.rao@campusconnect.edu',
    role: ROLES.FACULTY,
    department: 'Computer Science & Engineering',
    designation: 'Associate Professor',
    specialization: 'Distributed Systems & AI',
    phone: '+1 (555) 391-7721',
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY_TOKEN) || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleUnauthorized = () => {
      setUser(null);
      setToken(null);
      localStorage.removeItem(STORAGE_KEY_USER);
      localStorage.removeItem(STORAGE_KEY_TOKEN);
    };
    window.addEventListener('campusconnect:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('campusconnect:unauthorized', handleUnauthorized);
  }, []);

  /**
   * Role-based login handler.
   * Uses API integration placeholder structure; falls back to demo role profiles
   * while backend endpoints are under development.
   */
  const login = useCallback(async ({ email, password, role }) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      if (!email || !password) {
        throw new Error('Email and password are required.');
      }

      const selectedRole = role || ROLES.ADMIN;
      const baseProfile = DEMO_USERS[selectedRole] || DEMO_USERS[ROLES.ADMIN];
      const authenticatedUser = {
        ...baseProfile,
        email: email.trim(),
      };
      const demoToken = `cc_demo_${selectedRole}_${Date.now()}`;

      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(authenticatedUser));
      localStorage.setItem(STORAGE_KEY_TOKEN, demoToken);
      setUser(authenticatedUser);
      setToken(demoToken);
      return authenticatedUser;
    } finally {
      setLoading(false);
    }
  }, []);

  const registerStudent = useCallback(async (payload) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const newUser = {
        id: `STU-2026-${Math.floor(100 + Math.random() * 899)}`,
        name: payload.fullName,
        email: payload.email,
        role: ROLES.STUDENT,
        department: payload.department,
        semester: payload.semester || 'Semester 1',
        rollNumber: payload.rollNumber || `NEW-${Math.floor(100 + Math.random() * 899)}`,
        cgpa: 'N/A',
        phone: payload.phone || '',
      };
      return newUser;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY_USER);
    localStorage.removeItem(STORAGE_KEY_TOKEN);
    setUser(null);
    setToken(null);
  }, []);

  const updateProfile = useCallback((updates) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        login,
        registerStudent,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
