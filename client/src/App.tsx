import { useCallback, useEffect, useState } from "react";
import type { Todo, TodoStatus, TodoPriority } from "./types";
import { listTodos, putTodo, patchTodo, deleteTodo } from "./lib/api";
import "./App.css";
import NewTodo from "./components/NewTodo";
import Navbar from "./components/Navbar";
import { Toaster, toast } from "react-hot-toast";
import TypingText from "./components/ui/shadcn-io/typing-text";
import { WritingText } from "./components/ui/shadcn-io/writing-text";
import TodoTable from "./components/TodoTable";
import ScrollCircle from "./components/ScrollCircle";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);

  // edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [editingDesc, setEditingDesc] = useState("");
  const [editingStatus, setEditingStatus] = useState<TodoStatus>("todo");
  const [editingPriority, setEditingPriority] = useState<TodoPriority>(null);

  const [busyId, setBusyId] = useState<string | null>(null);
  //fetchTodos เรียกใช้เมื่อadd สำเร็จ
  const fetchTodos = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listTodos();
      setTodos(data);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  function startEdit(t: Todo) {
    setEditingId(t.id);
    setEditingName(t.todo_name);
    setEditingDesc(t.todo_description ?? "");
    setEditingStatus(t.status as TodoStatus);
    setEditingPriority(t.priority as TodoPriority);
  }

  async function saveEdit(id: string) {
    if (!editingName.trim()) {
      toast.error("กรุณากรอกชื่อรายการ");
      return;
    }
    setBusyId(id);
    try {
      const updated = await putTodo({
        id,
        todo_name: editingName.trim(),
        todo_description: editingDesc.trim() || null,
        status: editingStatus,
        priority: editingPriority,
      });
      setTodos((p) => p.map((x) => (x.id === id ? updated : x)));
      setEditingId(null);
      await fetchTodos();
      toast.success("บันทึกรายการเรียบร้อย");
    } catch (e) {
      toast.error(`บันทึกล้มเหลว: ${e ?? "เกิดข้อผิดพลาด"}`);
    } finally {
      setBusyId(null);
    }
  }
  async function toggleDone(t: Todo) {
    setBusyId(t.id);
    try {
      const newStatus: TodoStatus = t.status === "done" ? "todo" : "done";
      await patchTodo(t.id, { status: newStatus });
      await fetchTodos();
      if (newStatus === "done") {
        toast.success("รายการสำเร็จแล้ว ยินดีด้วย");
      }
    } catch (e) {
      toast.error(`อัพเดทล้มเหลว: ${e ?? "เกิดข้อผิดพลาด"}`);
    } finally {
      setBusyId(null);
    }
  }
  async function remove(id: string) {
    await deleteTodo(id);
    setTodos((p) => p.filter((x) => x.id !== id));
    toast.success("ลบรายการเรียบร้อย");
  }

  return (
    <main className="aurora-bg max-w-full ">
      <Navbar />
      <div className="flex flex-col items-center h-lvh sm: lg: justify-center gap-3.5">
        <WritingText
          text="Web ToDoList"
          inView={true}
          transition={{
            type: "spring",
            bounce: 0,
            duration: 2,
            delay: 0.3,
          }}
          className="text-3xl sm:text-5xl lg:text-8xl"
        />
        <TypingText
          text={[
            "วันนี้ต้องทำอะไรบ้างน๊า",
            "กรอกลงไปในช่องสิ",
            "จะช่วยจำให้เอง",
          ]}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor={true}
          cursorCharacter="|"
          className="sm:text-3xl lg:text-4xl font-bold"
          textColors={["#3b82f6", "#8b5cf6", "#06b6d4"]}
          variableSpeed={{ min: 50, max: 120 }}
        />
        <Toaster position="top-right" />
        <NewTodo onAdded={fetchTodos} />
        <ScrollCircle todos={todos}/>
      </div>
      <section id="todo-table" className="w-full bg-gray-200 scroll-mt-20">
        <TodoTable
          todos={todos}
          loading={loading}
          busyId={busyId}
          editingId={editingId}
          editingName={editingName}
          editingDesc={editingDesc}
          editingPriority={editingPriority}
          editingStatus={editingStatus}
          setEditingId={setEditingId}
          setEditingName={setEditingName}
          setEditingDesc={setEditingDesc}
          setEditingPriority={setEditingPriority}
          setEditingStatus={setEditingStatus}
          startEdit={startEdit}
          saveEdit={saveEdit}
          toggleDone={toggleDone}
          remove={remove}
        />
      </section>
      <div id="page-end" className="h-1" aria-hidden />
    </main>
  );
}
