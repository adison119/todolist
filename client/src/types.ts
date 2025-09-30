export type TodoStatus = 'todo' | 'in_progress' | 'done';
export type TodoPriority = 'low' | 'medium' | 'high' | null;

export interface Todo {
  id: string;                          // <- เปลี่ยนเป็น string
  todo_name: string;
  todo_description: string | null;
  status: TodoStatus;
  priority: TodoPriority;
  createdAt?: string;
  updatedAt?: string | null;
}
