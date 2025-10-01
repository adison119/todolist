import { useEffect, useState } from "react";
import type { Todo } from "../types";
type Props = {
  todos: Todo[];
  targetId?: string;
  hideWhenInViewId?: string;
};
export default function ScrollCircle({
  todos,
  targetId = "todo-table",
  hideWhenInViewId = "page-end",
}: Props) {
  const hasTodos = todos.length > 0;
  const [show, setShow] = useState(true);
  useEffect(() => {
    const hideEl = document.getElementById(hideWhenInViewId);
    if (!hideEl) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        // ถ้า element ที่สังเกต "เข้ากล้อง" => ซ่อนปุ่ม
        setShow(!entry.isIntersecting);
      },
      { threshold: 0.2 } // เห็นประมาณ 20% ของ element
    );

    io.observe(hideEl);
    return () => io.disconnect();
  }, [hideWhenInViewId]);
  if (!hasTodos) return null;
  return (
    <a
      href={`#${targetId}`}
      aria-label="เลื่อนไปยังรายการ"
      className={[
        "fixed bottom-6 inline-flex items-center justify-center",
        "w-14 h-14 rounded-full border-2 border-slate-200 bg-white/90",
        "shadow-sm backdrop-blur hover:bg-white transition",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
        // แอนิเมชันซ่อน/แสดง
        show ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none",
        "duration-300",
      ].join(" ")}
    >
      <span className="text-xl leading-none animate-bounce">↓</span>
    </a>
  );
}
