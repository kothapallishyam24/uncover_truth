const { getPuzzle, publicPuzzle } = require("../../shared/puzzles");
const { buildPrompt } = require("./promptBuilder");
const { getProvider, listProviders } = require("./providers");

const providerRegistry = { getProvider, listProviders };

const DEFAULT_TIMEOUT_MS = 15000;
const DEFAULT_OLLAMA_BASE_URL = "http://localhost:11434";

class AiServiceError extends Error {
  constructor(code, message, status = 400) {
    super(message);
    this.name = "AiServiceError";
    this.code = code;
    this.status = status;
  }
}

function numberFromEnv(name, fallback) {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function redact(value, apiKey) {
  if (!apiKey || typeof value !== "string") return value;
  return value.split(apiKey).join("[redacted]");
}

function createTimeoutSignal(timeoutMs) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  return {
    signal: controller.signal,
    clear: () => clearTimeout(timeoutId)
  };
}

function validateAssignments(puzzle, assignments) {
  if (!assignments || typeof assignments !== "object" || Array.isArray(assignments)) {
    throw new AiServiceError("AI_INVALID_REQUEST", "Assignments must be an object.");
  }

  const allowedIds = new Set(puzzle.suspects.map((suspect) => suspect.id));
  for (const [id, role] of Object.entries(assignments)) {
    if (!allowedIds.has(id)) {
      throw new AiServiceError("AI_INVALID_REQUEST", "Assignments include an unknown suspect.");
    }
    if (role !== null && role !== undefined && role !== "truth" && role !== "liar") {
      throw new AiServiceError("AI_INVALID_REQUEST", "Assignments may only use truth, liar, or null.");
    }
  }
}

function validateRequest(body, mode, registry = providerRegistry) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new AiServiceError("AI_INVALID_REQUEST", "Request body must be an object.");
  }

  const provider = registry.getProvider(body.provider);
  if (!provider) {
    throw new AiServiceError("AI_UNKNOWN_PROVIDER", "The selected provider is not supported.");
  }

  if (body.localOnly === true && !provider.isLocal) {
    throw new AiServiceError("AI_LOCAL_ONLY", "Local-only mode only allows local providers.");
  }

  const model = body.model || provider.defaultModel;
  if (!provider.models.includes(model)) {
    throw new AiServiceError("AI_UNSUPPORTED_MODEL", "The selected model is not supported for this provider.");
  }

  if (provider.requiresKey && (typeof body.apiKey !== "string" || body.apiKey.trim().length < 8)) {
    throw new AiServiceError("AI_KEY_REQUIRED", "A request-scoped provider key is required.");
  }

  if (!Number.isInteger(body.puzzleIndex)) {
    throw new AiServiceError("AI_INVALID_REQUEST", "Puzzle index must be an integer.");
  }

  const fullPuzzle = getPuzzle(body.puzzleIndex);
  if (!fullPuzzle) {
    throw new AiServiceError("AI_PUZZLE_NOT_FOUND", "Puzzle not found.", 404);
  }

  const puzzle = publicPuzzle(fullPuzzle);
  validateAssignments(puzzle, body.assignments);

  return {
    provider,
    model,
    apiKey: provider.requiresKey ? body.apiKey.trim() : undefined,
    localOnly: body.localOnly === true,
    puzzle,
    assignments: body.assignments,
    mode
  };
}

async function listProviderMetadata(registry = providerRegistry) {
  const timeoutMs = Math.min(numberFromEnv("AI_REQUEST_TIMEOUT_MS", DEFAULT_TIMEOUT_MS), 2500);
  const ollamaBaseUrl = process.env.OLLAMA_BASE_URL || DEFAULT_OLLAMA_BASE_URL;

  return Promise.all(
    registry.listProviders().map(async (metadata) => {
      if (metadata.id !== "ollama") {
        return { ...metadata, available: true };
      }

      const provider = registry.getProvider(metadata.id);
      const timeout = createTimeoutSignal(timeoutMs);
      try {
        const available = await provider.checkAvailability({
          baseUrl: ollamaBaseUrl,
          signal: timeout.signal
        });
        return { ...metadata, available };
      } catch {
        return { ...metadata, available: false };
      } finally {
        timeout.clear();
      }
    })
  );
}

async function generateAiResponse(body, mode, registry = providerRegistry) {
  const request = validateRequest(body, mode, registry);
  const timeoutMs = numberFromEnv("AI_REQUEST_TIMEOUT_MS", DEFAULT_TIMEOUT_MS);
  const ollamaBaseUrl = process.env.OLLAMA_BASE_URL || DEFAULT_OLLAMA_BASE_URL;
  const prompt = buildPrompt(request);
  const timeout = createTimeoutSignal(timeoutMs);

  try {
    if (request.provider.id === "ollama") {
      let available = false;
      try {
        available = await request.provider.checkAvailability({
          baseUrl: ollamaBaseUrl,
          signal: timeout.signal
        });
      } catch {
        available = false;
      }
      if (!available) {
        throw new AiServiceError("AI_PROVIDER_UNAVAILABLE", "The selected provider is not available.", 503);
      }
    }

    const text = await request.provider.generate({
      mode,
      model: request.model,
      apiKey: request.apiKey,
      prompt,
      signal: timeout.signal,
      baseUrl: ollamaBaseUrl
    });

    if (!text.trim()) {
      throw new AiServiceError("AI_EMPTY_RESPONSE", "The provider returned an empty response.", 502);
    }

    return {
      provider: request.provider.id,
      model: request.model,
      text: text.trim(),
      mode
    };
  } catch (error) {
    if (error instanceof AiServiceError) {
      throw error;
    }

    if (error?.name === "AbortError") {
      throw new AiServiceError("AI_TIMEOUT", "The AI provider timed out.", 504);
    }

    const message = redact(error?.message || "The AI provider failed.", request.apiKey);
    throw new AiServiceError("AI_PROVIDER_FAILED", message, 502);
  } finally {
    timeout.clear();
  }
}

module.exports = {
  AiServiceError,
  generateAiResponse,
  listProviderMetadata,
  validateRequest
};
