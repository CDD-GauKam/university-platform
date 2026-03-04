import { useState } from "react";

const initialProjects = [
  {
    id: 1,
    name: "Внедрение LMS (Moodle)",
    department: "Учебный отдел",
    owner: "Иванова А.С.",
    deadline: "2026-06-30",
    status: "В работе",
    progress: 60,
    tasks: [
      { id: 1, title: "Анализ требований", status: "Готово", assignee: "Иванова А.С." },
      { id: 2, title: "Настройка сервера", status: "Готово", assignee: "Петров И.В." },
      { id: 3, title: "Загрузка курсов", status: "В работе", assignee: "Сидорова М.П." },
      { id: 4, title: "Обучение преподавателей", status: "Не начато", assignee: "Иванова А.С." },
    ],
  },
  {
    id: 2,
    name: "Электронный документооборот",
    department: "Деканат",
    owner: "Смирнов Д.О.",
    deadline: "2026-09-01",
    status: "Планирование",
    progress: 20,
    tasks: [
      { id: 1, title: "Выбор платформы", status: "Готово", assignee: "Смирнов Д.О." },
      { id: 2, title: "ТЗ и согласование", status: "В работе", assignee: "Козлова Е.Н." },
      { id: 3, title: "Разработка", status: "Не начато", assignee: "—" },
      { id: 4, title: "Тестирование", status: "Не начато", assignee: "—" },
    ],
  },
  {
    id: 3,
    name: "Цифровой пропуск и СКУД",
    department: "Служба безопасности",
    owner: "Григорьев В.А.",
    deadline: "2026-04-15",
    status: "Завершён",
    progress: 100,
    tasks: [
      { id: 1, title: "Закупка оборудования", status: "Готово", assignee: "Григорьев В.А." },
      { id: 2, title: "Монтаж", status: "Готово", assignee: "Тех. отдел" },
      { id: 3, title: "Интеграция с 1С", status: "Готово", assignee: "Петров И.В." },
      { id: 4, title: "Запуск", status: "Готово", assignee: "Григорьев В.А." },
    ],
  },
];

const statusColor = {
  "Готово": { bg: "#dcfce7", color: "#15803d" },
  "В работе": { bg: "#dbeafe", color: "#1d4ed8" },
  "Не начато": { bg: "#f3f4f6", color: "#6b7280" },
  "Завершён": { bg: "#bbf7d0", color: "#166534" },
  "Планирование": { bg: "#fef9c3", color: "#a16207" },
};

const progressColor = (p) => p === 100 ? "#22c55e" : p >= 50 ? "#3b82f6" : "#facc15";

