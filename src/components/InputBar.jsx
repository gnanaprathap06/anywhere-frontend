import React, { useRef, useState } from "react";

export default function InputBar({
  onSend,
  disabled,
  onOpenFilePicker,
  useWebSearch,
  setUseWebSearch,
  useRag,
  setUseRag,
}) {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  function autoGrow(e) {
    setValue(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 200) + "px";
  }

  return (
    <form className="input-bar" onSubmit={handleSubmit}>
      <div className="input-toolbar">
        <button
          type="button"
          className="icon-btn"
          title="Add knowledge (upload or default file)"
          onClick={onOpenFilePicker}
        >
          📎
        </button>
        <label className="toggle-pill">
          <input type="checkbox" checked={useRag} onChange={(e) => setUseRag(e.target.checked)} />
          Knowledge base
        </label>
        <label className="toggle-pill">
          <input
            type="checkbox"
            checked={useWebSearch}
            onChange={(e) => setUseWebSearch(e.target.checked)}
          />
          Web search
        </label>
      </div>
      <div className="input-row">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={autoGrow}
          onKeyDown={handleKeyDown}
          placeholder="Message Anywhere…"
          rows={1}
          disabled={disabled}
        />
        <button type="submit" className="send-btn" disabled={disabled || !value.trim()}>
          ↑
        </button>
      </div>
    </form>
  );
}
