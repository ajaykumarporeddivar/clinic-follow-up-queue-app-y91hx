import { MOCK_CLIENTS, MOCK_FOLLOW_UP_ENTRIES, MOCK_FOLLOW_UP_TASKS } from '@/lib/data';
import { Client, FollowUpEntry, FollowUpTask } from '@/lib/types';
import { NextRequest } from 'next/server';

const MAX_RESULTS = 20;

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') || '';
  const type = searchParams.get('type'); // Optional: 'clients', 'followUpEntries', 'followUpTasks'

  const lowerCaseQuery = query.toLowerCase();
  let results: Array<Client | FollowUpEntry | FollowUpTask> = [];

  const searchClients = (clients: Client[]) => {
    return clients.filter(client =>
      client.name.toLowerCase().includes(lowerCaseQuery) ||
      (client.email && client.email.toLowerCase().includes(lowerCaseQuery))
    );
  };

  const searchFollowUpEntries = (entries: FollowUpEntry[]) => {
    return entries.filter(entry =>
      entry.clientName.toLowerCase().includes(lowerCaseQuery) ||
      entry.primaryNeed.toLowerCase().includes(lowerCaseQuery) ||
      (entry.description && entry.description.toLowerCase().includes(lowerCaseQuery)) ||
      (entry.notes && entry.notes.toLowerCase().includes(lowerCaseQuery))
    );
  };

  const searchFollowUpTasks = (tasks: FollowUpTask[]) => {
    return tasks.filter(task =>
      task.taskType.toLowerCase().includes(lowerCaseQuery) ||
      task.assignedToName.toLowerCase().includes(lowerCaseQuery) ||
      (task.description && task.description.toLowerCase().includes(lowerCaseQuery))
    );
  };

  if (query === '') {
    // If query is empty, return the first 5 items from each category
    if (!type || type === 'clients') results.push(...MOCK_CLIENTS.slice(0, 5));
    if (!type || type === 'followUpEntries') results.push(...MOCK_FOLLOW_UP_ENTRIES.slice(0, 5));
    if (!type || type === 'followUpTasks') results.push(...MOCK_FOLLOW_UP_TASKS.slice(0, 5));
  } else {
    if (!type || type === 'clients') {
      results.push(...searchClients(MOCK_CLIENTS));
    }
    if (!type || type === 'followUpEntries') {
      results.push(...searchFollowUpEntries(MOCK_FOLLOW_UP_ENTRIES));
    }
    if (!type || type === 'followUpTasks') {
      results.push(...searchFollowUpTasks(MOCK_FOLLOW_UP_TASKS));
    }
  }

  // Limit results to MAX_RESULTS
  const finalResults = results.slice(0, MAX_RESULTS);

  return Response.json({
    ok: true,
    data: {
      results: finalResults,
      total: finalResults.length,
      query: query,
    },
  });
}