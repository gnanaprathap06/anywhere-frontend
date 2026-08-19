const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function sendChat({ query, history, useWebSearch, useRag }) {
  const res = await fetch(`${API_BASE}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query,
      history,
      use_web_search: useWebSearch,
      use_rag: useRag,
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `Request failed (${res.status})`);
  }
  return res.json();
}

export async function listDefaultFiles() {
  const res = await fetch(`${API_BASE}/api/files/defaults`);
  if (!res.ok) throw new Error("Failed to list default files");
  return res.json();
}

export async function useDefaultFile(filename) {
  const res = await fetch(`${API_BASE}/api/files/use-default/${encodeURIComponent(filename)}`, {
    method: "POST",
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to index default file");
  }
  return res.json();
}

export async function uploadFile(file) {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${API_BASE}/api/files/upload`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Upload failed");
  }
  return res.json();
}
