"use client";

const navigation = [
  { label: "Overview", icon: "◫" },
  { label: "My Tasks", icon: "☷" },
  { label: "Completed", icon: "✓" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">T</div>
        <span>taskflow<span className="brand-period">.</span></span>
      </div>

      <div className="workspace-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        {navigation.map((item, index) => (
          <button
            key={item.label}
            className={`nav-item ${index === 0 ? "active" : ""}`}
            type="button"
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="profile-avatar">AT</div>
        <div className="profile-info">
          <strong>My Workspace</strong>
          <span>Personal account</span>
        </div>
        <span className="profile-menu">···</span>
      </div>
    </aside>
  );
}