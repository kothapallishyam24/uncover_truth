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
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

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

  it("lists AI providers without exposing keys", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({ models: [] })
      })
    );

    const response = await requestApp("GET", "/api/ai/providers");

    expect(response.status).toBe(200);
    expect(response.body.providers.map((provider) => provider.id)).toEqual(["ollama", "openai", "gemini", "anthropic"]);
    expect(JSON.stringify(response.body)).not.toContain("apiKey");
  });

  it("returns validation errors for malformed AI requests", async () => {
    const response = await requestApp("POST", "/api/ai/hint", {
      provider: "unknown",
      puzzleIndex: 0,
      assignments: {}
    });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe("AI_UNKNOWN_PROVIDER");
  });

  it("returns BYOK validation errors for missing cloud keys", async () => {
    const response = await requestApp("POST", "/api/ai/hint", {
      provider: "openai",
      model: "gpt-4o-mini",
      puzzleIndex: 0,
      assignments: {}
    });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe("AI_KEY_REQUIRED");
  });

  it("generates AI hints through Ollama when available", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce({ ok: true, json: vi.fn().mockResolvedValue({ models: [] }) })
        .mockResolvedValueOnce({ ok: true, json: vi.fn().mockResolvedValue({ response: "Test Alice first." }) })
    );

    const response = await requestApp("POST", "/api/ai/hint", {
      provider: "ollama",
      model: "llama3.1",
      puzzleIndex: 0,
      assignments: { alice: "truth" }
    });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      provider: "ollama",
      model: "llama3.1",
      text: "Test Alice first.",
      mode: "hint"
    });
  });

  it("handles Ollama unavailable without crashing", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    const response = await requestApp("POST", "/api/ai/explain", {
      provider: "ollama",
      model: "llama3.1",
      puzzleIndex: 0,
      assignments: {}
    });

    expect(response.status).toBe(503);
    expect(response.body.error).toBe("AI_PROVIDER_UNAVAILABLE");
  });

  it("does not echo BYOK values in provider failures", async () => {
    const secret = "request-scoped-secret";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 401,
        json: vi.fn().mockResolvedValue({})
      })
    );

    const response = await requestApp("POST", "/api/ai/hint", {
      provider: "openai",
      model: "gpt-4o-mini",
      apiKey: secret,
      puzzleIndex: 0,
      assignments: {}
    });

    expect(response.status).toBe(502);
    expect(JSON.stringify(response.body)).not.toContain(secret);
  });
});
