'use client';

import { AppSidebar } from '@/components/layout';
import { ClipboardList, LayoutDashboard, FileText, Settings } from 'lucide-react';
import type { ReactNode } from 'react';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { icon: <ClipboardList size={16} />, label: 'New Follow-up', href: '/dashboard/intake' },
  { icon: <LayoutDashboard size={16} />, label: 'Queue Dashboard', href: '/dashboard/queue-dashboard' },
  { icon: <FileText size={16} />, label: 'Client Reports', href: '/dashboard/client-reports' },
  { icon: <Settings size={16} />, label: 'Settings', href: '/dashboard/settings' },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="flex min-h-screen bg-zinc-50">
      <AppSidebar items={navItems} projectName="Clinic Follow-up Queue" />
      <div className="flex-1 ml-64 flex flex-col min-h-full">
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}