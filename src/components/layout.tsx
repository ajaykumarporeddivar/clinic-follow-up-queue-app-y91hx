'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Bell,
  MessageSquare,
  ChevronDown,
  LayoutDashboard,
  ClipboardList,
  FileText,
  Settings,
  Plus,
  ArrowUpRight,
  LogOut,
  User,
  HelpCircle,
  Users,
  Calendar,
  BarChart2,
  ListFilter,
  Search,
} from 'lucide-react';
import { Button, Avatar, Badge } from '@/components/ui';
import { DEMO_USER } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useModal } from '@/hooks/useApp';

// --- Shared Components ---

export function AppHeader() {
  const { openModal } = useModal();
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-zinc-200 bg-white px-4 shadow-sm sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <div className="flex flex-1 items-center justify-end gap-x-4">
        <Button variant="outline" size="sm" className="hidden sm:inline-flex" onClick={() => openModal('newFollowUp')}>
          <Plus size={16} className="mr-1" /> New Follow-up
        </Button>
        <button
          type="button"
          className="relative rounded-full p-1 text-zinc-400 hover:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2"
        >
          <span className="sr-only">View notifications</span>
          <Bell size={20} />
          <Badge variant="warning" className="absolute -top-1 -right-1 h-3 w-3 p-0 flex items-center justify-center text-[8px]">3</Badge>
        </button>
        <div className="relative">
          <button
            type="button"
            className="flex max-w-xs items-center rounded-full bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 lg:rounded-md lg:p-2 lg:hover:bg-zinc-100"
            id="user-menu-button"
            aria-expanded="false"
            aria-haspopup="true"
            onClick={() => { /* Toggle dropdown */}}
          >
            <Avatar size="sm" name={DEMO_USER.avatar} />
            <span className="ml-3 hidden text-sm font-medium text-zinc-700 lg:block">
              <span className="sr-only">Open user menu for </span>{DEMO_USER.name}
            </span>
            <ChevronDown size={16} className="ml-1 hidden text-zinc-400 lg:block" />
          </button>
          {/* Dropdown would go here */}
        </div>
      </div>
    </header>
  );
}

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { icon: <LayoutDashboard size={18} />, label: 'Dashboard', href: '/dashboard' },
  { icon: <ClipboardList size={18} />, label: 'Intake Queue', href: '/dashboard/intake' },
  { icon: <FileText size={18} />, label: 'Client Reports', href: '/dashboard/client-reports' },
  { icon: <Users size={18} />, label: 'Clients', href: '/dashboard/clients' },
  { icon: <Settings size={18} />, label: 'Settings', href: '/dashboard/settings' },
];

export function AppSidebar() {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';

  return (
    <aside className="hidden h-screen w-64 flex-shrink-0 flex-col border-r border-zinc-200 bg-zinc-900 md:flex">
      <div className="flex h-14 items-center border-b border-zinc-800 px-4">
        <Link href="/dashboard" className="flex items-center gap-2 text-xl font-bold text-white">
          <ClipboardList size={24} className="text-emerald-500" />
          Nexus Clinic
        </Link>
      </div>
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        <ul role="list" className="space-y-1">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={cn(
                  'group flex items-center rounded-md p-2 text-sm font-medium',
                  currentPath === item.href
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
                )}
              >
                {item.icon}
                <span className="ml-3">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="border-t border-zinc-800 p-4 text-sm text-zinc-400">
        <div className="flex items-center gap-2">
          <Avatar size="sm" name={DEMO_USER.avatar} />
          <span>{DEMO_USER.name}</span>
        </div>
        <div className="mt-2">
          <p className="text-xs">{DEMO_USER.role}</p>
          <p className="text-xs">Plan: {DEMO_USER.plan}</p>
        </div>
        <Button variant="ghost" size="sm" className="mt-4 w-full justify-start text-zinc-300 hover:bg-zinc-800 hover:text-white">
          <LogOut size={16} className="mr-2" /> Sign out
        </Button>
      </div>
    </aside>
  );
}

export function DemoBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 text-zinc-100 text-xs px-4 py-2 flex justify-between items-center">
      <span className="flex items-center gap-2">
        <span role="img" aria-label="lightning-bolt">⚡</span> Demo Mode — Clinic Follow-up Queue
      </span>
      <Link href="/" className="text-zinc-400 hover:text-zinc-200">
        Learn more <ArrowUpRight size={12} className="inline-block ml-1" />
      </Link>
    </div>
  );
}