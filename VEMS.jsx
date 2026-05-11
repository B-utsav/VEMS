import { useState } from "react";

const ACCENT = "#F5A623";
const ACCENT2 = "#E8472A";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0A0A0B;
    --surface: #111113;
    --card: #16161A;
    --border: #222228;
    --accent: #F5A623;
    --accent2: #E8472A;
    --text: #E8E8EC;
    --muted: #6B6B7A;
    --success: #2ECC71;
    --warn: #F39C12;
    --danger: #E74C3C;
    --info: #3498DB;
  }

  body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; }

  .grain {
    position: fixed; inset: 0; pointer-events: none; z-index: 9999; opacity: 0.025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  }

  .layout { display: flex; height: 100vh; overflow: hidden; }

  /* SIDEBAR */
  .sidebar {
    width: 240px; min-width: 240px; background: var(--surface);
    border-right: 1px solid var(--border); display: flex; flex-direction: column;
    padding: 0; overflow: hidden;
  }
  .logo-area {
    padding: 24px 20px 20px;
    border-bottom: 1px solid var(--border);
  }
  .logo {
    font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px;
    display: flex; align-items: center; gap: 10px; letter-spacing: -0.5px;
  }
  .logo-icon {
    width: 32px; height: 32px; background: var(--accent);
    clip-path: polygon(0 0, 70% 0, 100% 50%, 70% 100%, 0 100%, 30% 50%);
    flex-shrink: 0;
  }
  .logo span { color: var(--accent); }
  .logo-sub { font-size: 10px; color: var(--muted); font-family: 'JetBrains Mono', monospace; margin-top: 4px; letter-spacing: 2px; text-transform: uppercase; }

  .nav { padding: 16px 12px; flex: 1; }
  .nav-section { margin-bottom: 24px; }
  .nav-label { font-size: 9px; font-family: 'JetBrains Mono', monospace; letter-spacing: 3px; text-transform: uppercase; color: var(--muted); padding: 0 8px; margin-bottom: 8px; }
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: 8px;
    cursor: pointer; font-size: 13.5px; font-weight: 400; color: var(--muted);
    transition: all 0.15s; margin-bottom: 2px; border: 1px solid transparent;
  }
  .nav-item:hover { background: var(--card); color: var(--text); }
  .nav-item.active {
    background: rgba(245,166,35,0.12); color: var(--accent);
    border-color: rgba(245,166,35,0.2);
  }
  .nav-item .nav-icon { font-size: 16px; width: 18px; text-align: center; }
  .nav-badge {
    margin-left: auto; background: var(--accent2); color: white;
    font-size: 9px; font-weight: 700; border-radius: 10px; padding: 2px 6px;
    font-family: 'JetBrains Mono', monospace;
  }

  .sidebar-footer { padding: 16px 12px; border-top: 1px solid var(--border); }
  .user-row { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 8px; cursor: pointer; }
  .user-row:hover { background: var(--card); }
  .avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), var(--accent2)); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #000; flex-shrink: 0; }
  .user-name { font-size: 13px; font-weight: 500; }
  .user-role { font-size: 10px; color: var(--muted); font-family: 'JetBrains Mono', monospace; }

  /* MAIN */
  .main { flex: 1; overflow-y: auto; display: flex; flex-direction: column; }
  .topbar {
    padding: 18px 28px; display: flex; align-items: center; justify-content: space-between;
    border-bottom: 1px solid var(--border); background: var(--surface); position: sticky; top: 0; z-index: 10;
  }
  .page-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 22px; }
  .page-sub { font-size: 12px; color: var(--muted); font-family: 'JetBrains Mono', monospace; margin-top: 2px; }
  .topbar-right { display: flex; align-items: center; gap: 12px; }
  .btn {
    padding: 8px 16px; border-radius: 8px; border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500; transition: all 0.15s;
  }
  .btn-primary { background: var(--accent); color: #000; }
  .btn-primary:hover { background: #fbb93b; }
  .btn-ghost { background: var(--card); color: var(--text); border: 1px solid var(--border); }
  .btn-ghost:hover { border-color: var(--muted); }
  .search-box {
    display: flex; align-items: center; gap: 8px; background: var(--card);
    border: 1px solid var(--border); border-radius: 8px; padding: 7px 14px;
    font-size: 13px; color: var(--muted);
  }
  .search-box input { background: transparent; border: none; outline: none; color: var(--text); font-size: 13px; width: 160px; }

  .content { padding: 24px 28px; flex: 1; }

  /* STATS */
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px; }
  .stat-card {
    background: var(--card); border: 1px solid var(--border); border-radius: 12px;
    padding: 20px; position: relative; overflow: hidden;
  }
  .stat-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: var(--accent-color, var(--accent));
  }
  .stat-label { font-size: 11px; color: var(--muted); font-family: 'JetBrains Mono', monospace; letter-spacing: 1px; text-transform: uppercase; }
  .stat-value { font-family: 'Syne', sans-serif; font-size: 32px; font-weight: 800; margin: 6px 0 4px; }
  .stat-delta { font-size: 11px; color: var(--success); }
  .stat-icon { position: absolute; right: 16px; top: 16px; font-size: 22px; opacity: 0.3; }

  /* GRID LAYOUT */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
  .grid-3-1 { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; margin-bottom: 20px; }

  /* SECTION CARD */
  .section-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; }
  .section-header { padding: 18px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .section-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px; }
  .section-action { font-size: 12px; color: var(--accent); cursor: pointer; font-weight: 500; }

  /* PROJECT CARD */
  .project-list { padding: 12px; display: flex; flex-direction: column; gap: 8px; }
  .project-item {
    background: var(--surface); border: 1px solid var(--border); border-radius: 10px;
    padding: 14px 16px; cursor: pointer; transition: all 0.15s;
  }
  .project-item:hover { border-color: rgba(245,166,35,0.3); transform: translateX(2px); }
  .project-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
  .project-name { font-weight: 600; font-size: 14px; }
  .project-client { font-size: 11px; color: var(--muted); font-family: 'JetBrains Mono', monospace; margin-top: 2px; }
  .badge {
    font-size: 10px; font-weight: 600; padding: 3px 8px; border-radius: 20px;
    font-family: 'JetBrains Mono', monospace; text-transform: uppercase; letter-spacing: 0.5px;
  }
  .badge-active { background: rgba(46,204,113,0.15); color: var(--success); }
  .badge-review { background: rgba(245,166,35,0.15); color: var(--accent); }
  .badge-blocked { background: rgba(231,76,60,0.15); color: var(--danger); }
  .badge-done { background: rgba(52,152,219,0.15); color: var(--info); }
  .badge-queue { background: rgba(155,89,182,0.15); color: #9B59B6; }

  .progress-bar { height: 4px; background: var(--border); border-radius: 2px; overflow: hidden; margin-bottom: 8px; }
  .progress-fill { height: 100%; border-radius: 2px; background: linear-gradient(90deg, var(--accent), var(--accent2)); transition: width 0.6s ease; }
  .project-meta { display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: var(--muted); font-family: 'JetBrains Mono', monospace; }
  .avatars { display: flex; }
  .av-sm { width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid var(--card); margin-left: -5px; font-size: 9px; display: flex; align-items: center; justify-content: center; font-weight: 700; color: #000; }

  /* TASKS */
  .kanban { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; padding: 16px; }
  .kanban-col { background: var(--surface); border-radius: 10px; border: 1px solid var(--border); overflow: hidden; }
  .kanban-header { padding: 12px 14px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .kanban-title { font-size: 12px; font-weight: 600; font-family: 'JetBrains Mono', monospace; text-transform: uppercase; letter-spacing: 1px; }
  .kanban-count { width: 20px; height: 20px; border-radius: 50%; background: var(--border); font-size: 11px; display: flex; align-items: center; justify-content: center; color: var(--muted); }
  .kanban-tasks { padding: 10px; display: flex; flex-direction: column; gap: 8px; }
  .task-card {
    background: var(--card); border: 1px solid var(--border); border-radius: 8px;
    padding: 12px; cursor: pointer; transition: all 0.15s;
  }
  .task-card:hover { border-color: rgba(245,166,35,0.3); }
  .task-title { font-size: 13px; font-weight: 500; margin-bottom: 8px; line-height: 1.4; }
  .task-footer { display: flex; align-items: center; justify-content: space-between; }
  .task-tag { font-size: 10px; padding: 2px 6px; border-radius: 4px; font-family: 'JetBrains Mono', monospace; background: var(--surface); color: var(--muted); border: 1px solid var(--border); }
  .priority-dot { width: 6px; height: 6px; border-radius: 50%; }

  /* RENDER QUEUE */
  .render-list { padding: 0 16px 16px; }
  .render-item { padding: 14px 0; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 14px; }
  .render-item:last-child { border-bottom: none; }
  .render-thumb { width: 56px; height: 36px; border-radius: 6px; background: linear-gradient(135deg, #1a1a2e, #16213e); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
  .render-info { flex: 1; }
  .render-name { font-size: 13px; font-weight: 500; margin-bottom: 4px; }
  .render-meta { font-size: 11px; color: var(--muted); font-family: 'JetBrains Mono', monospace; }
  .render-right { text-align: right; }
  .render-pct { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: var(--accent); }
  .render-status { font-size: 10px; color: var(--muted); font-family: 'JetBrains Mono', monospace; text-transform: uppercase; }
  .mini-progress { height: 3px; background: var(--border); border-radius: 2px; margin-top: 6px; overflow: hidden; }
  .mini-fill { height: 100%; border-radius: 2px; background: var(--accent); }

  /* TIMELINE */
  .timeline { padding: 16px 20px; }
  .timeline-item { display: flex; gap: 14px; padding-bottom: 18px; position: relative; }
  .timeline-item:not(:last-child)::before { content: ''; position: absolute; left: 14px; top: 28px; bottom: 0; width: 1px; background: var(--border); }
  .t-dot { width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--accent); background: var(--card); display: flex; align-items: center; justify-content: center; font-size: 12px; flex-shrink: 0; position: relative; z-index: 1; }
  .t-content { flex: 1; padding-top: 4px; }
  .t-action { font-size: 13px; font-weight: 500; }
  .t-time { font-size: 11px; color: var(--muted); font-family: 'JetBrains Mono', monospace; margin-top: 2px; }

  /* TEAM */
  .team-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 16px; }
  .team-card { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 16px; text-align: center; }
  .team-avatar { width: 48px; height: 48px; border-radius: 50%; margin: 0 auto 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 700; color: #000; }
  .team-name { font-size: 13px; font-weight: 600; }
  .team-role { font-size: 11px; color: var(--muted); font-family: 'JetBrains Mono', monospace; margin-top: 2px; }
  .team-tasks { font-size: 11px; margin-top: 8px; color: var(--accent); font-family: 'JetBrains Mono', monospace; }

  /* TABS */
  .tabs { display: flex; gap: 4px; padding: 4px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; margin-bottom: 20px; }
  .tab { flex: 1; padding: 8px; text-align: center; cursor: pointer; border-radius: 7px; font-size: 13px; font-weight: 500; color: var(--muted); transition: all 0.15s; }
  .tab.active { background: var(--card); color: var(--text); border: 1px solid var(--border); }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }
`;

const projects = [
  { id: 1, name: "Brand Story — Horizon Labs", client: "Horizon Labs", status: "active", progress: 72, due: "May 18", team: ["#F5A623","#3498DB","#2ECC71"], tasks: 14, done: 10 },
  { id: 2, name: "Product Launch Reel", client: "NovaTech Inc.", status: "review", progress: 90, due: "May 13", team: ["#E8472A","#9B59B6"], tasks: 8, done: 7 },
  { id: 3, name: "Corporate Documentary S2", client: "Meridian Group", status: "active", progress: 35, due: "Jun 02", team: ["#F5A623","#3498DB","#E8472A","#2ECC71"], tasks: 22, done: 8 },
  { id: 4, name: "Social Media Package", client: "BloomBrand Co.", status: "blocked", progress: 58, due: "May 15", team: ["#9B59B6","#2ECC71"], tasks: 12, done: 7 },
  { id: 5, name: "Annual Report Animation", client: "Vantage Capital", status: "done", progress: 100, due: "May 08", team: ["#F5A623","#3498DB"], tasks: 9, done: 9 },
];

const tasks = {
  "Backlog": [
    { id: 1, title: "Research competitor brand films", tag: "Research", priority: "low" },
    { id: 2, title: "Write script for V3 revision", tag: "Script", priority: "med" },
    { id: 3, title: "Source B-roll drone footage", tag: "Assets", priority: "low" },
  ],
  "In Progress": [
    { id: 4, title: "Color grade Episode 3 master", tag: "Color", priority: "high" },
    { id: 5, title: "Motion graphics intro sequence", tag: "Motion", priority: "high" },
    { id: 6, title: "Audio mix — Horizon brand film", tag: "Audio", priority: "med" },
  ],
  "Review": [
    { id: 7, title: "Client approval: Product Reel v4", tag: "Client", priority: "high" },
    { id: 8, title: "QC check 4K export settings", tag: "Export", priority: "med" },
  ],
  "Done": [
    { id: 9, title: "Storyboard approved — S2 Ep1", tag: "Story", priority: "low" },
    { id: 10, title: "Stock footage licensing cleared", tag: "Legal", priority: "med" },
    { id: 11, title: "Rough cut delivered to client", tag: "Delivery", priority: "high" },
  ],
};

const renderQueue = [
  { name: "Horizon_Brand_Final_4K.mov", project: "Horizon Labs", codec: "ProRes 4444", pct: 67, status: "rendering", emoji: "🎬" },
  { name: "NovaTech_ProductReel_v4.mp4", project: "NovaTech Inc.", codec: "H.264 1080p", pct: 100, status: "complete", emoji: "✅" },
  { name: "MeridianDoc_S2E1_rough.mov", project: "Meridian Group", codec: "ProRes HQ", pct: 12, status: "queued", emoji: "⏳" },
  { name: "BloomBrand_Reels_Pack.zip", project: "BloomBrand Co.", codec: "H.265 4K", pct: 0, status: "pending", emoji: "📦" },
];

const team = [
  { name: "Alex Rivera", role: "Lead Editor", tasks: 6, color: "#F5A623", init: "AR" },
  { name: "Sam Chen", role: "Colorist", tasks: 3, color: "#3498DB", init: "SC" },
  { name: "Mia Okafor", role: "Motion Designer", tasks: 5, color: "#2ECC71", init: "MO" },
  { name: "Dev Patel", role: "Sound Engineer", tasks: 4, color: "#E8472A", init: "DP" },
  { name: "Lin Torres", role: "Cinematographer", tasks: 2, color: "#9B59B6", init: "LT" },
  { name: "Kai Nakamura", role: "Producer", tasks: 8, color: "#F39C12", init: "KN" },
];

const activity = [
  { icon: "✂️", action: "Alex exported final cut for Horizon Labs", time: "2 min ago" },
  { icon: "💬", action: "Client feedback received on NovaTech Reel v4", time: "18 min ago" },
  { icon: "🎨", action: "Color grade session started — Documentary S2", time: "1 hr ago" },
  { icon: "📤", action: "BloomBrand package delivered via Frame.io", time: "3 hr ago" },
  { icon: "✅", action: "Vantage Capital project marked complete", time: "Yesterday" },
];

const priorityColor = { high: "#E74C3C", med: "#F5A623", low: "#3498DB" };

const colColors = { "Backlog": "#6B6B7A", "In Progress": "#F5A623", "Review": "#3498DB", "Done": "#2ECC71" };

export default function VEMS() {
  const [page, setPage] = useState("dashboard");
  const [tab, setTab] = useState("list");

  const navItems = [
    { id: "dashboard", icon: "⬡", label: "Dashboard" },
    { id: "projects", icon: "🎬", label: "Projects", badge: "5" },
    { id: "tasks", icon: "⊞", label: "Tasks", badge: "11" },
    { id: "render", icon: "⚙", label: "Render Queue" },
    { id: "team", icon: "◎", label: "Team" },
    { id: "assets", icon: "◈", label: "Asset Library" },
    { id: "timeline", icon: "—", label: "Timeline" },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="grain" />
      <div className="layout">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="logo-area">
            <div className="logo">
              <div className="logo-icon" />
              <div>
                <div>VE<span>MS</span></div>
                <div className="logo-sub">Production Suite</div>
              </div>
            </div>
          </div>

          <nav className="nav">
            <div className="nav-section">
              <div className="nav-label">Navigation</div>
              {navItems.map(n => (
                <div key={n.id} className={`nav-item ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>
                  <span className="nav-icon">{n.icon}</span>
                  {n.label}
                  {n.badge && <span className="nav-badge">{n.badge}</span>}
                </div>
              ))}
            </div>

            <div className="nav-section">
              <div className="nav-label">Settings</div>
              {[{id:"settings",icon:"◎",label:"Preferences"},{id:"integrations",icon:"⇄",label:"Integrations"}].map(n => (
                <div key={n.id} className={`nav-item ${page===n.id?"active":""}`} onClick={()=>setPage(n.id)}>
                  <span className="nav-icon">{n.icon}</span>{n.label}
                </div>
              ))}
            </div>
          </nav>

          <div className="sidebar-footer">
            <div className="user-row">
              <div className="avatar">KN</div>
              <div>
                <div className="user-name">Kai Nakamura</div>
                <div className="user-role">Producer</div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main">
          <div className="topbar">
            <div>
              <div className="page-title">
                {page === "dashboard" && "Studio Dashboard"}
                {page === "projects" && "Projects"}
                {page === "tasks" && "Task Board"}
                {page === "render" && "Render Queue"}
                {page === "team" && "Team Overview"}
                {page === "assets" && "Asset Library"}
                {page === "timeline" && "Activity Timeline"}
              </div>
              <div className="page-sub">
                {new Date().toLocaleDateString("en-US", { weekday:"long", month:"long", day:"numeric", year:"numeric" })}
              </div>
            </div>
            <div className="topbar-right">
              <div className="search-box">
                <span>🔍</span>
                <input placeholder="Search projects, tasks..." />
              </div>
              <button className="btn btn-ghost">🔔</button>
              <button className="btn btn-primary">+ New Project</button>
            </div>
          </div>

          <div className="content">
            {/* DASHBOARD */}
            {page === "dashboard" && <>
              <div className="stats-grid">
                {[
                  { label:"Active Projects", value:"5", delta:"↑ 2 this month", color:"#F5A623", icon:"🎬" },
                  { label:"Open Tasks", value:"11", delta:"3 due today", color:"#E8472A", icon:"⊞" },
                  { label:"Renders Today", value:"4", delta:"2 complete", color:"#3498DB", icon:"⚙" },
                  { label:"Team Members", value:"6", delta:"All active", color:"#2ECC71", icon:"◎" },
                ].map((s,i) => (
                  <div key={i} className="stat-card" style={{"--accent-color": s.color}}>
                    <div className="stat-icon">{s.icon}</div>
                    <div className="stat-label">{s.label}</div>
                    <div className="stat-value" style={{color: s.color}}>{s.value}</div>
                    <div className="stat-delta">{s.delta}</div>
                  </div>
                ))}
              </div>

              <div className="grid-3-1">
                <div className="section-card">
                  <div className="section-header">
                    <div className="section-title">Active Projects</div>
                    <span className="section-action" onClick={()=>setPage("projects")}>View all →</span>
                  </div>
                  <div className="project-list">
                    {projects.slice(0,4).map(p => (
                      <div key={p.id} className="project-item">
                        <div className="project-top">
                          <div>
                            <div className="project-name">{p.name}</div>
                            <div className="project-client">{p.client}</div>
                          </div>
                          <span className={`badge badge-${p.status}`}>{p.status}</span>
                        </div>
                        <div className="progress-bar"><div className="progress-fill" style={{width:`${p.progress}%`}} /></div>
                        <div className="project-meta">
                          <span>{p.progress}% complete • Due {p.due}</span>
                          <div className="avatars">
                            {p.team.map((c,i) => (
                              <div key={i} className="av-sm" style={{background: c, marginLeft: i===0?0:"-5px"}}>
                                {["A","S","M","D","L","K"][i]}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{display:"flex",flexDirection:"column",gap:"20px"}}>
                  <div className="section-card">
                    <div className="section-header">
                      <div className="section-title">Render Queue</div>
                      <span className="section-action" onClick={()=>setPage("render")}>All →</span>
                    </div>
                    <div className="render-list">
                      {renderQueue.slice(0,3).map((r,i) => (
                        <div key={i} className="render-item">
                          <div className="render-thumb">{r.emoji}</div>
                          <div className="render-info">
                            <div className="render-name" style={{fontSize:"12px"}}>{r.name.split("_").slice(0,2).join(" ")}</div>
                            <div className="render-meta">{r.codec}</div>
                            <div className="mini-progress"><div className="mini-fill" style={{width:`${r.pct}%`}} /></div>
                          </div>
                          <div className="render-right">
                            <div className="render-pct" style={{fontSize:"15px"}}>{r.pct}%</div>
                            <span className={`badge badge-${r.status==="complete"?"done":r.status==="rendering"?"active":r.status==="queued"?"review":"queue"}`}>{r.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="section-card">
                    <div className="section-header"><div className="section-title">Recent Activity</div></div>
                    <div className="timeline">
                      {activity.slice(0,3).map((a,i) => (
                        <div key={i} className="timeline-item">
                          <div className="t-dot">{a.icon}</div>
                          <div className="t-content">
                            <div className="t-action">{a.action}</div>
                            <div className="t-time">{a.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="section-card">
                <div className="section-header">
                  <div className="section-title">Team Workload</div>
                  <span className="section-action" onClick={()=>setPage("team")}>Manage →</span>
                </div>
                <div className="team-grid">
                  {team.map((m,i) => (
                    <div key={i} className="team-card">
                      <div className="team-avatar" style={{background: m.color}}>{m.init}</div>
                      <div className="team-name">{m.name}</div>
                      <div className="team-role">{m.role}</div>
                      <div className="team-tasks">{m.tasks} active tasks</div>
                    </div>
                  ))}
                </div>
              </div>
            </>}

            {/* PROJECTS */}
            {page === "projects" && <>
              <div className="stats-grid" style={{gridTemplateColumns:"repeat(5,1fr)"}}>
                {[
                  {label:"Total",value:"5",color:"#6B6B7A"},
                  {label:"Active",value:"2",color:"#2ECC71"},
                  {label:"Review",value:"1",color:"#F5A623"},
                  {label:"Blocked",value:"1",color:"#E74C3C"},
                  {label:"Complete",value:"1",color:"#3498DB"},
                ].map((s,i)=>(
                  <div key={i} className="stat-card" style={{"--accent-color":s.color}}>
                    <div className="stat-label">{s.label}</div>
                    <div className="stat-value" style={{color:s.color,fontSize:"28px"}}>{s.value}</div>
                  </div>
                ))}
              </div>
              <div className="section-card">
                <div className="section-header">
                  <div className="section-title">All Projects</div>
                  <button className="btn btn-primary" style={{padding:"6px 14px",fontSize:"12px"}}>+ New Project</button>
                </div>
                <div className="project-list">
                  {projects.map(p => (
                    <div key={p.id} className="project-item">
                      <div className="project-top">
                        <div>
                          <div className="project-name">{p.name}</div>
                          <div className="project-client">{p.client} • {p.tasks} tasks ({p.done} done) • Due {p.due}</div>
                        </div>
                        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                          <div className="avatars">
                            {p.team.map((c,i)=>(
                              <div key={i} className="av-sm" style={{background:c}}>{["A","S","M","D","L"][i]}</div>
                            ))}
                          </div>
                          <span className={`badge badge-${p.status}`}>{p.status}</span>
                        </div>
                      </div>
                      <div className="progress-bar"><div className="progress-fill" style={{width:`${p.progress}%`}} /></div>
                      <div style={{fontSize:"11px",color:"var(--muted)",fontFamily:"JetBrains Mono,monospace"}}>{p.progress}% complete</div>
                    </div>
                  ))}
                </div>
              </div>
            </>}

            {/* TASKS */}
            {page === "tasks" && <>
              <div className="tabs">
                {["list","kanban"].map(t=>(
                  <div key={t} className={`tab ${tab===t?"active":""}`} onClick={()=>setTab(t)} style={{textTransform:"capitalize"}}>{t === "kanban" ? "🗂 Kanban" : "☰ List View"}</div>
                ))}
              </div>
              <div className="section-card">
                <div className="section-header">
                  <div className="section-title">Task Board</div>
                  <button className="btn btn-primary" style={{padding:"6px 14px",fontSize:"12px"}}>+ Add Task</button>
                </div>
                <div className="kanban">
                  {Object.entries(tasks).map(([col,items])=>(
                    <div key={col} className="kanban-col">
                      <div className="kanban-header">
                        <span className="kanban-title" style={{color:colColors[col]}}>{col}</span>
                        <span className="kanban-count">{items.length}</span>
                      </div>
                      <div className="kanban-tasks">
                        {items.map(t=>(
                          <div key={t.id} className="task-card">
                            <div className="task-title">{t.title}</div>
                            <div className="task-footer">
                              <span className="task-tag">{t.tag}</span>
                              <div className="priority-dot" style={{background:priorityColor[t.priority],boxShadow:`0 0 6px ${priorityColor[t.priority]}`}} title={t.priority+" priority"} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>}

            {/* RENDER QUEUE */}
            {page === "render" && <>
              <div className="stats-grid">
                {[
                  {label:"In Queue",value:"4",color:"#F5A623",icon:"⚙"},
                  {label:"Rendering",value:"1",color:"#3498DB",icon:"▶"},
                  {label:"Complete",value:"1",color:"#2ECC71",icon:"✅"},
                  {label:"Est. Time",value:"2.4h",color:"#9B59B6",icon:"⏱"},
                ].map((s,i)=>(
                  <div key={i} className="stat-card" style={{"--accent-color":s.color}}>
                    <div className="stat-icon">{s.icon}</div>
                    <div className="stat-label">{s.label}</div>
                    <div className="stat-value" style={{color:s.color}}>{s.value}</div>
                  </div>
                ))}
              </div>
              <div className="section-card">
                <div className="section-header">
                  <div className="section-title">Render Queue</div>
                  <button className="btn btn-primary" style={{padding:"6px 14px",fontSize:"12px"}}>+ Add Render Job</button>
                </div>
                <div className="render-list" style={{padding:"0 20px 16px"}}>
                  {renderQueue.map((r,i)=>(
                    <div key={i} className="render-item">
                      <div className="render-thumb" style={{width:"64px",height:"40px",fontSize:"22px"}}>{r.emoji}</div>
                      <div className="render-info">
                        <div className="render-name">{r.name}</div>
                        <div className="render-meta">{r.project} • {r.codec}</div>
                        <div className="mini-progress" style={{marginTop:"8px"}}><div className="mini-fill" style={{width:`${r.pct}%`}} /></div>
                      </div>
                      <div className="render-right">
                        <div className="render-pct">{r.pct}%</div>
                        <div className="render-status">{r.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>}

            {/* TEAM */}
            {page === "team" && <>
              <div className="section-card" style={{marginBottom:"20px"}}>
                <div className="section-header">
                  <div className="section-title">Team Members</div>
                  <button className="btn btn-primary" style={{padding:"6px 14px",fontSize:"12px"}}>+ Invite Member</button>
                </div>
                <div style={{padding:"16px",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"16px"}}>
                  {team.map((m,i)=>(
                    <div key={i} style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"12px",padding:"20px",display:"flex",alignItems:"center",gap:"16px"}}>
                      <div style={{width:"52px",height:"52px",borderRadius:"50%",background:m.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"18px",fontWeight:"700",color:"#000",flexShrink:0}}>{m.init}</div>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:"600",fontSize:"15px"}}>{m.name}</div>
                        <div style={{fontSize:"11px",color:"var(--muted)",fontFamily:"JetBrains Mono",marginTop:"2px"}}>{m.role}</div>
                        <div style={{marginTop:"8px",display:"flex",gap:"6px"}}>
                          <span className="badge badge-active">{m.tasks} tasks</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section-card">
                <div className="section-header"><div className="section-title">Recent Activity</div></div>
                <div className="timeline">
                  {activity.map((a,i)=>(
                    <div key={i} className="timeline-item">
                      <div className="t-dot">{a.icon}</div>
                      <div className="t-content">
                        <div className="t-action">{a.action}</div>
                        <div className="t-time">{a.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>}

            {/* ASSETS */}
            {page === "assets" && <>
              <div className="section-card">
                <div className="section-header">
                  <div className="section-title">Asset Library</div>
                  <button className="btn btn-primary" style={{padding:"6px 14px",fontSize:"12px"}}>+ Upload Asset</button>
                </div>
                <div style={{padding:"20px",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"14px"}}>
                  {[
                    {name:"Horizon_Raw_4K.mov",type:"Video",size:"24.6 GB",emoji:"🎥"},
                    {name:"Brand_Kit_v3.zip",type:"Package",size:"1.2 GB",emoji:"📦"},
                    {name:"Interview_B.wav",type:"Audio",size:"840 MB",emoji:"🎵"},
                    {name:"Drone_Footage.mov",type:"Video",size:"18.3 GB",emoji:"🚁"},
                    {name:"Logo_Animation.aep",type:"AE Project",size:"560 MB",emoji:"✨"},
                    {name:"Color_LUT_Pack.cube",type:"LUT",size:"12 MB",emoji:"🎨"},
                    {name:"Music_Score_v2.mp3",type:"Audio",size:"48 MB",emoji:"🎶"},
                    {name:"Title_Cards.mogrt",type:"Motion",size:"96 MB",emoji:"🅰"},
                  ].map((a,i)=>(
                    <div key={i} style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"10px",padding:"14px",cursor:"pointer",transition:"all 0.15s"}}
                      onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(245,166,35,0.4)"}}
                      onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)"}}>
                      <div style={{fontSize:"28px",marginBottom:"10px"}}>{a.emoji}</div>
                      <div style={{fontSize:"12px",fontWeight:"600",marginBottom:"4px"}}>{a.name}</div>
                      <div style={{display:"flex",justifyContent:"space-between"}}>
                        <span className="badge badge-review">{a.type}</span>
                        <span style={{fontSize:"10px",color:"var(--muted)",fontFamily:"JetBrains Mono"}}>{a.size}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>}

            {/* TIMELINE */}
            {(page === "timeline" || page === "settings" || page === "integrations") && <>
              <div className="section-card">
                <div className="section-header"><div className="section-title">Activity Log</div></div>
                <div className="timeline">
                  {[...activity,...activity].map((a,i)=>(
                    <div key={i} className="timeline-item">
                      <div className="t-dot">{a.icon}</div>
                      <div className="t-content">
                        <div className="t-action">{a.action}</div>
                        <div className="t-time">{a.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>}
          </div>
        </main>
      </div>
    </>
  );
}
