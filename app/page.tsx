"use client";

import { useChat } from "@ai-sdk/react";
import { useState, useRef, useEffect } from "react";

export default function Home() {
  const { messages, sendMessage, status } = useChat();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const isLoading = status === "streaming" || status === "submitted";

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const send = (text: string) => {
    if (!text.trim() || isLoading) return;
    sendMessage({ text: text.trim() });
    setInput("");
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Axiom Tools</h1>
        <p style={styles.subtitle}>
          32 live on-chain tools on Base &middot; Powered by{" "}
          <a href="https://bankr.bot" target="_blank" style={styles.link}>
            Bankr
          </a>
        </p>
      </header>

      <div ref={scrollRef} style={styles.messages}>
        {messages.length === 0 && (
          <div style={styles.empty}>
            <p style={styles.emptyTitle}>What can I help you research?</p>
            <div style={styles.suggestions}>
              {[
                "What's the wallet profile for vitalik.eth?",
                "Check the safety of token 0xf3Ce5d55ee2e4bAb31e40CFBDe2790B0cd95dC47",
                "Show me AXIOM burn stats",
                "Look up the Normies NFT collection stats",
                "What's the current Base gas price?",
              ].map((s) => (
                <button
                  key={s}
                  style={styles.suggestion}
                  onClick={() => send(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            style={{
              ...styles.message,
              ...(m.role === "user" ? styles.userMessage : styles.assistantMessage),
            }}
          >
            <div style={styles.role}>
              {m.role === "user" ? "You" : "Axiom"}
            </div>
            <div style={styles.content}>
              {m.parts?.map((part, i) => {
                if (part.type === "text") {
                  return <div key={i} style={{ whiteSpace: "pre-wrap" }}>{part.text}</div>;
                }
                if (part.type?.startsWith("tool-")) {
                  const tp = part as { type: string; toolName?: string; state?: string; toolCallId?: string };
                  return (
                    <div key={i} style={styles.toolCall}>
                      <span style={styles.toolName}>{tp.toolName ?? "tool"}</span>
                      {tp.state === "result" ? (
                        <span style={styles.toolDone}> done</span>
                      ) : (
                        <span style={styles.toolRunning}> running...</span>
                      )}
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
          <div style={{ ...styles.message, ...styles.assistantMessage }}>
            <div style={styles.role}>Axiom</div>
            <div style={styles.content}>Thinking...</div>
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        style={styles.form}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about any wallet, token, or NFT collection on Base..."
          style={styles.input}
          disabled={isLoading}
        />
        <button type="submit" style={styles.button} disabled={isLoading || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    maxWidth: 800,
    margin: "0 auto",
    fontFamily: "'Inter', -apple-system, sans-serif",
  },
  header: {
    padding: "24px 16px 16px",
    borderBottom: "1px solid #1a1a1a",
  },
  title: {
    margin: 0,
    fontSize: 24,
    fontWeight: 600,
    color: "#fff",
    fontFamily: "'JetBrains Mono', monospace",
  },
  subtitle: {
    margin: "4px 0 0",
    fontSize: 13,
    color: "#666",
  },
  link: {
    color: "#888",
    textDecoration: "none",
  },
  messages: {
    flex: 1,
    overflow: "auto",
    padding: "16px",
  },
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    gap: 16,
  },
  emptyTitle: {
    fontSize: 18,
    color: "#888",
    margin: 0,
  },
  suggestions: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
    maxWidth: 600,
  },
  suggestion: {
    background: "#141414",
    border: "1px solid #222",
    borderRadius: 8,
    padding: "8px 14px",
    color: "#aaa",
    fontSize: 13,
    cursor: "pointer",
    transition: "all 0.15s",
  },
  message: {
    marginBottom: 16,
    padding: "12px 16px",
    borderRadius: 8,
    maxWidth: "85%",
  },
  userMessage: {
    background: "#141414",
    marginLeft: "auto",
    border: "1px solid #1a1a1a",
  },
  assistantMessage: {
    background: "#0d0d0d",
    border: "1px solid #1a1a1a",
  },
  role: {
    fontSize: 11,
    fontWeight: 600,
    color: "#555",
    textTransform: "uppercase" as const,
    letterSpacing: "0.05em",
    marginBottom: 4,
  },
  content: {
    fontSize: 14,
    lineHeight: 1.6,
  },
  toolCall: {
    fontSize: 12,
    padding: "4px 8px",
    background: "#0a0a0a",
    borderRadius: 4,
    margin: "4px 0",
    fontFamily: "'JetBrains Mono', monospace",
  },
  toolName: { color: "#6b8aff" },
  toolDone: { color: "#4ade80" },
  toolRunning: { color: "#facc15" },
  form: {
    display: "flex",
    gap: 8,
    padding: "12px 16px",
    borderTop: "1px solid #1a1a1a",
    background: "#0a0a0a",
  },
  input: {
    flex: 1,
    background: "#141414",
    border: "1px solid #222",
    borderRadius: 8,
    padding: "10px 14px",
    color: "#e0e0e0",
    fontSize: 14,
    outline: "none",
    fontFamily: "'Inter', -apple-system, sans-serif",
  },
  button: {
    background: "#1a1a2e",
    border: "1px solid #333",
    borderRadius: 8,
    padding: "10px 20px",
    color: "#fff",
    fontSize: 14,
    cursor: "pointer",
    fontWeight: 500,
  },
};
