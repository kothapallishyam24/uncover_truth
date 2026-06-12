const { listProviders } = require("../server/ai/providers");
const { generateAiResponse, listProviderMetadata, validateRequest } = require("../server/ai/aiService");
const anthropic = require("../server/ai/providers/anthropic");
const gemini = require("../server/ai/providers/gemini");
const ollama = require("../server/ai/providers/ollama");
const openai = require("../server/ai/providers/openai");

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("AI provider registry", () => {
  it("returns supported provider metadata", () => {
    const providers = listProviders();

    expect(providers.map((provider) => provider.id)).toEqual(["ollama", "openai", "gemini", "anthropic"]);
    expect(providers.every((provider) => provider.defaultModel)).toBe(true);
  });
});

describe("AI service validation", () => {
  it("rejects cloud providers in local-only mode", () => {
    expect(() =>
      validateRequest(
        {
          provider: "openai",
          model: "gpt-4o-mini",
          apiKey: "request-scoped-token",
          localOnly: true,
          puzzleIndex: 0,
          assignments: {}
        },
        "hint"
      )
    ).toThrow("Local-only mode only allows local providers.");
  });

  it("requires BYOK tokens for cloud providers", () => {
    expect(() =>
      validateRequest(
        {
          provider: "anthropic",
          model: "claude-3-5-haiku-latest",
          puzzleIndex: 0,
          assignments: {}
        },
        "hint"
      )
    ).toThrow("A request-scoped provider key is required.");
  });

  it("rejects unsupported models", () => {
    expect(() =>
      validateRequest(
        {
          provider: "ollama",
          model: "unsupported",
          puzzleIndex: 0,
          assignments: {}
        },
        "hint"
      )
    ).toThrow("The selected model is not supported for this provider.");
  });

  it("passes the selected mode to adapters", async () => {
    const generate = vi.fn().mockResolvedValue("Follow Alice first.");
    const registry = {
      getProvider: () => ({
        id: "test",
        label: "Test",
        defaultModel: "test-model",
        models: ["test-model"],
        requiresKey: false,
        isLocal: true,
        checkAvailability: vi.fn().mockResolvedValue(true),
        generate
      })
    };

    const result = await generateAiResponse(
      {
        provider: "test",
        model: "test-model",
        puzzleIndex: 0,
        assignments: { alice: "truth" }
      },
      "explain",
      registry
    );

    expect(result.mode).toBe("explain");
    expect(generate).toHaveBeenCalledWith(expect.objectContaining({ mode: "explain" }));
  });

  it("marks Ollama unavailable when detection fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    const providers = await listProviderMetadata();
    const ollama = providers.find((provider) => provider.id === "ollama");

    expect(ollama.available).toBe(false);
  });
});

describe("AI provider adapters", () => {
  it("parses OpenAI chat responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          choices: [{ message: { content: "OpenAI hint" } }]
        })
      })
    );

    await expect(
      openai.generate({
        model: "gpt-4o-mini",
        apiKey: "request-scoped-token",
        prompt: "Prompt"
      })
    ).resolves.toBe("OpenAI hint");
  });

  it("parses Gemini content responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          candidates: [{ content: { parts: [{ text: "Gemini " }, { text: "hint" }] } }]
        })
      })
    );

    await expect(
      gemini.generate({
        model: "gemini-1.5-flash",
        apiKey: "request-scoped-token",
        prompt: "Prompt"
      })
    ).resolves.toBe("Gemini hint");
  });

  it("parses Anthropic message responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          content: [{ text: "Anthropic " }, { text: "hint" }]
        })
      })
    );

    await expect(
      anthropic.generate({
        model: "claude-3-5-haiku-latest",
        apiKey: "request-scoped-token",
        prompt: "Prompt"
      })
    ).resolves.toBe("Anthropic hint");
  });

  it("reports provider HTTP failures", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: vi.fn().mockResolvedValue({})
      })
    );

    await expect(
      gemini.generate({
        model: "gemini-1.5-flash",
        apiKey: "request-scoped-token",
        prompt: "Prompt"
      })
    ).rejects.toThrow("Gemini request failed with status 500");
  });

  it("checks Ollama availability and parses generation responses", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false })
      .mockResolvedValueOnce({
        ok: true,
        json: vi.fn().mockResolvedValue({ response: "Ollama hint" })
      });
    vi.stubGlobal("fetch", fetchMock);

    await expect(ollama.checkAvailability()).resolves.toBe(false);
    await expect(
      ollama.generate({
        model: "llama3.1",
        prompt: "Prompt"
      })
    ).resolves.toBe("Ollama hint");
  });
});
