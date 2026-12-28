import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_COMPLAINTS,
  INITIAL_DEPARTMENTS,
  INITIAL_USERS,
} from '../data/seedData';
import { formatFileSize, formatShortDate } from '../utils/formatters';

const STORAGE_KEY = 'sgr_demo_data_v1';

const loadInitialState = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.complaints && parsed.departments && parsed.categories && parsed.users) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors and fall back to seed data
  }
  return {
    users: INITIAL_USERS,
    departments: INITIAL_DEPARTMENTS,
    categories: INITIAL_CATEGORIES,
    complaints: INITIAL_COMPLAINTS,
  };
};

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [state]);

  const getDepartmentById = useCallback(
    (id) => state.departments.find((dept) => dept.id === Number(id)) || null,
    [state.departments],
  );

  const getCategoryById = useCallback(
    (id) => state.categories.find((cat) => cat.id === Number(id)) || null,
    [state.categories],
  );

  const registerCitizen = useCallback(({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = state.users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return { error: 'An account with this email already exists.' };
    }
    const nextId = Math.max(0, ...state.users.map((u) => u.id)) + 1;
    const newUser = {
      id: nextId,
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'CITIZEN',
      departmentId: null,
    };
    setState((prev) => ({ ...prev, users: [...prev.users, newUser] }));
    return { user: newUser };
  }, [state.users]);

  const authenticate = useCallback((email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const match = state.users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password,
    );
    return match || null;
  }, [state.users]);

  const updateUserRecord = useCallback((userId, { name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const taken = state.users.some(
      (u) => u.id !== userId && u.email.toLowerCase() === normalizedEmail,
    );
    if (taken) {
      return { error: 'That email is already used by another account.' };
    }
    let updatedUser = null;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id !== userId) return u;
        updatedUser = {
          ...u,
          name: name.trim(),
          email: normalizedEmail,
          password: password ? password : u.password,
        };
        return updatedUser;
      }),
    }));
    return { user: updatedUser };
  }, [state.users]);

  const createComplaint = useCallback(({ title, description, categoryId, location, file, citizen }) => {
    const category = state.categories.find((c) => c.id === Number(categoryId));
    const department = category
      ? state.departments.find((d) => d.id === category.departmentId)
      : state.departments[0];
    const nextId = Math.max(4475, ...state.complaints.map((c) => c.id)) + 1;
    const today = new Date();
    const ext = file.name.includes('.')
      ? file.name.substring(file.name.lastIndexOf('.') + 1).toUpperCase()
      : 'FILE';

    const newComplaint = {
      id: nextId,
      title: title.trim(),
      description: description.trim(),
      officerSummary: description.trim(),
      citizenId: citizen.id,
      citizenName: citizen.name,
      categoryId: category ? category.id : state.categories[0].id,
      departmentId: department ? department.id : state.departments[0].id,
      location: location.trim(),
      status: 'SUBMITTED',
      filedDate: today.toISOString().slice(0, 10),
      daysOpen: 0,
      documents: [
        {
          name: file.name,
          type: ext,
          size: formatFileSize(file.size),
        },
      ],
      history: [
        {
          id: `h-${nextId}-1`,
          status: 'SUBMITTED',
          date: formatShortDate(today),
          body: `Filed and routed automatically to ${department ? department.name : 'assigned department'}.`,
          remarks: '',
        },
      ],
      escalation: null,
    };

    setState((prev) => ({
      ...prev,
      complaints: [newComplaint, ...prev.complaints],
    }));
    return { complaint: newComplaint, department };
  }, [state.categories, state.complaints, state.departments]);

  const updateComplaintStatus = useCallback((complaintId, newStatus, remarks, actorName) => {
    const numericId = Number(complaintId);
    const today = formatShortDate();
    const statusLabel = newStatus.replace(/_/g, ' ').toLowerCase();
    setState((prev) => ({
      ...prev,
      complaints: prev.complaints.map((c) => {
        if (c.id !== numericId) return c;
        const entry = {
          id: `h-${numericId}-${c.history.length + 1}`,
          status: newStatus,
          date: today,
          body: `Status updated to ${statusLabel} by ${actorName}.`,
          remarks: remarks.trim(),
        };
        return {
          ...c,
          status: newStatus,
          history: [...c.history, entry],
        };
      }),
    }));
  }, []);

  const escalateComplaint = useCallback((complaintId, reason, adminName) => {
    const numericId = Number(complaintId);
    const today = formatShortDate();
    setState((prev) => ({
      ...prev,
      complaints: prev.complaints.map((c) => {
        if (c.id !== numericId) return c;
        const entry = {
          id: `h-${numericId}-${c.history.length + 1}`,
          status: 'ESCALATED',
          date: today,
          body: `Escalated by ${adminName}.`,
          remarks: reason.trim(),
        };
        return {
          ...c,
          status: 'ESCALATED',
          escalation: {
            reason: reason.trim(),
            escalatedBy: adminName,
            escalatedAt: today,
          },
          history: [...c.history, entry],
        };
      }),
    }));
  }, []);

  const saveDepartment = useCallback(({ id, name, slaDays }) => {
    const cleanName = name.trim();
    const duplicate = state.departments.some(
      (d) => d.id !== id && d.name.toLowerCase() === cleanName.toLowerCase(),
    );
    if (duplicate) {
      return { error: 'A department with this name already exists.' };
    }
    const parsedSla = Math.max(1, Number(slaDays) || 7);
    if (id) {
      setState((prev) => ({
        ...prev,
        departments: prev.departments.map((d) =>
          d.id === id ? { ...d, name: cleanName, shortName: cleanName.split(' ')[0], slaDays: parsedSla } : d,
        ),
      }));
    } else {
      const nextId = Math.max(0, ...state.departments.map((d) => d.id)) + 1;
      const code = cleanName.toLowerCase().split(/\s+/)[0].replace(/[^a-z0-9]/g, '');
      setState((prev) => ({
        ...prev,
        departments: [
          ...prev.departments,
          { id: nextId, name: cleanName, code, shortName: cleanName.split(' ')[0], slaDays: parsedSla },
        ],
      }));
    }
    return { ok: true };
  }, [state.departments]);

  const saveCategory = useCallback(({ id, name, departmentId }) => {
    const cleanName = name.trim();
    const duplicate = state.categories.some(
      (c) => c.id !== id && c.name.toLowerCase() === cleanName.toLowerCase(),
    );
    if (duplicate) {
      return { error: 'A category with this name already exists.' };
    }
    const deptId = Number(departmentId);
    if (id) {
      setState((prev) => ({
        ...prev,
        categories: prev.categories.map((c) =>
          c.id === id ? { ...c, name: cleanName, departmentId: deptId } : c,
        ),
      }));
    } else {
      const nextId = Math.max(0, ...state.categories.map((c) => c.id)) + 1;
      setState((prev) => ({
        ...prev,
        categories: [...prev.categories, { id: nextId, name: cleanName, departmentId: deptId }],
      }));
    }
    return { ok: true };
  }, [state.categories]);

  return (
    <DataContext.Provider
      value={{
        users: state.users,
        departments: state.departments,
        categories: state.categories,
        complaints: state.complaints,
        getDepartmentById,
        getCategoryById,
        registerCitizen,
        authenticate,
        updateUserRecord,
        createComplaint,
        updateComplaintStatus,
        escalateComplaint,
        saveDepartment,
        saveCategory,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
