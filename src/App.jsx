import React, { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Message from "./components/Message.jsx";
import InputBar from "./components/InputBar.jsx";
import FilePicker from "./components/FilePicker.jsx";
import { sendChat } from "./api.js";

const WELCOME = {
  role: "assistant",
  content:
    "Hi, I'm **Anywhere** — ask me anything. I can pull answers from an uploaded knowledge base, search the live web, or just use what I already know, depending on what your question needs.",
  route: null,
  sources: [],
};

export default function App() {
  const [messages, setMessages] = useState([WELCOME]);
  const [pending, setPending] = useState(false);
  const [showFilePicker, setShowFilePicker] = useState(false);
  const [indexedFiles, setIndexedFiles] = useState([]);
  const [useWebSearch, setUseWebSearch] = useState(true);
  const [useRag, setUseRag] = useState(true);
  const [error, setError] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  function handleNewChat() {
    setMessages([WELCOME]);
    setError("");
  }

  async function handleSend(text) {
    setError("");
    const history = messages
      .filter((m) => m !== WELCOME)
      .map((m) => ({ role: m.role, content: m.content }));

    const nextMessages = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setPending(true);

    try {
      const result = await sendChat({
        query: text,
        history,
        useWebSearch,
        useRag,
      });
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: result.answer,
          route: result.route,
          sources: result.sources,
        },
      ]);
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Sorry — I couldn't get a response (${err.message || "unknown error"}).`,
          route: null,
          sources: [],
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  function handleIndexed(filename) {
    setIndexedFiles((prev) => (prev.includes(filename) ? prev : [...prev, filename]));
    setShowFilePicker(false);
  }

  return (
    <div className="app-shell">
      <Sidebar onNewChat={handleNewChat} indexedFiles={indexedFiles} />

      <main className="chat-pane">
        <div className="chat-scroll" ref={scrollRef}>
          <div className="chat-inner">
            {messages.map((m, i) => (
              <Message key={i} {...m} />
            ))}
            {pending && <Message role="assistant" content="" pending />}
          </div>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="input-dock">
          <InputBar
            onSend={handleSend}
            disabled={pending}
            onOpenFilePicker={() => setShowFilePicker(true)}
            useWebSearch={useWebSearch}
            setUseWebSearch={setUseWebSearch}
            useRag={useRag}
            setUseRag={setUseRag}
          />
          <p className="input-hint">Anywhere can make mistakes. Verify important information.</p>
        </div>
      </main>

      {showFilePicker && (
        <FilePicker onClose={() => setShowFilePicker(false)} onIndexed={handleIndexed} />
      )}
    </div>
  );
}
