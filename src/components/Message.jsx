import React from "react";
import ReactMarkdown from "react-markdown";

const ROUTE_LABEL = {
  rag: "Knowledge base",
  web_search: "Web search",
  llm: "Model knowledge",
  hybrid: "Knowledge base + Web",
};

export default function Message({ role, content, route, sources, pending }) {
  const isUser = role === "user";
  return (
    <div className={`message-row ${isUser ? "user" : "assistant"}`}>
      <div className={`avatar ${isUser ? "user" : "assistant"}`}>{isUser ? "U" : "A"}</div>
      <div className="message-content">
        {!isUser && route && !pending && (
          <span className={`route-badge route-${route}`}>{ROUTE_LABEL[route] || route}</span>
        )}
        <div className="message-text">
          {pending ? (
            <span className="typing-dots">
              <span></span>
              <span></span>
              <span></span>
            </span>
          ) : (
            <ReactMarkdown>{content}</ReactMarkdown>
          )}
        </div>

        {!pending && sources && sources.length > 0 && (
          <details className="sources-block">
            <summary>{sources.length} source{sources.length > 1 ? "s" : ""}</summary>
            <ul>
              {sources.map((s, i) => (
                <li key={i}>
                  <span className={`source-tag ${s.type}`}>{s.type === "rag" ? "KB" : "Web"}</span>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noreferrer">
                      {s.title}
                    </a>
                  ) : (
                    <span>{s.title}</span>
                  )}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
