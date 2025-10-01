import { useState } from "react";
import { createTodo } from "../lib/api"
import type { Todo,TodoPriority,TodoStatus } from "../types";
import { toast } from "react-hot-toast";
import TextField from '@mui/material/TextField';

type Props = { onAdded?: () => void };
export default function NewTodo({ onAdded }: Props){
    const [todos, setTodos] = useState<Todo[]>([]);

    // form state
    const [name, setName] = useState('');
    const [desc, setDesc] = useState('');
    const [status, setStatus] = useState<TodoStatus>('todo');
    const [priority, setPriority] = useState<TodoPriority>(null);
    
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
    onAdded?.()
    toast.success("เพิ่มรายการเรียบร้อย");
  }
    return(
        <div>
            <form className="mx-auto w-full max-w-3xl px-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_2fr_auto]">
                    <div>
                        <TextField className="w-full min-w-0 rounded-md border border-white p-2.5" required label="ชื่อรายการ..." value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div>
                        <TextField className="w-full min-w-0 rounded-md border border-white p-2.5"  label="คำอธิบาย (ไม่บังคับ)" value={desc} onChange={(e) => setDesc(e.target.value)} />
                    </div>
                
                    <select 
                    className="rounded-md border border-gray-300 p-2.5 hover:cursor-pointer"
                    value={priority ?? ''}
                    onChange={(e) => setPriority((e.target.value || null) as TodoPriority)}
                    >
                    <option value="">(ลำดับความสำคัญ)</option>
                    <option value="ต่ำ">ต่ำ</option>
                    <option value="ปานกลาง">ปานกลาง</option>
                    <option value="สำคัญมาก">สำคัญมาก</option>
                    </select>
                
                </div>
            </form>
            <button className="rounded-md border border-gray-300 p-2.5 flex justify-center m-auto w-full my-1.5 sm:w-2xs lg:w-2xs hover:cursor-pointer hover:bg-gray-100" onClick={handleAdd} disabled={!name.trim()}>Add</button>
        </div>
    )
}