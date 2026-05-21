'use client'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, StatCard, Input } from '@/components/ui'
import { AppHeader } from '@/components/layout'
import { formatDate } from '@/lib/utils'
// ⚠ Import ONLY the MOCK arrays defined in your SPEC CONTRACT Entity Reference Table:
import { MOCK_CLIENTS, MOCK_FOLLOW_UP_ENTRIES, STATS } from '@/lib/data'
import { Search, Plus, Download, Eye, CalendarDays } from 'lucide-react'

export default function FeaturePage() {
  const params = useParams()
  const slug = (params.feature as string) ?? ''
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string | null>(null)

  // State for new follow-up entry form
  const [newEntry, setNewEntry] = useState({
    clientName: '',
    primaryNeed: '',
    description: '',
    priority: 'medium', // Default
    dueDate: '',
    status: 'pending', // Default
    notes: '',
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setNewEntry(prev => ({ ...prev, [name]: value }))
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errors: Record<string, string> = {}
    if (!newEntry.clientName) errors.clientName = 'Client Name is required'
    if (!newEntry.primaryNeed) errors.primaryNeed = 'Primary Need is required'
    if (!newEntry.dueDate) errors.dueDate = 'Due Date is required'

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    // Mock successful submission - in a real app, this would dispatch to a store or API
    console.log('New Follow-up Entry:', newEntry)
    alert('Follow-up task created! (Data is ephemeral in this demo)')

    // Reset form
    setNewEntry({
      clientName: '',
      primaryNeed: '',
      description: '',
      priority: 'medium',
      dueDate: '',
      status: 'pending',
      notes: '',
    })
    setFormErrors({})
  }

  // ── Feature 1: New Follow-up Intake (/dashboard/intake) ──────────────────────
  if (slug === 'intake') {
    return (
      <div className="space-y-6">
        <AppHeader
          title="New Follow-up Intake"
          subtitle="Quickly add a new client follow-up entry"
        />
        <Card>
          <CardHeader>
            <CardTitle>Create New Follow-up Entry</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label htmlFor="clientName" className="block text-sm font-medium text-zinc-700 mb-1">Client Name</label>
                <Input
                  id="clientName"
                  name="clientName"
                  value={newEntry.clientName}
                  onChange={handleInputChange}
                  placeholder="e.g., Jane Doe"
                  className={formErrors.clientName ? 'border-red-300' : ''}
                  required
                />
                {formErrors.clientName && <p className="mt-1 text-xs text-red-600">{formErrors.clientName}</p>}
              </div>
              <div>
                <label htmlFor="primaryNeed" className="block text-sm font-medium text-zinc-700 mb-1">Primary Need</label>
                <Input
                  id="primaryNeed"
                  name="primaryNeed"
                  value={newEntry.primaryNeed}
                  onChange={handleInputChange}
                  placeholder="e.g., Post-therapy check-in"
                  className={formErrors.primaryNeed ? 'border-red-300' : ''}
                  required
                />
                {formErrors.primaryNeed && <p className="mt-1 text-xs text-red-600">{formErrors.primaryNeed}</p>}
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-zinc-700 mb-1">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={newEntry.description}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Optional notes about the client's situation or specific instructions."
                  className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                ></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="priority" className="block text-sm font-medium text-zinc-700 mb-1">Priority</label>
                  <select
                    id="priority"
                    name="priority"
                    value={newEntry.priority}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="dueDate" className="block text-sm font-medium text-zinc-700 mb-1">Due Date</label>
                  <div className="relative">
                    <CalendarDays size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
                    <Input
                      id="dueDate"
                      name="dueDate"
                      type="date"
                      value={newEntry.dueDate}
                      onChange={handleInputChange}
                      className={formErrors.dueDate ? 'border-red-300 pl-9' : 'pl-9'}
                      required
                    />
                  </div>
                  {formErrors.dueDate && <p className="mt-1 text-xs text-red-600">{formErrors.dueDate}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-zinc-700 mb-1">Status</label>
                <select
                  id="status"
                  name="status"
                  value={newEntry.status}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-zinc-700 mb-1">Internal Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={newEntry.notes}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Add any internal notes for your team here."
                  className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                ></textarea>
              </div>
              <Button type="submit" className="w-full">Add Follow-up</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  // ── Feature 2: Follow-up Queue Dashboard (/dashboard/queue-dashboard) ──────────────────────
  if (slug === 'queue-dashboard') {
    const items = MOCK_FOLLOW_UP_ENTRIES.filter(i =>
      (!search || i.clientName.toLowerCase().includes(search.toLowerCase()) || i.primaryNeed.toLowerCase().includes(search.toLowerCase())) &&
      (!statusFilter || i.status === statusFilter)
    )
    return (
      <div className="space-y-6">
        <AppHeader
          title="Follow-up Queue Dashboard"
          subtitle="Overview and management of all client follow-ups"
          actions={<Button size="sm" asChild><a href="/dashboard/intake"><Plus size={14} className="mr-1" />New Follow-up</a></Button>}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Follow-ups" value={STATS.totalFollowUps} change={STATS.totalFollowUpsGrowth} />
          <StatCard title="Overdue" value={STATS.overdueFollowUps} change={STATS.overdueFollowUpsGrowth} />
          <StatCard title="Due Today" value={STATS.dueTodayFollowUps} change={STATS.dueTodayFollowUpsGrowth} />
          <StatCard title="Completed This Week" value={STATS.completedThisWeek} change={STATS.completedThisWeekGrowth} />
        </div>

        <Card>
          <CardHeader>
            <div className="flex gap-3">
              <div className="relative flex-1 max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search clients or needs..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-zinc-200 rounded-lg bg-white focus:outline-none"
              >
                <option value="">All statuses</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-zinc-100">
                <tr className="text-left text-zinc-500 text-xs uppercase tracking-wide">
                  <th className="px-6 py-3">Client Name</th>
                  <th className="px-6 py-3">Primary Need</th>
                  <th className="px-6 py-3">Due Date</th>
                  <th className="px-6 py-3">Priority</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {items.map(item => (
                  <tr
                    key={item.id}
                    onClick={() => setSelected(selected === item.id ? null : item.id)}
                    className={`hover:bg-zinc-50 cursor-pointer transition-colors ${selected === item.id ? 'bg-indigo-50' : ''}`}
                  >
                    <td className="px-6 py-3 font-medium text-zinc-900">{item.clientName}</td>
                    <td className="px-6 py-3 text-zinc-500">{item.primaryNeed}</td>
                    <td className="px-6 py-3 text-zinc-700">{item.dueDate ? formatDate(item.dueDate) : 'N/A'}</td>
                    <td className="px-6 py-3 capitalize">
                      <Badge variant={item.priority === 'high' ? 'error' : item.priority === 'medium' ? 'warning' : 'default'}>
                        {item.priority}
                      </Badge>
                    </td>
                    <td className="px-6 py-3 capitalize">
                      <Badge
                        variant={
                          item.status === 'completed' ? 'success' :
                          item.status === 'pending' ? 'warning' :
                          item.status === 'in_progress' ? 'info' :
                          'error' // archived
                        }
                      >
                        {item.status.replace(/_/g, ' ')}
                      </Badge>
                    </td>
                    <td className="px-6 py-3">
                      <button className="text-zinc-400 hover:text-zinc-700 p-1"><Eye size={14} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-6 py-3 border-t border-zinc-100 text-xs text-zinc-400">
              Showing {items.length} of {MOCK_FOLLOW_UP_ENTRIES.length} entries
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // ── Feature 3: Client Reports (/dashboard/client-reports) ──────────────────────
  if (slug === 'client-reports') {
    const items = MOCK_CLIENTS.filter(i =>
      (!search || i.name.toLowerCase().includes(search.toLowerCase()) || i.email?.toLowerCase().includes(search.toLowerCase()))
    )
    return (
      <div className="space-y-6">
        <AppHeader
          title="Client Reports"
          subtitle={`${items.length} client records`}
          actions={
            <div className="flex gap-2">
              <Button variant="outline" size="sm"><Download size={14} className="mr-1" />Export</Button>
              <Button size="sm"><Plus size={14} className="mr-1" />New Client</Button>
            </div>
          }
        />
        <Card>
          <CardHeader>
            <div className="relative max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-zinc-100">
                <tr className="text-left text-zinc-50