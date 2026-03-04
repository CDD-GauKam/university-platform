import { useState } from "react";

const categories = ["Все", "Стратегия", "Инструкции", "FAQ", "Видеоуроки", "Регламенты"];

const docs = [
  { id: 1, title: "Стратегия цифровой трансформации 2024-2026", category: "Стратегия", type: "📄", date: "01.03.2024", desc: "Основной документ стратегии цифровизации университета на 3 года." },
  { id: 2, title: "Инструкция по работе в LMS Moodle", category: "Инструкции", type: "📋", date: "15.01.2025", desc: "Пошаговое руководство для преподавателей по загрузке курсов и работе со студентами." },
  { id: 3, title: "FAQ: Электронный документооборот", category: "FAQ", type: "❓", date: "10.02.2025", desc: "Ответы на часто задаваемые вопросы по системе электронного документооборота." },
  { id: 4, title: "Видеоурок: Как подать заявление онлайн", category: "Видеоуроки", type: "🎥", date: "05.03.2025", desc: "Видеоинструкция для сотрудников по подаче заявлений через портал." },
  { id: 5, title: "Регламент работы с персональными данными", category: "Регламенты", type: "📜", date: "20.12.2024", desc: "Правила обработки и хранения персональных данных сотрудников и студентов." },
  { id: 6, title: "Инструкция по цифровому пропуску СКУД", category: "Инструкции", type: "📋", date: "01.04.2025", desc: "Руководство по использованию системы контроля доступа и цифрового пропуска." },
  { id: 7, title: "Стратегия развития IT-инфраструктуры", category: "Стратегия", type: "📄", date: "15.02.2024", desc: "План модернизации серверной инфраструктуры и сетевого оборудования." },
  { id: 8, title: "FAQ: Часто задаваемые вопросы по порталу", category: "FAQ", type: "❓", date: "28.02.2025", desc: "Ответы на вопросы по работе с университетским порталом для сотрудников." },
  { id: 9, title: "Видеоурок: Работа в системе 1С", category: "Видеоуроки", type: "🎥", date: "10.01.2025", desc: "Обучающее видео по основным функциям системы 1С для бухгалтерии." },
];

export default function KnowledgeBase() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Все");
  const [selected, setSelected] = useState(null);

  const filtered = docs.filter(d => {
    const matchCat = activeCategory === "Все" || d.category === activeCategory;
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "sans-serif" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(to right, #7c3aed, #a855f7)", color: "white", padding: "16px 24px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, textTransform: "uppercase", letterSpacing: 2, marginBottom: 4 }}>
          Университет — Цифровая трансформация
        </div>
        <h1 style={{ margin: 0, fontSize: 20, fontWeight: "bold" }}>📚 База знаний</h1>
      </div>

      <div style={{ padding: 24 }}>
        {/* Search */}
        <div style={{ marginBottom: 20 }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Поиск по документам..."
            style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: "1px solid #e2e8f0",
              fontSize: 14, boxSizing: "border-box", outline: "none", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
          />
        </div>

        {/* Categories */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              style={{ padding: "6px 16px", borderRadius: 99, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 500,
                background: activeCategory === cat ? "#7c3aed" : "#e2e8f0",
                color: activeCategory === cat ? "white" : "#475569" }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 16 }}>
          Найдено документов: <b style={{ color: "#334155" }}>{filtered.length}</b>
        </div>

        {/* Documents Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {filtered.map(doc => (
            <div key={doc.id} onClick={() => setSelected(doc)}
              style={{ background: "white", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                cursor: "pointer", border: "2px solid transparent", transition: "all 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#a855f7"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "transparent"}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{doc.type}</div>
              <div style={{ fontWeight: 600, color: "#1e293b", fontSize: 14, marginBottom: 6, lineHeight: 1.4 }}>{doc.title}</div>
              <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 8 }}>{doc.desc}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 11, background: "#f3e8ff", color: "#7c3aed", padding: "2px 8px", borderRadius: 99, fontWeight: 500 }}>
                  {doc.category}
                </span>
                <span style={{ fontSize: 11, color: "#cbd5e1" }}>{doc.date}</span>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: 40, color: "#94a3b8" }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🔍</div>
            <div>Ничего не найдено. Попробуйте другой запрос.</div>
          </div>
        )}
      </div>

      {/* Modal */}
      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex",
          alignItems: "center", justifyContent: "center", zIndex: 50, padding: 16 }}>
          <div style={{ background: "white", borderRadius: 16, width: "100%", maxWidth: 480, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <div style={{ background: "linear-gradient(to right, #7c3aed, #a855f7)", color: "white",
              padding: "16px 24px", borderRadius: "16px 16px 0 0", display: "flex", justifyContent: "space-between" }}>
              <div style={{ fontWeight: "bold", fontSize: 16 }}>{selected.type} {selected.title}</div>
              <button onClick={() => setSelected(null)}
                style={{ background: "none", border: "none", color: "white", fontSize: 20, cursor: "pointer", opacity: 0.7 }}>✕</button>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ fontSize: 14, color: "#475569", marginBottom: 16, lineHeight: 1.6 }}>{selected.desc}</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                <span style={{ fontSize: 12, background: "#f3e8ff", color: "#7c3aed", padding: "4px 12px", borderRadius: 99 }}>{selected.category}</span>
                <span style={{ fontSize: 12, background: "#f1f5f9", color: "#64748b", padding: "4px 12px", borderRadius: 99 }}>📅 {selected.date}</span>
              </div>
              <button style={{ width: "100%", background: "#7c3aed", color: "white", border: "none",
                borderRadius: 8, padding: "12px 0", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>
                📥 Открыть документ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}