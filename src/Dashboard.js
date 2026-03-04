import { useState } from "react";

const kpis = [
  { id: 1, label: "% автоматизированных процессов", value: 43, target: 80, unit: "%", icon: "⚙️" },
  { id: 2, label: "Пользователей цифровых систем", value: 1240, target: 2000, unit: "чел", icon: "👥" },
  { id: 3, label: "Время обработки заявлений", value: 3.2, target: 1, unit: "дней", icon: "⏱️", reverse: true },
  { id: 4, label: "Удовлетворённость пользователей", value: 72, target: 90, unit: "%", icon: "😊" },
  { id: 5, label: "Инвестиции в цифровизацию", value: 12.4, target: 20, unit: "млн ₸", icon: "💰" },
];

const faculties = [
  { name: "Факультет IT", score: 87, badge: "🥇" },
  { name: "Экономический ф-т", score: 74, badge: "🥈" },
  { name: "Юридический ф-т", score: 61, badge: "🥉" },
  { name: "Медицинский ф-т", score: 55, badge: "" },
  { name: "Педагогический ф-т", score: 48, badge: "" },
];

const progressColor = (val, target, reverse) => {
  const pct = reverse ? (target / val) * 100 : (val / target) * 100;
  if (pct >= 80) return "#22c55e";
  if (pct >= 50) return "#f59e0b";
  return "#ef4444";
};

const getPct = (val, target, reverse) => {
  const pct = reverse ? (target / val) * 100 : (val / target) * 100;
  return Math.min(Math.round(pct), 100);
};

export default function Dashboard() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "sans-serif" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(to right, #0f766e, #0891b2)", color: "white", padding: "16px 24px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, textTransform: "uppercase", letterSpacing: 2, marginBottom: 4 }}>
          Университет — Цифровая трансформация
        </div>
        <h1 style={{ margin: 0, fontSize: 20, fontWeight: "bold" }}>📊 Дашборд цифровой зрелости</h1>
      </div>

      <div style={{ padding: 24 }}>

        {/* KPI Cards */}
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "#334155", marginBottom: 16 }}>Ключевые показатели (KPI)</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
          {kpis.map(k => {
            const pct = getPct(k.value, k.target, k.reverse);
            const color = progressColor(k.value, k.target, k.reverse);
            return (
              <div key={k.id} onClick={() => setSelected(selected?.id === k.id ? null : k)}
                style={{ background: "white", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", cursor: "pointer",
                  border: selected?.id === k.id ? `2px solid ${color}` : "2px solid transparent" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <span style={{ fontSize: 24 }}>{k.icon}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color, background: color + "20", padding: "2px 8px", borderRadius: 99 }}>
                    {pct}%
                  </span>
                </div>
                <div style={{ fontSize: 13, color: "#64748b", marginBottom: 8 }}>{k.label}</div>
                <div style={{ fontSize: 22, fontWeight: "bold", color: "#1e293b", marginBottom: 8 }}>
                  {k.value} <span style={{ fontSize: 13, color: "#94a3b8" }}>{k.unit}</span>
                </div>
                <div style={{ background: "#f1f5f9", borderRadius: 99, height: 6, marginBottom: 4 }}>
                  <div style={{ height: 6, borderRadius: 99, width: `${pct}%`, background: color, transition: "width 0.5s" }} />
                </div>
                <div style={{ fontSize: 11, color: "#94a3b8" }}>Цель: {k.target} {k.unit}</div>
              </div>
            );
          })}
        </div>

        {/* Selected KPI detail */}
        {selected && (
          <div style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 32, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", borderLeft: `4px solid ${progressColor(selected.value, selected.target, selected.reverse)}` }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{selected.icon} {selected.label}</div>
            <div style={{ fontSize: 14, color: "#64748b" }}>
              Текущее значение: <b style={{ color: "#1e293b" }}>{selected.value} {selected.unit}</b> из целевых <b>{selected.target} {selected.unit}</b>.
              {getPct(selected.value, selected.target, selected.reverse) >= 80
                ? " ✅ Показатель в норме — хороший результат!"
                : getPct(selected.value, selected.target, selected.reverse) >= 50
                ? " ⚠️ Показатель требует внимания — есть над чем работать."
                : " 🔴 Показатель критический — необходимы срочные меры."}
            </div>
          </div>
        )}

        {/* Gamification */}
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "#334155", marginBottom: 16 }}>🏆 Рейтинг факультетов по цифровизации</h2>
        <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", marginBottom: 32 }}>
          {faculties.map((f, i) => (
            <div key={f.name} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: i < faculties.length - 1 ? 16 : 0 }}>
              <div style={{ width: 28, textAlign: "center", fontSize: 18 }}>{f.badge || `${i + 1}`}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: "#1e293b" }}>{f.name}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#0f766e" }}>{f.score}%</span>
                </div>
                <div style={{ background: "#f1f5f9", borderRadius: 99, height: 8 }}>
                  <div style={{ height: 8, borderRadius: 99, width: `${f.score}%`, background: i === 0 ? "#f59e0b" : i === 1 ? "#94a3b8" : i === 2 ? "#b45309" : "#0891b2" }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: "linear-gradient(to right, #0f766e, #0891b2)", borderRadius: 12, padding: 20, color: "white" }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>📈 Общий индекс цифровой зрелости</div>
          <div style={{ fontSize: 40, fontWeight: "bold", marginBottom: 4 }}>62<span style={{ fontSize: 20 }}>/100</span></div>
          <div style={{ fontSize: 13, opacity: 0.8 }}>Университет находится на стадии «Развивающийся» — активный рост цифровизации</div>
        </div>
      </div>
    </div>
  );
}