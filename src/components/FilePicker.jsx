import React, { useEffect, useRef, useState } from "react";
import { listDefaultFiles, uploadFile, useDefaultFile } from "../api.js";

export default function FilePicker({ onClose, onIndexed }) {
  const [defaults, setDefaults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    listDefaultFiles().then(setDefaults).catch(() => setDefaults([]));
  }, []);

  async function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setStatus(`Indexing "${file.name}"…`);
    try {
      const result = await uploadFile(file);
      setStatus(`Indexed ${result.chunks_indexed} chunks from ${result.filename}`);
      onIndexed?.(result.filename);
    } catch (err) {
      setStatus(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleUseDefault(filename) {
    setLoading(true);
    setStatus(`Indexing "${filename}"…`);
    try {
      const result = await useDefaultFile(filename);
      setStatus(`Indexed ${result.chunks_indexed} chunks from ${result.filename}`);
      onIndexed?.(result.filename);
    } catch (err) {
      setStatus(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add knowledge</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="modal-body">
          <section className="modal-section">
            <p className="modal-label">Upload from your computer</p>
            <button
              className="btn secondary"
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
            >
              Choose file…
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,.pdf,.docx,.csv"
              style={{ display: "none" }}
              onChange={handleUpload}
            />
          </section>

          <div className="modal-divider">or</div>

          <section className="modal-section">
            <p className="modal-label">Use a default document</p>
            {defaults.length === 0 && <p className="modal-empty">No default files found.</p>}
            <ul className="default-file-list">
              {defaults.map((f) => (
                <li key={f.filename}>
                  <span>{f.filename}</span>
                  <button
                    className="btn tiny"
                    disabled={loading}
                    onClick={() => handleUseDefault(f.filename)}
                  >
                    Use
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {status && <p className="modal-status">{status}</p>}
        </div>
      </div>
    </div>
  );
}
