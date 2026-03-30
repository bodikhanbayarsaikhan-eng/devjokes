import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { authClient } from "#/lib/auth-client";

export const Route = createFileRoute("/add-joke")({
  component: AddJokePage,
});

function AddJokePage() {
  const { data: session, isPending } = authClient.useSession();
  const [setup, setSetup] = useState("");
  const [punchline, setPunchline] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!setup.trim() || !punchline.trim()) {
      alert("Please fill in both fields");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/jokes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          setup,
          punchline,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        alert(errorData.message || "Failed to save joke");
        return;
      }

      navigate({ to: "/" });
    } catch (err) {
      console.error(err);
      alert("Failed to save joke");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <div
        style={{
          minHeight: "100vh",
          color: "var(--sea-ink)",
          padding: "40px 20px",
        }}
      >
        Loading...
      </div>
    );
  }

  if (!session) {
    return (
      <div
        style={{
          minHeight: "100vh",
          color: "var(--sea-ink)",
          padding: "40px 20px",
        }}
      >
        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            background:
              "linear-gradient(165deg, var(--surface-strong), var(--surface))",
            border: "1px solid var(--line)",
            borderRadius: "24px",
            padding: "36px 28px",
            textAlign: "center",
          }}
        >
          <h1 style={{ marginTop: 0, color: "var(--sea-ink)" }}>
            Sign in to add a joke
          </h1>
          <p style={{ color: "var(--sea-ink-soft)", lineHeight: 1.6 }}>
            You need to be signed in before you can submit a new joke.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              marginTop: "20px",
              flexWrap: "wrap",
            }}
          >
            <Link to="/login">
              <button
                style={{
                  padding: "12px 18px",
                  borderRadius: "12px",
                  border: "1px solid var(--chip-line)",
                  background: "var(--chip-bg)",
                  color: "var(--sea-ink)",
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                Sign In
              </button>
            </Link>

            <Link to="/register">
              <button
                style={{
                  padding: "12px 18px",
                  borderRadius: "12px",
                  border: "1px solid var(--line)",
                  background: "transparent",
                  color: "var(--sea-ink)",
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                Create Account
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        color: "var(--sea-ink)",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          background:
            "linear-gradient(165deg, var(--surface-strong), var(--surface))",
          border: "1px solid var(--line)",
          borderRadius: "24px",
          padding: "36px 28px",
          boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
        }}
      >
        <p
          style={{
            margin: "0 0 10px 0",
            color: "var(--kicker)",
            textTransform: "uppercase",
            letterSpacing: "1px",
            fontSize: "12px",
            fontWeight: 700,
          }}
        >
          New Submission
        </p>

        <h1
          style={{
            margin: "0 0 12px 0",
            fontSize: "34px",
            color: "var(--sea-ink)",
          }}
        >
          Add a Joke
        </h1>

        <p
          style={{
            margin: "0 0 24px 0",
            color: "var(--sea-ink-soft)",
            lineHeight: 1.6,
          }}
        >
          Share your best developer humor with the community.
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "18px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: 600,
                color: "var(--sea-ink)",
              }}
            >
              Setup
            </label>
            <input
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "12px",
                border: "1px solid var(--line)",
                background: "var(--header-bg)",
                color: "var(--sea-ink)",
                fontSize: "15px",
                boxSizing: "border-box",
              }}
              placeholder="Enter the setup"
              value={setup}
              onChange={(e) => setSetup(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: "22px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: 600,
                color: "var(--sea-ink)",
              }}
            >
              Punchline
            </label>
            <input
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "12px",
                border: "1px solid var(--line)",
                background: "var(--header-bg)",
                color: "var(--sea-ink)",
                fontSize: "15px",
                boxSizing: "border-box",
              }}
              placeholder="Enter the punchline"
              value={punchline}
              onChange={(e) => setPunchline(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "12px 18px",
                borderRadius: "12px",
                background: "var(--chip-bg)",
                color: "var(--sea-ink)",
                border: "1px solid var(--chip-line)",
                cursor: "pointer",
                fontWeight: 700,
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? "Saving..." : "Save Joke"}
            </button>

            <Link to="/">
              <button
                type="button"
                style={{
                  padding: "12px 18px",
                  borderRadius: "12px",
                  border: "1px solid var(--line)",
                  background: "transparent",
                  color: "var(--sea-ink)",
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                Back Home
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}