import { expect, test } from "@playwright/test";

const positiveTestCases = [
    {
        endpoint: "/tasks",
        method: "post",
        title: "Create task",
        data: {
            title: "Test Task",
            description: "This is a test task.",
        },
        expectedStatus: 201,
        expectedResponse: {
            title: "Test Task",
            description: "This is a test task.",
            completed: false,
        },
        preserveId: true,
    },
    {
        endpoint: "/tasks/{id}",
        method: "put",
        title: "Update task as completed",
        data: {
            title: "Test Task",
            description: "This is a test task.",
            completed: true,
        },
        expectedStatus: 200,
        expectedResponse: {
            title: "Test Task",
            description: "This is a test task.",
            completed: true,
        },
        verifyId: true,
    },
    {
        endpoint: "/tasks/{id}",
        method: "get",
        title: "Read completed task",
        expectedStatus: 200,
        expectedResponse: {
            title: "Test Task",
            description: "This is a test task.",
            completed: true,
        },
        verifyId: true,
    },
    {
        endpoint: "/tasks/{id}",
        method: "delete",
        title: "Delete task",
        expectedStatus: 204,
    },
    {
        endpoint: "/tasks/{id}",
        method: "get",
        title: "Confirm task is deleted",
        expectedStatus: 404,
        expectedResponse: {
            error: "Not Found",
        },
    },
];

test.describe.serial("Task lifecycle @tasks @positive", () => {
    let id: string | undefined;

    for (const step of positiveTestCases) {
        const stepMethod = step.method.toUpperCase();
        test(`${stepMethod} ${step.endpoint} - ${step.title}`, async ({ request }) => {
            if (step.endpoint.includes("{id}")) {
                expect(id, "The task ID must be available before using a task-specific endpoint").toBeDefined();
            }

            const endpoint = step.endpoint.replace("{id}", id ?? "");
            const response = await request.fetch(endpoint, {
                method: stepMethod,
                data: step.data,
            });

            expect(response.status(), step.title).toBe(step.expectedStatus);

            if (step.expectedResponse) {
                const responseBody = await response.json();
                if (step.preserveId) {
                    expect(responseBody).toHaveProperty("id");
                    id = responseBody.id;
                }

                if (step.verifyId) {
                    expect(responseBody).toHaveProperty("id", id);
                }

                expect(responseBody, step.title).toMatchObject(step.expectedResponse);
            }
        });
    }
});
