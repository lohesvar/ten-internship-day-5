const test = require("node:test");
const assert = require("node:assert/strict");

const app = require("../server");

test("health endpoint returns success", async () => {
    const server = app.listen(0);
    await new Promise((resolve) => server.once("listening", resolve));
    const address = server.address();

    try {
        const response = await fetch(`http://127.0.0.1:${address.port}/api/health`);
        const body = await response.json();
        assert.equal(response.status, 200);
        assert.equal(body.status, "success");
    } finally {
        await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    }
});

test("unknown API route returns 404", async () => {
    const server = app.listen(0);
    await new Promise((resolve) => server.once("listening", resolve));
    const address = server.address();

    try {
        const response = await fetch(`http://127.0.0.1:${address.port}/api/not-a-route`);
        assert.equal(response.status, 404);
    } finally {
        await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    }
});
