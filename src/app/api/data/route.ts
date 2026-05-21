import { MOCK_CLIENTS, MOCK_FOLLOW_UP_ENTRIES, MOCK_FOLLOW_UP_TASKS, STATS } from '@/lib/data';
import { Client, FollowUpEntry, FollowUpTask, Stats } from '@/lib/types';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function GET(): Promise<Response> {
  const data = {
    clients: MOCK_CLIENTS,
    followUpEntries: MOCK_FOLLOW_UP_ENTRIES,
    followUpTasks: MOCK_FOLLOW_UP_TASKS,
    stats: STATS,
  };

  return new Response(JSON.stringify({
    ok: true,
    data: data,
    total: {
      clients: MOCK_CLIENTS.length,
      followUpEntries: MOCK_FOLLOW_UP_ENTRIES.length,
      followUpTasks: MOCK_FOLLOW_UP_TASKS.length,
    },
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      ...CORS_HEADERS,
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  let body;
  try {
    body = await request.json();
  } catch (error) {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON body' }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json',
        ...CORS_HEADERS,
      },
    });
  }

  return new Response(JSON.stringify({
    ok: true,
    message: 'Demo mode — data not persisted',
    received: body,
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      ...CORS_HEADERS,
    },
  });
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, {
    status: 200,
    headers: CORS_HEADERS,
  });
}