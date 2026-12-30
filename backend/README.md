# Sample Task Management Backend API

[← Back to Project README](../README.md)

A lightweight, mock-like RESTful Task Management API built with **Hono**, **`@hono/node-server`**, and **TypeScript**, serving plain HTTP on port `3000` with clean RESTful HTTP status codes.

## Tech Stack

- **Framework**: [Hono](https://hono.dev/) `^4.12.0`
- **Node.js Adapter**: `@hono/node-server` `^1.19.0`
- **Runtime / Tooling**: `tsx` `^4.21.0`, TypeScript `^5.9.0` (Node.js `>= 24.15.0`)
- **Storage**: In-memory `Map<string, Task>` (fresh state on every server start)

## Project Structure

- [`src/index.ts`](src/index.ts) — Server entry point reading `PORT` (default `3000`) and handling graceful shutdown (`SIGINT` / `SIGTERM`).
- [`src/app.ts`](src/app.ts) — Hono app defining the in-memory `Task` store, routes, minimal body validation, and RESTful status codes.
- [`openapi.yaml`](openapi.yaml) — OpenAPI 3.1.0 specification describing all endpoints, schemas, and responses.
- [`tsconfig.json`](tsconfig.json) — Strict `NodeNext` ESM TypeScript configuration compiling `src/` into `dist/`.

## Getting Started

```bash
cd backend
npm install
npm start
```

The server listens on `http://localhost:3000/` by default. Override the port with `PORT`.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Start the API server via `tsx src/index.ts`. |
| `npm run dev` | Start the API server in watch mode via `tsx watch src/index.ts`. |
| `npm run build` | Compile TypeScript into `dist/` via `tsc`. |
| `npm run typecheck` | Type-check without emitting build artifacts via `tsc --noEmit`. |

Automated test files are intentionally omitted; writing the Playwright API test suite against these endpoints is part of the homework assignment.

## Task Data Model

| Field | Type | Required | Default | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` (UUID) | Server-generated | — | Preserved on `PUT`. |
| `title` | `string` | Yes | — | Trimmed; must be non-empty. |
| `description` | `string` | No | `""` | Uses `""` if omitted or non-string. |
| `completed` | `boolean` | No | `false` | Coerced via `Boolean(body.completed)`. |

> **Validation scope:** As a mock-like server for API testing, validation is intentionally minimal — `POST` and `PUT` only require a JSON object with a non-empty string `title`.

## REST API Contract

Machine-readable specification: [`openapi.yaml`](openapi.yaml) (OpenAPI 3.1.0).

### Endpoints & Status Codes

| Endpoint | Method | Status | Headers / Body |
| :--- | :--- | :--- | :--- |
| `/` | `GET` (and `HEAD`) | `200 OK` | `{ "status": "ok" }` (readiness check) |
| `/tasks` | `POST` | `201 Created` | `Location: /tasks/{id}` header + created `Task` JSON |
| `/tasks/{id}` | `GET` (and `HEAD`) | `200 OK` | `Task` JSON |
| `/tasks/{id}` | `PUT` | `200 OK` | Replaced `Task` JSON (preserves `id`) |
| `/tasks/{id}` | `DELETE` | `204 No Content` | Empty body |

### Error Responses

| Condition | Status | Headers / Body |
| :--- | :--- | :--- |
| Invalid JSON, non-object body, or missing/blank `title` on `POST` / `PUT` | `400 Bad Request` | `{ "error": "Bad Request", "message": "..." }` |
| Unknown task ID (`GET` / `PUT` / `DELETE /tasks/{id}`) or unknown route | `404 Not Found` | `{ "error": "Not Found", "message": "..." }` |
| Unsupported HTTP method on `/`, `/tasks`, or `/tasks/{id}` | `405 Method Not Allowed` | `Allow` header (`GET, HEAD` on `/`; `POST` on `/tasks`; `GET, HEAD, PUT, DELETE` on `/tasks/{id}`) + `{ "error": "Method Not Allowed", "message": "..." }` |
| Unhandled server error | `500 Internal Server Error` | `{ "error": "Internal Server Error", "message": "An unexpected error occurred" }` |

### Request / Response Examples

#### Health Check — `GET /`

Response (`200 OK`):

```json
{
  "status": "ok"
}
```

#### Create Task — `POST /tasks`

Request:

```json
{
  "title": "Write API tests",
  "description": "Cover CRUD operations",
  "completed": false
}
```

Response (`201 Created`, header `Location: /tasks/550e8400-e29b-41d4-a716-446655440000`):

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Write API tests",
  "description": "Cover CRUD operations",
  "completed": false
}
```

#### Retrieve Task — `GET /tasks/{id}`

Response (`200 OK`): returns the `Task` JSON object, or `404 Not Found` if missing.

#### Update (Replace) Task — `PUT /tasks/{id}`

Request:

```json
{
  "title": "Write Playwright API tests",
  "description": "Completed CRUD coverage",
  "completed": true
}
```

Response (`200 OK`): returns the updated `Task` JSON object with `id` preserved, or `404 Not Found` if the task does not exist.

#### Delete Task — `DELETE /tasks/{id}`

Response (`204 No Content`): empty body, or `404 Not Found` if the task does not exist.
