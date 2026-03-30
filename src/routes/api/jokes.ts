import { createFileRoute } from "@tanstack/react-router";
import { eq, sql } from "drizzle-orm";
import { db } from "../../db";
import { jokes } from "../../db/schema";
import { auth } from "#/lib/auth";

export const Route = createFileRoute("/api/jokes")({
  server: {
    handlers: {
      GET: async () => {
        const allJokes = await db.select().from(jokes);
        return Response.json(allJokes);
      },

      POST: async ({ request }) => {
        const session = await auth.api.getSession({
          headers: request.headers,
        });

        if (!session) {
          return Response.json(
            { message: "You must be logged in to add a joke" },
            { status: 401 },
          );
        }

        const body = await request.json();

        await db.insert(jokes).values({
          setup: body.setup,
          punchline: body.punchline,
          userId: session.user.id,
          score: 0,
        });

        return Response.json({ success: true });
      },

      PATCH: async ({ request }) => {
        const session = await auth.api.getSession({
          headers: request.headers,
        });

        if (!session) {
          return Response.json(
            { message: "You must be logged in to vote" },
            { status: 401 },
          );
        }

        const body = await request.json();

        if (body.action === "upvote") {
          await db
            .update(jokes)
            .set({
              score: sql`${jokes.score} + 1`,
            })
            .where(eq(jokes.id, body.id));
        }

        if (body.action === "downvote") {
          await db
            .update(jokes)
            .set({
              score: sql`${jokes.score} - 1`,
            })
            .where(eq(jokes.id, body.id));
        }

        return Response.json({ success: true });
      },

      DELETE: async ({ request }) => {
        const session = await auth.api.getSession({
          headers: request.headers,
        });

        if (!session) {
          return Response.json(
            { message: "You must be logged in to delete a joke" },
            { status: 401 },
          );
        }

        const body = await request.json();

        const jokeToDelete = await db.select().from(jokes).where(eq(jokes.id, body.id));
        const joke = jokeToDelete[0];

        if (!joke) {
          return Response.json({ message: "Joke not found" }, { status: 404 });
        }

        if (joke.userId !== session.user.id) {
          return Response.json(
            { message: "You can only delete your own joke" },
            { status: 403 },
          );
        }

        await db.delete(jokes).where(eq(jokes.id, body.id));

        return Response.json({ success: true });
      },
    },
  },
});