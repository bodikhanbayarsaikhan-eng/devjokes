import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { authClient } from "#/lib/auth-client";

export const Route = createFileRoute("/")({
  component: HomePage,
});

type Joke = {
  id: number;
  setup: string;
  punchline: string;
  score: number;
  userId: string;
};

function HomePage() {
  const [jokes, setJokes] = useState<Joke[]>([]);
  const [loading, setLoading] = useState(true);
  const { data: session, isPending } = authClient.useSession();

  const fetchJokes = async () => {
    try {
      const res = await fetch("/api/jokes");
      const data = await res.json();
      setJokes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load jokes:", err);
      setJokes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJokes();
  }, []);

  const handleVote = async (id: number, action: "upvote" | "downvote") => {
    try {
      const res = await fetch("/api/jokes", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, action }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        alert(errorData.message || "Failed to vote");
        return;
      }

      fetchJokes();
    } catch (err) {
      console.error("Failed to vote:", err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch("/api/jokes", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        alert(errorData.message || "Failed to delete joke");
        return;
      }

      fetchJokes();
    } catch (err) {
      console.error("Failed to delete joke:", err);
    }
  };

  const sortedJokes = [...jokes].sort(
    (a, b) => (b.score ?? 0) - (a.score ?? 0),
  );
  const topJokes = sortedJokes.slice(0, 3);
  const moreJokes = sortedJokes.slice(3);

  const renderJokeCard = (joke: Joke, rank?: number) => (
    <div
      key={joke.id}
      style={{
        background:
          "linear-gradient(165deg, var(--surface-strong), var(--surface))",
        border: "1px solid var(--line)",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        color: "var(--sea-ink)",
      }}
    >
      {rank && (
        <div
          style={{
            display: "inline-block",
            marginBottom: "12px",
            padding: "6px 10px",
            borderRadius: "999px",
            background: "var(--chip-bg)",
            border: "1px solid var(--chip-line)",
            color: "var(--sea-ink)",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.5px",
          }}
        >
          #{rank} Top Joke
        </div>
      )}

      <h3
        style={{
          margin: "0 0 10px 0",
          fontSize: "22px",
          lineHeight: 1.3,
          color: "var(--sea-ink)",
        }}
      >
        {joke.setup}
      </h3>

      <p
        style={{
          margin: "0 0 14px 0",
          color: "var(--sea-ink-soft)",
          fontSize: "16px",
          lineHeight: 1.5,
        }}
      >
        {joke.punchline}
      </p>

      <p
        style={{
          margin: "0 0 16px 0",
          fontWeight: 700,
          color: "var(--sea-ink)",
        }}
      >
        Score: {joke.score ?? 0}
      </p>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button
          onClick={() => handleVote(joke.id, "upvote")}
          style={{
            padding: "10px 14px",
            background: "var(--chip-bg)",
            color: "var(--sea-ink)",
            border: "1px solid var(--chip-line)",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Upvote
        </button>

        <button
          onClick={() => handleVote(joke.id, "downvote")}
          style={{
            padding: "10px 14px",
            background: "var(--chip-bg)",
            color: "var(--sea-ink)",
            border: "1px solid var(--chip-line)",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Downvote
        </button>

        {session && (joke.userId === session.user.id || joke.userId === "test") && (
          <button
            onClick={() => handleDelete(joke.id)}
            style={{
              padding: "10px 14px",
              background: "color-mix(in oklab, #ffdddd 75%, var(--surface) 25%)",
              color: "var(--sea-ink)",
              border: "1px solid var(--line)",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );

  if (loading || isPending) {
    return (
      <div
        style={{
          minHeight: "100vh",
          color: "var(--sea-ink)",
          padding: "40px 20px",
        }}
      >
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        color: "var(--sea-ink)",
        paddingBottom: "80px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "40px 20px 100px",
        }}
      >
        <section
          style={{
            background:
              "linear-gradient(165deg, var(--surface-strong), var(--surface))",
            border: "1px solid var(--line)",
            borderRadius: "24px",
            padding: "40px 28px",
            marginBottom: "32px",
            boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
          }}
        >
          <p
            style={{
              margin: "0 0 12px 0",
              color: "var(--kicker)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              fontSize: "12px",
              fontWeight: 700,
            }}
          >
            Developer Humor Hub
          </p>

          <h1
            style={{
              margin: "0 0 14px 0",
              fontSize: "42px",
              lineHeight: 1.1,
              color: "var(--sea-ink)",
            }}
          >
            DevJokes
          </h1>

          <p
            style={{
              margin: "0 0 24px 0",
              color: "var(--sea-ink-soft)",
              fontSize: "18px",
              lineHeight: 1.6,
              maxWidth: "700px",
            }}
          >
            Share programming jokes, vote for your favorites, and see which ones
            rise to the top.
          </p>

          {session ? (
            <Link to="/add-joke">
              <button
                style={{
                  padding: "12px 18px",
                  background: "var(--chip-bg)",
                  color: "var(--sea-ink)",
                  border: "1px solid var(--chip-line)",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: "15px",
                }}
              >
                Add Joke
              </button>
            </Link>
          ) : (
            <button
              disabled
              title="Sign in to add a joke"
              style={{
                padding: "12px 18px",
                background: "var(--chip-bg)",
                color: "var(--sea-ink-soft)",
                border: "1px solid var(--chip-line)",
                borderRadius: "12px",
                cursor: "not-allowed",
                fontWeight: 700,
                fontSize: "15px",
                opacity: 0.7,
              }}
            >
              Sign in to Add Joke
            </button>
          )}
        </section>

        {jokes.length === 0 ? (
          <div
            style={{
              background:
                "linear-gradient(165deg, var(--surface-strong), var(--surface))",
              border: "1px solid var(--line)",
              borderRadius: "18px",
              padding: "28px",
              textAlign: "center",
              color: "var(--sea-ink-soft)",
            }}
          >
            <h2 style={{ marginTop: 0, color: "var(--sea-ink)" }}>
              No jokes found
            </h2>
            <p style={{ marginBottom: 0 }}>Be the first one to post a joke.</p>
          </div>
        ) : (
          <>
            <section style={{ marginBottom: "40px" }}>
              <h2
                style={{
                  marginBottom: "18px",
                  fontSize: "28px",
                  color: "var(--sea-ink)",
                }}
              >
                Top 3 Jokes
              </h2>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {topJokes.map((joke, index) => renderJokeCard(joke, index + 1))}
              </div>
            </section>

            {moreJokes.length > 0 && (
              <section>
                <h2
                  style={{
                    marginBottom: "18px",
                    fontSize: "28px",
                    color: "var(--sea-ink)",
                  }}
                >
                  More Jokes
                </h2>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  {moreJokes.map((joke) => renderJokeCard(joke))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}