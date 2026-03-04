import { useState } from "react";
import ProjectManagement from "./ProjectManagement";
import Dashboard from "./Dashboard";
import KnowledgeBase from "./KnowledgeBase";

export default function App() {
  const [page, setPage] = useState("projects");

  const nav = [
    { id: "projects", label: "📋 Проекты", color: "#6366f1" },
    { id: "dashboard", label: "📊 Дашборд KPI", color: "#0891b2" },
    { id: "knowledge", label: "📚 База знаний", color: "#7c3aed" },
  ];

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <div style={{ background: "#1e293b", padding: "10px 24px", display: "flex", gap: 8 }}>
        {nav.map(n => (
          <button key={n.id} onClick={() => setPage(n.id)}
            style={{ padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer",
              fontWeight: 600, fontSize: 13, color: "white",
              background: page === n.id ? n.color : "#334155" }}>
            {n.label}
          </button>
        ))}
      </div>
      {page === "projects" && <ProjectManagement />}
      {page === "dashboard" && <Dashboard />}
      {page === "knowledge" && <KnowledgeBase />}
    </div>
  );
}