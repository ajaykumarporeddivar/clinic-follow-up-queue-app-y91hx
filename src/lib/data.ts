import {
  type Client,
  type FollowUpEntry,
  type FollowUpTask,
  type DemoUser,
  type RecentActivityItem,
  type Stats,
  type ChartData,
} from './types';

// Helper to generate realistic dates
const getPastDate = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
};

const getRandomDateInPastYear = (): string => {
  const now = new Date();
  const yearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
  const randomTimestamp = yearAgo.getTime() + Math.random() * (now.getTime() - yearAgo.getTime());
  return new Date(randomTimestamp).toISOString();
};

export const DEMO_USER: DemoUser = {
  id: 'usr_12345',
  name: 'Dr. Evelyn Reed',
  email: 'evelyn.reed@wellnessclinic.com',
  role: 'Owner-Operator',
  plan: 'Pro',
  avatar: 'ER',
  joinedAt: getPastDate(365),
};

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'clnt_001',
    name: 'Sophia Miller',
    email: 'sophia.miller@example.com',
    phone: '555-123-4567',
    status: 'active',
    createdAt: getPastDate(150),
    updatedAt: getPastDate(5),
  },
  {
    id: 'clnt_002',
    name: 'Liam Johnson',
    email: 'liam.johnson@example.com',
    phone: '555-234-5678',
    status: 'active',
    createdAt: getPastDate(200),
    updatedAt: getPastDate(10),
  },
  {
    id: 'clnt_003',
    name: 'Olivia Davis',
    email: 'olivia.davis@example.com',
    phone: '555-345-6789',
    status: 'inactive',
    createdAt: getPastDate(90),
    updatedAt: getPastDate(30),
  },
  {
    id: 'clnt_004',
    name: 'Noah Wilson',
    email: 'noah.wilson@example.com',
    phone: '555-456-7890',
    status: 'active',
    createdAt: getPastDate(300),
    updatedAt: getPastDate(1),
  },
  {
    id: 'clnt_005',
    name: 'Ava Martinez',
    email: 'ava.martinez@example.com',
    phone: '555-567-8901',
    status: 'archived',
    createdAt: getPastDate(60),
    updatedAt: getPastDate(45),
  },
  {
    id: 'clnt_006',
    name: 'Jackson White',
    email: 'jackson.white@example.com',
    phone: '555-678-9012',
    status: 'active',
    createdAt: getPastDate(120),
    updatedAt: getPastDate(2),
  },
];

export const MOCK_FOLLOW_UP_ENTRIES: FollowUpEntry[] = [
  {
    id: 'fup_001',
    clientId: 'clnt_001',
    clientName: 'Sophia Miller',
    primaryNeed: 'Post-treatment check-up',
    description: 'Follow up on progress after chiropractic adjustment series.',
    priority: 'high',
    dueDate: getPastDate(1), // Overdue
    notes: 'Client mentioned some recurring stiffness. Check flexibility.',
    status: 'pending',
    createdAt: getPastDate(7),
    updatedAt: getPastDate(3),
  },
  {
    id: 'fup_002',
    clientId: 'clnt_002',
    clientName: 'Liam Johnson',
    primaryNeed: 'Nutrition plan review',
    description: 'Review updated dietary plan and discuss energy levels.',
    priority: 'medium',
    dueDate: getPastDate(0), // Due today
    notes: 'Sent new meal suggestions last week. Confirm receipt.',
    status: 'in_progress',
    createdAt: getPastDate(10),
    updatedAt: getPastDate(2),
  },
  {
    id: 'fup_003',
    clientId: 'clnt_004',
    clientName: 'Noah Wilson',
    primaryNeed: 'New client onboarding',
    description: 'Schedule initial consultation and intake forms review.',
    priority: 'high',
    dueDate: getPastDate(-2), // Due in 2 days
    notes: 'Client expressed interest in holistic wellness program.',
    status: 'pending',
    createdAt: getPastDate(5),
    updatedAt: getPastDate(5),
  },
  {
    id: 'fup_004',
    clientId: 'clnt_006',
    clientName: 'Jackson White',
    primaryNeed: 'Physical therapy follow-up',
    description: 'Assess progress on knee injury rehabilitation exercises.',
    priority: 'high',
    dueDate: getPastDate(-5), // Due in 5 days
    notes: 'Needs to confirm next session availability.',
    status: 'pending',
    createdAt: getPastDate(14),
    updatedAt: getPastDate(14),
  },
  {
    id: 'fup_005',
    clientId: 'clnt_001',
    clientName: 'Sophia Miller',
    primaryNeed: 'Acupuncture session booking',
    description: 'Confirm next availability for recurring acupuncture treatment.',
    priority: 'medium',
    dueDate: getPastDate(-10), // Due in 10 days
    notes: 'Preferred day is Tuesday afternoons.',
    status: 'completed',
    completedAt: getPastDate(15),
    createdAt: getPastDate(20),
    updatedAt: getPastDate(15),
  },
  {
    id: 'fup_007',
    clientId: 'clnt_003',
    clientName: 'Olivia Davis',
    primaryNeed: 'Wellness retreat interest',
    description: 'Provide information on upcoming mindfulness retreat.',
    priority: 'low',
    dueDate: getPastDate(-20), // Due in 20 days
    notes: 'Client inquired during last visit. Send brochure.',
    status: 'archived',
    createdAt: getPastDate(25),
    updatedAt: getPastDate(22),
  },
];

