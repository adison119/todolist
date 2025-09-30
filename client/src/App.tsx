import { useEffect, useState } from 'react';
import type { Todo, TodoPriority, TodoStatus } from './types';
import { listTodos, createTodo, patchTodo, putTodo, deleteTodo } from './lib/api';
import './App.css';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);

  // form state
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [status, setStatus] = useState<TodoStatus>('todo');
  const [priority, setPriority] = useState<TodoPriority>(null);

  // edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [editingDesc, setEditingDesc] = useState('');
  const [editingStatus, setEditingStatus] = useState<TodoStatus>('todo');
  const [editingPriority, setEditingPriority] = useState<TodoPriority>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await listTodos();
        setTodos(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function handleAdd() {
    const todo_name = name.trim();
    if (!todo_name) return;
    const created = await createTodo({
      todo_name,
      todo_description: desc.trim() || undefined,
      status,
      priority,
    });
    setTodos((p) => [created, ...p]);
    setName('');
    setDesc('');
    setStatus('todo');
    setPriority(null);
  }

  function startEdit(t: Todo) {
    setEditingId(t.id);
    setEditingName(t.todo_name);
    setEditingDesc(t.todo_description ?? '');
    setEditingStatus(t.status as TodoStatus);
    setEditingPriority(t.priority as TodoPriority);
  }

  async function saveEdit(id: string) {
    const updated = await putTodo({
      id,
      todo_name: editingName.trim(),
      todo_description: editingDesc.trim() || null,
      status: editingStatus,
      priority: editingPriority,
    });
    setTodos((p) => p.map((x) => (x.id === id ? updated : x)));
    setEditingId(null);
  }

  async function toggleDone(t: Todo) {
    const newStatus: TodoStatus = t.status === 'done' ? 'todo' : 'done';
    const updated = await patchTodo(t.id, { status: newStatus });
    setTodos((p) => p.map((x) => (x.id === t.id ? updated : x)));
  }

  async function remove(id: string) {
    await deleteTodo(id);
    setTodos((p) => p.filter((x) => x.id !== id));
  }

  return (
    <main className="container">
      <h1>Todo List (React + TS)</h1>

      <div className="new">
        <input placeholder="ชื่อรายการ..." value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="คำอธิบาย (ไม่บังคับ)" value={desc} onChange={(e) => setDesc(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value as TodoStatus)}>
          <option value="todo">To-do</option>
          <option value="in_progress">In progress</option>
          <option value="done">Done</option>
        </select>
        <select
          value={priority ?? ''}
          onChange={(e) => setPriority((e.target.value || null) as TodoPriority)}
        >
          <option value="">(no priority)</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button onClick={handleAdd}>Add</button>
      </div>

      {loading && <div>Loading...</div>}

      <ul className="list">
        {todos.map((t) => (
          <li key={t.id} className={t.status === 'done' ? 'done' : ''}>
            <input type="checkbox" checked={t.status === 'done'} onChange={() => toggleDone(t)} />

            {editingId === t.id ? (
              <>
                <input value={editingName} onChange={(e) => setEditingName(e.target.value)} />
                <input value={editingDesc} onChange={(e) => setEditingDesc(e.target.value)} />
                <select
                  value={editingStatus}
                  onChange={(e) => setEditingStatus(e.target.value as TodoStatus)}
                >
                  <option value="todo">To-do</option>
                  <option value="in_progress">In progress</option>
                  <option value="done">Done</option>
                </select>
                <select
                  value={editingPriority ?? ''}
                  onChange={(e) => setEditingPriority((e.target.value || null) as TodoPriority)}
                >
                  <option value="">(no priority)</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                <button onClick={() => saveEdit(t.id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <div className="title">{t.todo_name}</div>
                {t.todo_description && <div className="desc">{t.todo_description}</div>}
                <div className="meta">
                  <span>Status: {t.status}</span>
                  <span>Priority: {t.priority ?? '-'}</span>
                </div>
                <button onClick={() => startEdit(t)}>Edit</button>
                <button className="danger" onClick={() => remove(t.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
