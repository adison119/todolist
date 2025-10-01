import type { Todo, TodoPriority, TodoStatus } from "../types";

type Props = {
  todos: Todo[];
  loading: boolean;
  busyId: string | null;

  // edit state (มาจาก parent)
  editingId: string | null;
  editingName: string;
  editingDesc: string;
  editingPriority: TodoPriority;
  editingStatus: TodoStatus;

  // setters
  setEditingId: (v: string | null) => void;
  setEditingName: (v: string) => void;
  setEditingDesc: (v: string) => void;
  setEditingPriority: (v: TodoPriority) => void;
  setEditingStatus: (v: TodoStatus) => void;

  // actions
  startEdit: (t: Todo) => void;
  saveEdit: (id: string) => void;
  toggleDone: (t: Todo) => void;
  remove: (id: string) => void;
};

export default function TodoTable({
  todos,
  loading,
  busyId,
  editingId,
  editingName,
  editingDesc,
  editingPriority,
  editingStatus,
  setEditingId,
  setEditingName,
  setEditingDesc,
  setEditingPriority,
  setEditingStatus,
  startEdit,
  saveEdit,
  toggleDone,
  remove,
}: Props) {
  // ซ่อนทั้งบล็อกถ้าไม่มีข้อมูล
  if (todos.length === 0) return null;

  return (
    <div id="todo-table" className="mx-auto w-full max-w-4xl px-4 h-auto">
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full table-auto text-sm my-56">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">ชื่อรายการ</th>
              <th className="px-4 py-3 text-left">รายละเอียด</th>
              <th className="px-4 py-3 text-left">ความสำคัญ</th>
              <th className="px-4 py-3 text-left">สถานะ</th>
              <th className="px-4 py-3 text-center w-20">เสร็จ</th>
              <th className="px-4 py-3 text-center w-36">จัดการ</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 bg-gray-100">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : (
              todos.map((t) => {
                const rowBusy = busyId === t.id;
                return (
                  <tr key={t.id} className={`hover:bg-gray-50 ${t.status==="done"?"bg-gray-200 text-gray-400":""} `}>
                    {/* ชื่อรายการ */}
                    <td
                      className={`px-4 py-3 font-medium ${
                        t.status === "done" ? "line-through text-gray-400" : ""
                      }`}
                    >
                      {editingId === t.id ? (
                        <input
                          className="w-full rounded-md border border-gray-300 p-2 "
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          disabled={rowBusy}
                        />
                      ) : (
                        t.todo_name
                      )}
                    </td>

                    {/* รายละเอียด */}
                    <td className="px-4 py-3">
                      {editingId === t.id ? (
                        <input
                          className="w-full rounded-md border border-gray-300 p-2"
                          value={editingDesc}
                          onChange={(e) => setEditingDesc(e.target.value)}
                          disabled={rowBusy}
                        />
                      ) : (
                        t.todo_description ?? "-"
                      )}
                    </td>

                    {/* ความสำคัญ */}
                    <td className="px-4 py-3">
                      {editingId === t.id ? (
                        <select
                          className="w-full rounded-md border border-gray-300 p-2"
                          value={editingPriority ?? ""}
                          onChange={(e) =>
                            setEditingPriority(
                              (e.target.value || null) as TodoPriority
                            )
                          }
                          disabled={rowBusy}
                        >
                          <option value="">(ไม่มีความสำคัญ)</option>
                          <option value="ต่ำ">ต่ำ</option>
                          <option value="ปานกลาง">ปานกลาง</option>
                          <option value="สูง">สูง</option>
                        </select>
                      ) : (
                        t.priority ?? "-"
                      )}
                    </td>

                    {/* สถานะ */}
                    <td className="px-4 py-3">
                      {editingId === t.id ? (
                        <select
                          className="w-full rounded-md border border-gray-300 p-2"
                          value={editingStatus}
                          onChange={(e) =>
                            setEditingStatus(e.target.value as TodoStatus)
                          }
                          disabled={rowBusy}
                        >
                          <option value="todo">todo</option>
                          <option value="done">done</option>
                        </select>
                      ) : (
                        t.status
                      )}
                    </td>

                    {/* เช็กบ็อกซ์เสร็จ */}
                    <td className="px-4 py-3 text-center">
                      <input
                        type="checkbox"
                        checked={t.status === "done"}
                        onChange={() => toggleDone(t)}
                        disabled={rowBusy}
                      />
                    </td>

                    {/* ปุ่มจัดการ */}
                    <td className="px-4 py-3">
                      {editingId === t.id ? (
                        <div className="flex items-center justify-center gap-2">
                          <button
                            className="rounded-md border px-3 py-1"
                            onClick={() => saveEdit(t.id)}
                            disabled={rowBusy}
                          >
                            Save
                          </button>
                          <button
                            className="rounded-md border px-3 py-1"
                            onClick={() => setEditingId(null)}
                            disabled={rowBusy}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2">
                          <button
                            className="rounded-md border px-3 py-1"
                            onClick={() => startEdit(t)}
                            disabled={rowBusy}
                          >
                            Edit
                          </button>
                          <button
                            className="rounded-md border border-red-200 px-3 py-1 text-red-600"
                            onClick={() => remove(t.id)}
                            disabled={rowBusy}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