export const MOCK_FOLLOW_UP_TASKS: FollowUpTask[] = [
  {
    id: 'ftsk_001',
    followUpEntryId: 'fup_001',
    taskType: 'Call Client',
    description: 'Call Sophia Miller to schedule check-up.',
    assignedToId: DEMO_USER.id,
    assignedToName: DEMO_USER.name,
    dueDate: getPastDate(1),
    status: 'open',
    createdAt: getPastDate(2),
    updatedAt: getPastDate(1),
  },
  {
    id: 'ftsk_002',
    followUpEntryId: 'fup_002',
    taskType: 'Email Nutrition Plan',
    description: 'Send follow-up email with updated nutrition plan to Liam Johnson.',
    assignedToId: DEMO_USER.id,
    assignedToName: DEMO_USER.name,
    dueDate: getPastDate(0),
    status: 'in_progress',
    createdAt: getPastDate(3),
    updatedAt: getPastDate(0),
  },
  {
    id: 'ftsk_003',
    followUpEntryId: 'fup_003',
    taskType: 'Prepare Intake Forms',
    description: 'Compile new client intake package for Noah Wilson.',
    assignedToId: DEMO_USER.id,
    assignedToName: DEMO_USER.name,
    dueDate: getPastDate(-2),
    status: 'open',
    createdAt: getPastDate(1),
    updatedAt: getPastDate(1),
  },
  {
    id: 'ftsk_004',
    followUpEntryId: 'fup_004',
    taskType: 'Confirm PT Session',
    description: 'Confirm next physical therapy session for Jackson White.',
    assignedToId: DEMO_USER.id,
    assignedToName: DEMO_USER.name,
    dueDate: getPastDate(-5),
    status: 'open',
    createdAt: getPastDate(6),
    updatedAt: getPastDate(6),
  },
  {
    id: 'ftsk_005',
    followUpEntryId: 'fup_005',
    taskType: 'Book Acupuncture',
    description: 'Book Sophia Miller for her next acupuncture session.',
    assignedToId: DEMO_USER.id,
    assignedToName: DEMO_USER.name,
    dueDate: getPastDate(-10),
    status: 'completed',
    completedAt: getPastDate(15),
    createdAt: getPastDate(18),
    updatedAt: getPastDate(15),
  },
  {
    id: 'ftsk_006',
    followUpEntryId: 'fup_007',
    taskType: 'Send Brochure',
    description: 'Send Olivia Davis the wellness retreat brochure.',
    assignedToId: DEMO_USER.id,
    assignedToName: DEMO_USER.name,
    dueDate: getPastDate(-20),
    status: 'cancelled',
    createdAt: getPastDate(25),
    updatedAt: getPastDate(22),
  },
];


export const STATS: Stats = {
  totalFollowUps: '184',
  totalFollowUpsGrowth: '+12%',
  overdueFollowUps: '18',
  overdueFollowUpsGrowth: '+5%',
  dueTodayFollowUps: '7',
  dueTodayFollowUpsGrowth: '+8%',
  completedThisWeek: '24',
  completedThisWeekGrowth: '+15%',
};

export const CHART_DATA: ChartData = {
  followUpsCreated: [42, 58, 51, 73, 88, 65, 79, 94],
  followUpsCompleted: [30, 45, 40, 60, 75, 55, 68, 80],
  labels: ['Jul W1', 'Jul W2', 'Jul W3', 'Jul W4', 'Aug W1', 'Aug W2', 'Aug W3', 'Aug W4'],
};

export const RECENT_ACTIVITY: RecentActivityItem[] = [
  {
    id: 'ra_001',
    action: 'Created new follow-up for Sophia Miller',
    user: 'Dr. Evelyn Reed',
    avatar: 'ER',
    time: '2 minutes ago',
    type: 'create',
  },
  {
    id: 'ra_002',
    action: 'Updated status of Liam Johnson follow-up to In Progress',
    user: 'Dr. Evelyn Reed',
    avatar: 'ER',
    time: '1 hour ago',
    type: 'update',
  },
  {
    id: 'ra_003',
    action: 'Completed task: Book Acupuncture for Sophia Miller',
    user: 'Dr. Evelyn Reed',
    avatar: 'ER',
    time: 'Yesterday',
    type: 'complete',
  },
  {
    id: 'ra_004',
    action: 'Assigned new task: Confirm PT Session for Jackson White',
    user: 'Dr. Evelyn Reed',
    avatar: 'ER',
    time: '2 days ago',
    type: 'assign',
  },
  {
    id: 'ra_005',
    action: 'Archived follow-up for Olivia Davis',
    user: 'Dr. Evelyn Reed',
    avatar: 'ER',
    time: '3 days ago',
    type: 'archive',
  },
  {
    id: 'ra_006',
    action: 'Added notes to Noah Wilson onboarding follow-up',
    user: 'Dr. Evelyn Reed',
    avatar: 'ER',
    time: '4 days ago',
    type: 'update',
  },
];

export function getById<T extends { id: string }>(arr: T[], id: string): T | undefined {
  return arr.find(x => x.id === id);
}