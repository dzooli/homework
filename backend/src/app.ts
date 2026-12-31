import { randomUUID } from "node:crypto";
import { Hono } from "hono";
import type { Context } from "hono";

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

async function parseBody(c: Context): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await c.req.json();
    if (body === null || Array.isArray(body) || typeof body !== "object") {
      return null;
    }
    return body as Record<string, unknown>;
  } catch {
    return null;
  }
}

function getValidTitle(body: Record<string, unknown> | null): string | null {
  if (!body || typeof body.title !== "string") {
    return null;
  }
  const title = body.title.trim();
  return title.length > 0 ? title : null;
}

function methodNotAllowed(c: Context, allowed: readonly string[]) {
  const allowHeader = allowed.join(", ");
  c.header("Allow", allowHeader);
  return c.json(
    {
      error: "Method Not Allowed",
      message: `Method ${c.req.method} is not allowed on ${c.req.path}. Allowed methods: ${allowHeader}`,
    },
    405,
  );
}

export function createApp(): Hono {
  const tasks = new Map<string, Task>();
  const app = new Hono();

  app.get("/", (c) => c.json({ status: "ok" }, 200));
  app.all("/", (c) => methodNotAllowed(c, ["GET", "HEAD"]));

  app.post("/tasks", async (c) => {
    const body = await parseBody(c);
    const title = getValidTitle(body);
    if (!body || !title) {
      return c.json(
        {
          error: "Bad Request",
          message: "Request body must be a JSON object with a non-empty title",
        },
        400,
      );
    }

    const task: Task = {
      id: randomUUID(),
      title,
      description: typeof body.description === "string" ? body.description : "",
      completed: Boolean(body.completed),
    };

    tasks.set(task.id, task);
    c.header("Location", `/tasks/${task.id}`);
    return c.json(task, 201);
  });
  app.all("/tasks", (c) => methodNotAllowed(c, ["POST"]));

  app.get("/tasks/:id", (c) => {
    const id = c.req.param("id");
    const task = tasks.get(id);
    if (!task) {
      return c.json({ error: "Not Found", message: `Task '${id}' not found` }, 404);
    }

    return c.json(task, 200);
  });

  app.put("/tasks/:id", async (c) => {
    const id = c.req.param("id");
    if (!tasks.has(id)) {
      return c.json({ error: "Not Found", message: `Task '${id}' not found` }, 404);
    }

    const body = await parseBody(c);
    const title = getValidTitle(body);
    if (!body || !title) {
      return c.json(
        {
          error: "Bad Request",
          message: "Request body must be a JSON object with a non-empty title",
        },
        400,
      );
    }

    const updated: Task = {
      id,
      title,
      description: typeof body.description === "string" ? body.description : "",
      completed: Boolean(body.completed),
    };

    tasks.set(id, updated);
    return c.json(updated, 200);
  });

  app.delete("/tasks/:id", (c) => {
    const id = c.req.param("id");
    if (!tasks.delete(id)) {
      return c.json({ error: "Not Found", message: `Task '${id}' not found` }, 404);
    }

    return c.body(null, 204);
  });
  app.all("/tasks/:id", (c) =>
    methodNotAllowed(c, ["GET", "HEAD", "PUT", "DELETE"]),
  );

  app.notFound((c) =>
    c.json({ error: "Not Found", message: `Route '${c.req.path}' not found` }, 404),
  );

  app.onError((err, c) => {
    console.error(err);
    return c.json(
      { error: "Internal Server Error", message: "An unexpected error occurred" },
      500,
    );
  });

  return app;
}
