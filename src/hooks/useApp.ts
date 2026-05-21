'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  // State to store our value
  // Pass initial state function to useState so logic is only executed once
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      // Get from local storage by key
      const item = window.localStorage.getItem(key);
      // Parse stored json or if none return initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // If error, return initialValue
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  // useEffect to update local storage when the state changes
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(storedValue));
      }
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export function useFilter<T extends Record<string, unknown>>(
  items: T[],
  fields: (keyof T)[]
): {
  filtered: T[];
  search: string;
  setSearch: (s: string) => void;
  status: string;
  setStatus: (s: string) => void;
  dateRange: string;
  setDateRange: (s: string) => void;
  sortBy: keyof T | '';
  setSortBy: (s: keyof T | '') => void;
  sortDir: 'asc' | 'desc';
  setSortDir: (s: 'asc' | 'desc') => void;
} {
  const [search, setSearch] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [dateRange, setDateRange] = useState<string>('');
  const [sortBy, setSortBy] = useState<keyof T | ''>('');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const filtered = items.filter((item) => {
    const matchesSearch = fields.some((field) =>
      String(item[field]).toLowerCase().includes(search.toLowerCase())
    );

    const matchesStatus = status === '' || (item.status && String(item.status).toLowerCase() === status.toLowerCase());

    const matchesDateRange = (() => {
      if (dateRange === '') return true;
      if (!item.dueDate || typeof item.dueDate !== 'string') return false;

      const itemDate = new Date(item.dueDate);
      const now = new Date();
      now.setHours(0, 0, 0, 0); // Normalize 'now' to start of day

      if (dateRange === 'today') {
        const todayStart = new Date(now);
        return itemDate >= todayStart && itemDate < new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);
      }
      if (dateRange === 'overdue') {
        return itemDate < now && String(item.status).toLowerCase() !== 'completed' && String(item.status).toLowerCase() !== 'archived';
      }
      if (dateRange === 'past-7-days') {
        const sevenDaysAgo = new Date(now);
        sevenDaysAgo.setDate(now.getDate() - 7);
        return itemDate >= sevenDaysAgo && itemDate <= new Date();
      }
      if (dateRange === 'next-7-days') {
        const sevenDaysFromNow = new Date(now);
        sevenDaysFromNow.setDate(now.getDate() + 7);
        return itemDate >= now && itemDate <= sevenDaysFromNow;
      }
      return true;
    })();

    return matchesSearch && matchesStatus && matchesDateRange;
  }).sort((a, b) => {
    if (!sortBy) return 0;

    const aValue = String(a[sortBy]).toLowerCase();
    const bValue = String(b[sortBy]).toLowerCase();

    if (sortDir === 'asc') {
      return aValue.localeCompare(bValue);
    } else {
      return bValue.localeCompare(aValue);
    }
  });

  return {
    filtered,
    search,
    setSearch,
    status,
    setStatus,
    dateRange,
    setDateRange,
    sortBy,
    setSortBy,
    sortDir,
    setSortDir,
  };
}

export function useModal<T = unknown>(): {
  isOpen: boolean;
  open: (item?: T) => void;
  close: () => void;
  activeItem: T | null;
} {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeItem, setActiveItem] = useState<T | null>(null);

  const open = useCallback((item?: T) => {
    setActiveItem(item || null);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setActiveItem(null);
  }, []);

  return { isOpen, open, close, activeItem };
}

export function useDemoToast(): {
  message: string;
  type: 'success' | 'error' | 'info';
  visible: boolean;
  show: (msg: string, type?: 'success' | 'error' | 'info') => void;
} {
  const [message, setMessage] = useState<string>('');
  const [type, setType] = useState<'success' | 'error' | 'info'>('info');
  const [visible, setVisible] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const show = useCallback((msg: string, t: 'success' | 'error' | 'info' = 'info') => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setMessage(msg);
    setType(t);
    setVisible(true);
    timerRef.current = setTimeout(() => {
      setVisible(false);
      setMessage('');
      timerRef.current = null;
    }, 2500);
  }, []);

  // Clear timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { message, type, visible, show };
}