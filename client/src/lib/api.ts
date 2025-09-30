import type { Todo, TodoPriority, TodoStatus } from '../types';

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3333';

// GET /todo
export async function listTodos(): Promise<Todo[]> {
  const res = await fetch(`${BASE}/todo`);
  if (!res.ok) throw new Error('Failed to fetch todos');
  return res.json();
}

// GET /todo/:id
export async function readTodo(id: string): Promise<Todo> {
  const res = await fetch(`${BASE}/todo/${id}`);
  if (!res.ok) throw new Error('Not found');
  return res.json();
}

// POST /create  { todo_name, todo_description?, status, priority? }
export async function createTodo(input: {
  todo_name: string;
  todo_description?: string;
  status?: TodoStatus;
  priority?: TodoPriority;
}): Promise<Todo> {
  const res = await fetch(`${BASE}/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      status: 'todo',           // ค่า default ช่วงสร้าง
      priority: null,
      ...input,
    }),
  });
  if (!res.ok) throw new Error('Failed to create');
  return res.json();
}

// PUT /update { id, ...fields }  — อัปเดตเต็ม
export async function putTodo(payload: {
  id: string;
  todo_name?: string;
  todo_description?: string | null;
  status?: TodoStatus;
  priority?: TodoPriority;
}): Promise<Todo> {
  const res = await fetch(`${BASE}/update`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to update');
  return res.json();
}

// PATCH /patch { id, ...partial } — อัปเดตบางส่วน
export async function patchTodo(id: string, data: Partial<Omit<Todo, 'id'>>): Promise<Todo> {
  const res = await fetch(`${BASE}/patch`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...data }),
  });
  if (!res.ok) throw new Error('Failed to patch');
  return res.json();
}

// DELETE /delete?id=:id
export async function deleteTodo(id: string): Promise<void> {
  const res = await fetch(`${BASE}/delete?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete');
}
