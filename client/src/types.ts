export type TodoStatus = 'todo' | 'done';
export type TodoPriority = 'ไม่มีกำหนด' | 'ไม่รีบ' | 'ด่วน' | null;

export interface Todo {
  id: string;                          // <- เปลี่ยนเป็น string
  todo_name: string;
  todo_description: string | null;
  status: TodoStatus;
  priority: TodoPriority;
  createdAt?: string;
  updatedAt?: string | null;
}