export default function App() {
  const [view, setView] = useState("kanban");
  const [projects, setProjects] = useState(initialProjects);
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", assignee: "" });

  const columns = ["Планирование", "В работе", "Завершён"];

  const addTask = (projId) => {
    if (!newTask.title) return;
    setProjects(prev => prev.map(p =>
      p.id === projId
        ? { ...p, tasks: [...p.tasks, { id: Date.now(), title: newTask.title, status: "Не начато", assignee: newTask.assignee || "—" }] }
        : p
    ));
    setNewTask({ title: "", assignee: "" });
    setShowForm(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "sans-serif" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(to right, #4338ca, #2563eb)", color: "white", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, opacity: 0.7, textTransform: "uppercase", letterSpacing: 2, marginBottom: 4 }}>Университет — Цифровая трансформация</div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: "bold" }}>📋 Project Management</h1>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["kanban", "list"].map(v => (
            <button key={v} onClick={() => setView(v)}
              style={{ padding: "6px 14px", borderRadius: 6, border: "none", cursor: "pointer", fontWeight: 500, fontSize: 13,
                background: view === v ? "white" : "#4f46e5", color: view === v ? "#4338ca" : "white" }}>
              {v === "kanban" ? "🗂 Канбан" : "📄 Список"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: 24 }}>
        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Всего проектов", value: projects.length, icon: "📁" },
            { label: "В работе", value: projects.filter(p => p.status === "В работе").length, icon: "⚙️" },
            { label: "Завершено", value: projects.filter(p => p.status === "Завершён").length, icon: "✅" },
          ].map(s => (
            <div key={s.label} style={{ background: "white", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 28 }}>{s.icon}</span>
              <div>
                <div style={{ fontSize: 24, fontWeight: "bold", color: "#1e293b" }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#94a3b8" }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Kanban */}
        {view === "kanban" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {columns.map(col => (
              <div key={col} style={{ background: "white", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
                <span style={{ ...statusColor[col], padding: "2px 8px", borderRadius: 4, fontSize: 12, fontWeight: 600, display: "inline-block", marginBottom: 12, background: statusColor[col].bg, color: statusColor[col].color }}>{col}</span>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {projects.filter(p => p.status === col).map(p => (
                    <div key={p.id} onClick={() => setSelected(p)}
                      style={{ border: "1px solid #f1f5f9", borderRadius: 10, padding: 12, cursor: "pointer" }}>
                      <div style={{ fontWeight: 600, color: "#1e293b", fontSize: 14, marginBottom: 4 }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 8 }}>{p.department} · {p.owner}</div>
                      <div style={{ background: "#f1f5f9", borderRadius: 99, height: 6, marginBottom: 4 }}>
                        <div style={{ height: 6, borderRadius: 99, width: `${p.progress}%`, background: progressColor(p.progress) }} />
                      </div>
                      <div style={{ fontSize: 11, color: "#94a3b8" }}>{p.progress}% · до {p.deadline}</div>
                    </div>
                  ))}
                  {projects.filter(p => p.status === col).length === 0 && (
                    <div style={{ fontSize: 12, color: "#cbd5e1", textAlign: "center", padding: 16 }}>Нет проектов</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List */}
        {view === "list" && (
          <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead>
                <tr style={{ background: "#f8fafc", color: "#94a3b8", fontSize: 12, textTransform: "uppercase" }}>
                  {["Проект", "Отдел", "Ответственный", "Срок", "Прогресс", "Статус"].map(h => (
                    <th key={h} style={{ padding: "12px 16px", textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {projects.map(p => (
                  <tr key={p.id} onClick={() => setSelected(p)}
                    style={{ borderTop: "1px solid #f1f5f9", cursor: "pointer" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 600, color: "#1e293b" }}>{p.name}</td>
                    <td style={{ padding: "12px 16px", color: "#64748b" }}>{p.department}</td>
                    <td style={{ padding: "12px 16px", color: "#64748b" }}>{p.owner}</td>
                    <td style={{ padding: "12px 16px", color: "#64748b" }}>{p.deadline}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 80, background: "#f1f5f9", borderRadius: 99, height: 6 }}>
                          <div style={{ height: 6, borderRadius: 99, width: `${p.progress}%`, background: progressColor(p.progress) }} />
                        </div>
                        <span style={{ fontSize: 12, color: "#94a3b8" }}>{p.progress}%</span>
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 12, fontWeight: 500, background: statusColor[p.status].bg, color: statusColor[p.status].color }}>{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 16 }}>
          <div style={{ background: "white", borderRadius: 16, width: "100%", maxWidth: 480, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <div style={{ background: "linear-gradient(to right, #4f46e5, #3b82f6)", color: "white", padding: "16px 24px", borderRadius: "16px 16px 0 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontWeight: "bold", fontSize: 17 }}>{selected.name}</div>
                <div style={{ fontSize: 12, opacity: 0.8 }}>{selected.department} · {selected.owner}</div>
              </div>
              <button onClick={() => { setSelected(null); setShowForm(false); }} style={{ background: "none", border: "none", color: "white", fontSize: 20, cursor: "pointer", opacity: 0.7 }}>✕</button>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 14, color: "#64748b" }}>
                <span>Срок: <b style={{ color: "#1e293b" }}>{selected.deadline}</b></span>
                <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 12, fontWeight: 500, background: statusColor[selected.status].bg, color: statusColor[selected.status].color }}>{selected.status}</span>
              </div>
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#94a3b8", marginBottom: 4 }}>
                  <span>Прогресс</span><span>{selected.progress}%</span>
                </div>
                <div style={{ background: "#f1f5f9", borderRadius: 99, height: 8 }}>
                  <div style={{ height: 8, borderRadius: 99, width: `${selected.progress}%`, background: progressColor(selected.progress) }} />
                </div>
              </div>
              <div style={{ fontWeight: 600, color: "#1e293b", fontSize: 14, marginBottom: 8 }}>Задачи</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
                {selected.tasks.map(t => (
                  <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f8fafc", borderRadius: 8, padding: "8px 12px" }}>
                    <div>
                      <div style={{ fontSize: 14, color: "#1e293b" }}>{t.title}</div>
                      <div style={{ fontSize: 12, color: "#94a3b8" }}>{t.assignee}</div>
                    </div>
                    <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 12, fontWeight: 500, background: statusColor[t.status].bg, color: statusColor[t.status].color }}>{t.status}</span>
                  </div>
                ))}
              </div>
              {showForm ? (
                <div style={{ border: "1px solid #e0e7ff", borderRadius: 8, padding: 12, background: "#eef2ff" }}>
                  <input style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: 6, padding: "6px 10px", fontSize: 14, marginBottom: 8, boxSizing: "border-box" }}
                    placeholder="Название задачи" value={newTask.title}
                    onChange={e => setNewTask({ ...newTask, title: e.target.value })} />
                  <input style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: 6, padding: "6px 10px", fontSize: 14, marginBottom: 8, boxSizing: "border-box" }}
                    placeholder="Ответственный" value={newTask.assignee}
                    onChange={e => setNewTask({ ...newTask, assignee: e.target.value })} />
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => addTask(selected.id)}
                      style={{ flex: 1, background: "#4f46e5", color: "white", border: "none", borderRadius: 6, padding: "8px 0", cursor: "pointer", fontSize: 14 }}>Добавить</button>
                    <button onClick={() => setShowForm(false)}
                      style={{ flex: 1, background: "#f1f5f9", color: "#64748b", border: "none", borderRadius: 6, padding: "8px 0", cursor: "pointer", fontSize: 14 }}>Отмена</button>
                  </div>
                </div>
              ) : (
                <button onClick={() => setShowForm(true)}
                  style={{ width: "100%", border: "2px dashed #c7d2fe", color: "#6366f1", background: "none", borderRadius: 8, padding: "10px 0", cursor: "pointer", fontSize: 14 }}>
                  + Добавить задачу
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}