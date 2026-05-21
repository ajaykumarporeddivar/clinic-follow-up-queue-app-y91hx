export type SortDir = 'asc' | 'desc';

export type ApiResponse<T> = {
  ok: boolean;
  data?: T;
  error?: string;
};

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  avatar: string;
  joinedAt: string; // ISO 8601 date string
}

export interface Client {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  status: 'active' | 'inactive' | 'archived';
  createdAt: string; // ISO 8601 date string
  updatedAt: string; // ISO 8601 date string
}

export interface FollowUpEntry {
  id: string;
  clientId: string;
  clientName: string; // For display convenience in mock data
  primaryNeed: string;
  description?: string;
  priority: 'high' | 'medium' | 'low';
  dueDate?: string; // ISO 8601 date string
  notes?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'archived';
  completedAt?: string; // ISO 8601 date string
  createdAt: string; // ISO 8601 date string
  updatedAt: string; // ISO 8601 date string
}

export interface FollowUpTask {
  id: string;
  entryId: string;
  title: string;
  description?: string;
  status: 'todo' | 'done';
  dueDate?: string; // ISO 8601 date string
  assignedTo?: string; // User ID
  createdAt: string;
  updatedAt: string;
}

export interface RecentActivityItem {
  id: string;
  type: 'follow_up_created' | 'follow_up_completed' | 'client_added' | 'note_added';
  entityId: string;
  entityName: string; // e.g., client name or follow-up primary need
  description: string;
  timestamp: string; // ISO 8601 date string
  userId: string;
  userName: string;
}

export interface Stats {
  totalClients: number;
  activeClients: number;
  pendingFollowUps: number;
  completedFollowUpsToday: number;
}

export interface ChartDataPoint {
  label: string;
  value: number;
}

export interface ChartData {
  weeklyFollowUps: ChartDataPoint[];
  monthlyClients: ChartDataPoint[];
}