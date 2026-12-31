# Playwright API Tests

[← Back to Project README](../../README.md)

The API test suite exercises the Task Management API described in the [OpenAPI specification](../../backend/openapi.yaml). It runs a sequential task lifecycle so each request after creation uses the same server-generated task ID.

## Requirements

- Node.js `>= 24.15.0`
- npm

## Setup and Execution

From the repository root, install the Playwright and backend dependencies:

```bash
npm install
npm --prefix backend install
```

Run the API test project:

```bash
npm run test-api
```

This command runs `playwright test --project=api`. Playwright starts the backend with `npm --prefix backend run start` and waits for it at `http://localhost:3000`. If a server is already responding there, the local configuration may reuse it. The API tests do not require a browser installation.

## Test Cases

The tests follow this sequence in `api.spec.ts`:

| Test | Request | Expected status | Expected response |
| :--- | :--- | :--- | :--- |
| Create task | `POST /tasks` | `201 Created` | A `Task` containing the generated `id`, title `Test Task`, description `This is a test task.`, and `completed: false`. The OpenAPI contract also specifies `Location: /tasks/{id}`. |
| Update task as completed | `PUT /tasks/{id}` | `200 OK` | The updated `Task`, with the same `id`, title and description, and `completed: true`. |
| Read completed task | `GET /tasks/{id}` | `200 OK` | The completed `Task` with the same `id`. |
| Delete task | `DELETE /tasks/{id}` | `204 No Content` | No response body. |
| Confirm task is deleted | `GET /tasks/{id}` | `404 Not Found` | An error response with `error: "Not Found"` and a message identifying the missing task. |

The tests assert each status and match the listed response fields. They verify that the created ID is present and that the ID is preserved by `PUT` and returned by `GET`. The `Location` header, exact error message, and empty body for `204` are described by the API contract but are not currently asserted by this suite.
