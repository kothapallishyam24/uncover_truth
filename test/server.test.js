const { EventEmitter } = require("node:events");
const httpMocks = require("node-mocks-http");
const request = require("supertest");
const { app } = require("../server/index");

function requestApp(method, url, body) {
  const req = httpMocks.createRequest({
    method,
    url,
    body,
    headers: body ? { "content-type": "application/json" } : {}
  });
  const res = httpMocks.createResponse({ eventEmitter: EventEmitter });

  return new Promise((resolve, reject) => {
    res.on("end", () => {
      const data = res._getData();
      resolve({
        status: res.statusCode,
        body: data ? JSON.parse(data) : undefined
      });
    });
    app.handle(req, res, reject);
  });
}

describe("server API", () => {
  it("keeps Supertest available for CI socket-capable API checks", () => {
    expect(request).toBeTypeOf("function");
  });

  it("serves health status", async () => {
    const response = await requestApp("GET", "/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: true });
  });

  it("lists sanitized levels", async () => {
    const response = await requestApp("GET", "/api/levels");

    expect(response.status).toBe(200);
    expect(response.body.levels.length).toBeGreaterThan(0);
    expect(response.body.levels[0].solution).toBeUndefined();
    expect(response.body.levels[0].suspects.length).toBeGreaterThan(0);
  });

  it("checks a correct solution", async () => {
    const response = await requestApp("POST", "/api/levels/0/check", {
      assignments: { alice: "truth", bob: "liar" }
    });

    expect(response.status).toBe(200);
    expect(response.body.correct).toBe(true);
    expect(response.body.consistent).toBe(true);
  });

  it("returns a validation response for incorrect solutions", async () => {
    const response = await requestApp("POST", "/api/levels/0/check", {
      assignments: { alice: "liar", bob: "truth" }
    });

    expect(response.status).toBe(200);
    expect(response.body.correct).toBe(false);
    expect(response.body.consistent).toBe(false);
  });

  it("returns 400 for invalid puzzle indexes", async () => {
    const response = await requestApp("POST", "/api/levels/999/check", { assignments: {} });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe("Puzzle not found.");
  });
});
