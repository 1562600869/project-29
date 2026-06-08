import { useState, useEffect, useCallback, useRef } from "react";
import { fetchEmojiData, EmojiItem } from "./emojiData";

// ─── Toast Component ────────────────────────────────────────────────

interface ToastProps {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}

function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        padding: "10px 20px",
        borderRadius: 8,
        color: "#fff",
        fontSize: 14,
        fontWeight: 500,
        background: type === "success" ? "#22c55e" : "#ef4444",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        zIndex: 9999,
        animation: "fadeIn 0.2s ease",
      }}
    >
      {message}
    </div>
  );
}

// ─── Category Tab ───────────────────────────────────────────────────

interface CategoryTabProps {
  name: string;
  active: boolean;
  onClick: () => void;
}

function CategoryTab({ name, active, onClick }: CategoryTabProps) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "4px 12px",
        border: "none",
        borderRadius: 16,
        fontSize: 13,
        cursor: "pointer",
        whiteSpace: "nowrap",
        background: active ? "#6366f1" : "#f1f5f9",
        color: active ? "#fff" : "#475569",
        fontWeight: active ? 600 : 400,
        transition: "all 0.15s ease",
      }}
    >
      {name}
    </button>
  );
}

// ─── EmojiPicker ────────────────────────────────────────────────────

export default function EmojiPicker() {
  const [emojis, setEmojis] = useState<EmojiItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const searchRef = useRef<HTMLInputElement>(null);

  // Load emoji data
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchEmojiData()
      .then((data) => {
        if (!cancelled) {
          setEmojis(data);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load emoji data"
          );
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Derive categories
  const categories = ["All", ...new Set(emojis.map((e) => e.category))];

  // Filter emojis
  const query = search.toLowerCase().trim();
  const filtered = emojis.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.emoji.includes(query) ||
      item.keywords.some((k) => k.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  // Copy handler
  const handleCopy = useCallback(async (emoji: string, name: string) => {
    try {
      await navigator.clipboard.writeText(emoji);
      setToast({ message: `Copied ${emoji} ${name}`, type: "success" });
    } catch {
      setToast({
        message: `Failed to copy — please copy manually: ${emoji}`,
        type: "error",
      });
    }
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  // ─── Render ──────────────────────────────────────────────────────

  return (
    <div
      style={{
        width: 380,
        maxHeight: 520,
        borderRadius: 16,
        background: "#fff",
        boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Search bar */}
      <div style={{ padding: "16px 16px 8px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#f1f5f9",
            borderRadius: 10,
            padding: "8px 12px",
            gap: 8,
          }}
        >
          <span style={{ fontSize: 16, color: "#94a3b8" }}>&#128269;</span>
          <input
            ref={searchRef}
            type="text"
            placeholder="Search emoji..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              border: "none",
              outline: "none",
              background: "transparent",
              fontSize: 14,
              flex: 1,
              color: "#1e293b",
            }}
          />
          {search && (
            <button
              onClick={() => {
                setSearch("");
                searchRef.current?.focus();
              }}
              style={{
                border: "none",
                background: "#cbd5e1",
                borderRadius: "50%",
                width: 20,
                height: 20,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                color: "#fff",
                lineHeight: 1,
                padding: 0,
              }}
            >
              &#10005;
            </button>
          )}
        </div>
      </div>

      {/* Category tabs */}
      {!loading && !error && (
        <div
          style={{
            display: "flex",
            gap: 6,
            padding: "4px 16px 8px",
            overflowX: "auto",
          }}
        >
          {categories.map((cat) => (
            <CategoryTab
              key={cat}
              name={cat}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </div>
      )}

      {/* Content area */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "0 12px 12px",
          minHeight: 200,
        }}
      >
        {loading && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: 200,
              color: "#94a3b8",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                border: "3px solid #e2e8f0",
                borderTopColor: "#6366f1",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }}
            />
            <span style={{ fontSize: 14 }}>Loading emojis...</span>
          </div>
        )}

        {error && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: 200,
              color: "#ef4444",
              gap: 12,
              textAlign: "center",
              padding: 20,
            }}
          >
            <span style={{ fontSize: 32 }}>&#9888;&#65039;</span>
            <span style={{ fontSize: 14 }}>{error}</span>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: "6px 16px",
                background: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: 200,
              color: "#94a3b8",
              gap: 8,
            }}
          >
            <span style={{ fontSize: 36 }}>&#128533;</span>
            <span style={{ fontSize: 14 }}>
              No emoji found for &ldquo;{search || activeCategory}&rdquo;
            </span>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(8, 1fr)",
              gap: 2,
            }}
          >
            {filtered.map((item) => (
              <button
                key={item.emoji + item.name}
                title={item.name}
                onClick={() => handleCopy(item.emoji, item.name)}
                style={{
                  fontSize: 26,
                  width: 42,
                  height: 42,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "none",
                  background: "transparent",
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "background 0.1s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#f1f5f9")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                {item.emoji}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {!loading && !error && (
        <div
          style={{
            padding: "8px 16px",
            borderTop: "1px solid #f1f5f9",
            fontSize: 12,
            color: "#94a3b8",
            textAlign: "center",
          }}
        >
          {filtered.length} emoji{filtered.length !== 1 ? "s" : ""} — click to
          copy
        </div>
      )}

      {/* Toast notification */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={dismissToast} />
      )}

      {/* Keyframe animations */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-50%) translateY(8px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
}
