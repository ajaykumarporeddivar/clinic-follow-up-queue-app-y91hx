'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  STATS,
  MOCK_FOLLOW_UP_ENTRIES,
  RECENT_ACTIVITY,
  DEMO_USER,
  CHART_DATA,
} from '@/lib/data';
import { formatDate, formatCurrency } from '@/lib/utils'; // Assumed to exist as per prompt
import {
  StatCard,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Avatar,
  Table,
  TableHead,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Input,
} from '@/components/ui';
import { AppHeader } from '@/components/layout'; // Assumed to exist as per prompt
import { BarChart, Sparkline } from '@/components/charts'; // Assumed to exist as per prompt
import { Search, Download, ClipboardList, Archive, FileText, ArrowUpRight } from 'lucide-react';
import type { FollowUpEntry } from '@/lib/types';

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedFollowUpId, setSelectedFollowUpId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Mock sparkline data for KPI cards (since STATS doesn't contain it)
  const sparklineTotal = [10, 12, 15, 13, 16, 18, 20];
  const sparklineOverdue = [2, 3, 4, 3, 5, 4, 6];
  const sparklineDueToday = [1, 2, 1, 3, 2, 1, 2];
  const sparklineCompleted = [5, 6, 7, 8, 7, 9, 10];

  const filteredFollowUps = MOCK_FOLLOW_UP_ENTRIES.filter(entry =>
    entry.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.primaryNeed.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadgeVariant = (status: FollowUpEntry['status']) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'in_progress':
        return 'info';
      case 'archived':
        return 'muted';
      default:
        return 'default';
    }
  };

  const handleExport = useCallback(() => {
    const headers = ['ID', 'Client Name', 'Primary Need', 'Priority', 'Due Date', 'Status', 'Created At'];
    const rows = filteredFollowUps.map(entry => [
      entry.id,
      entry.clientName,
      entry.primaryNeed,
      entry.priority,
      entry.dueDate ? formatDate(new Date(entry.dueDate)) : '',
      entry.status,
      formatDate(new Date(entry.createdAt)),
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'follow_up_entries.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    setToastMessage('Follow-up entries exported successfully!');
  }, [filteredFollowUps]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  return (
    <div className="flex flex-col gap-6">
      <AppHeader
        title="Queue Dashboard"
        subtitle={`Good morning, ${DEMO_USER.name}`}
        actions={
          <Button size="sm" href="/dashboard/intake">
            <ClipboardList size={16} className="mr-1" />+ New Follow-up
          </Button>
        }
      />

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Follow-ups"
          value={STATS.totalFollowUps}
          change={STATS.totalFollowUpsGrowth}
          sparkline={<Sparkline data={sparklineTotal} color="#64748b" />}
        />
        <StatCard
          title="Overdue"
          value={STATS.overdueFollowUps}
          change={STATS.overdueFollowUpsGrowth}
          sparkline={<Sparkline data={sparklineOverdue} color="#ef4444" />}
        />
        <StatCard
          title="Due Today"
          value={STATS.dueTodayFollowUps}
          change={STATS.dueTodayFollowUpsGrowth}
          sparkline={<Sparkline data={sparklineDueToday} color="#fbbf24" />}
        />
        <StatCard
          title="Completed This Week"
          value={STATS.completedThisWeek}
          change={STATS.completedThisWeekGrowth}
          sparkline={<Sparkline data={sparklineCompleted} color="#22c55e" />}
        />
      </div>

      {/* Chart + Activity Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Follow-up Overview</CardTitle>
            <p className="text-sm text-zinc-400">Last 12 weeks</p>
          </CardHeader>
          <CardContent>
            <BarChart
              labels={CHART_DATA.labels}
              data={[
                { label: 'Created', data: CHART_DATA.followUpsCreated, color: '#64748b' },
                { label: 'Completed', data: CHART_DATA.followUpsCompleted, color: '#10b981' },
              ]}
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {RECENT_ACTIVITY.map(activity => (
              <div key={activity.id} className="flex items-center gap-3 py-2 border-b border-zinc-50 last:border-0">
                <Avatar initials={activity.avatar} className="w-8 h-8 text-xs" />
                <div className="flex-1 text-zinc-600">
                  <span className="font-medium text-zinc-800">{activity.user}</span> {activity.action}
                </div>
                <div className="text-xs text-zinc-400">{activity.time}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Main Data Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>All Follow-up Entries</CardTitle>
          <div className="flex items-center gap-2">
            <Input
              icon={<Search size={16} />}
              placeholder="Search client or need..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-xs"
            />
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download size={16} className="mr-1" /> Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client Name</TableHead>
                <TableHead>Primary Need</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created At</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFollowUps.slice(0, 10).map(entry => (
                <TableRow
                  key={entry.id}
                  onClick={() => setSelectedFollowUpId(entry.id)}
                  className={`cursor-pointer hover:bg-zinc-50 ${
                    selectedFollowUpId === entry.id ? 'bg-zinc-100' : ''
                  }`}
                >
                  <TableCell className="font-medium">{entry.clientName}</TableCell>
                  <TableCell>{entry.primaryNeed}</TableCell>
                  <TableCell>{entry.dueDate ? formatDate(new Date(entry.dueDate)) : 'N/A'}</TableCell>
                  <TableCell className="capitalize">{entry.priority}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(entry.status)}>{entry.status.replace(/_/g, ' ')}</Badge>
                  </TableCell>
                  <TableCell>{formatDate(new Date(entry.createdAt))}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 text-sm text-zinc-600">
            Showing {Math.min(10, filteredFollowUps.length)} of {filteredFollowUps.length} results
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Row */}
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => showToast('New Follow-up initiated!')}>
          <ClipboardList size={16} className="mr-1" /> New Follow-up
        </Button>
        <Button variant="secondary" onClick={() => showToast('Completed tasks archived!')}>
          <Archive size={16} className="mr-1" /> Archive Completed
        </Button>
        <Button variant="secondary" onClick={() => showToast('Client report generated!')}>
          <FileText size={16} className="mr-1" /> Generate Client Report
        </Button>
        <Button variant="outline" onClick={() => showToast('Detailed analytics report processing...')}>
          <ArrowUpRight size={16} className="mr-1" /> View Analytics
        </Button>
      </div>

      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-zinc-900 text-white px-4 py-2 rounded-lg shadow-lg text-sm transition-opacity duration-300">
          {toastMessage}
        </div>
      )}
    </div>
  );
}