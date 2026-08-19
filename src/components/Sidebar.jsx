import React from "react";

export default function Sidebar({ onNewChat, indexedFiles }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-mark">A</span>
        <span className="brand-name">Anywhere</span>
      </div>

      <button className="btn primary new-chat-btn" onClick={onNewChat}>
        + New chat
      </button>

      <div className="sidebar-section">
        <p className="sidebar-heading">Knowledge indexed</p>
        {indexedFiles.length === 0 ? (
          <p className="sidebar-empty">No files indexed yet. Use the 📎 button to add one.</p>
        ) : (
          <ul className="sidebar-file-list">
            {indexedFiles.map((f, i) => (
              <li key={i} title={f}>
                {f}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="sidebar-footer">
        <p>Groq · Pinecone · Tavily</p>
      </div>
    </aside>
  );
}
