"use client";

interface HeaderProps {
  onCreateTask: () => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export default function Header({
  onCreateTask,
  search,
  onSearchChange,
}: HeaderProps) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        Workspace <span>/</span> Overview
      </div>

      <div className="topbar-actions">
        <label className="search-box">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search tasks..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <kbd>⌘ K</kbd>
        </label>

        <button
          className="primary-button"
          onClick={onCreateTask}
          type="button"
        >
          <span>+</span> New task
        </button>
      </div>
    </header>
  );
}