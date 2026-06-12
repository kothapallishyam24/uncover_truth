const express = require("express");
const { AiServiceError, generateAiResponse, listProviderMetadata } = require("./aiService");

const DEFAULT_RATE_LIMIT_WINDOW_MS = 60000;
const DEFAULT_RATE_LIMIT_MAX = 20;

function numberFromEnv(name, fallback) {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function createRateLimiter() {
  const buckets = new Map();

  return function rateLimit(req, res, next) {
    const now = Date.now();
    const windowMs = numberFromEnv("AI_RATE_LIMIT_WINDOW_MS", DEFAULT_RATE_LIMIT_WINDOW_MS);
    const max = numberFromEnv("AI_RATE_LIMIT_MAX", DEFAULT_RATE_LIMIT_MAX);
    const key = req.ip || req.socket?.remoteAddress || "unknown";
    const bucket = buckets.get(key);

    if (!bucket || now - bucket.startedAt > windowMs) {
      buckets.set(key, { count: 1, startedAt: now });
      next();
      return;
    }

    bucket.count += 1;
    if (bucket.count > max) {
      res.status(429).json({
        error: "AI_RATE_LIMITED",
        message: "Too many AI requests. Please wait and try again."
      });
      return;
    }

    next();
  };
}

function sendError(res, error) {
  if (error instanceof AiServiceError) {
    res.status(error.status).json({
      error: error.code,
      message: error.message
    });
    return;
  }

  res.status(500).json({
    error: "AI_INTERNAL_ERROR",
    message: "The AI service failed unexpectedly."
  });
}

function createAiRouter() {
  const router = express.Router();
  const rateLimit = createRateLimiter();

  router.get("/providers", async (_req, res) => {
    try {
      const providers = await listProviderMetadata();
      res.json({ providers });
    } catch (error) {
      sendError(res, error);
    }
  });

  router.post("/hint", rateLimit, async (req, res) => {
    try {
      const result = await generateAiResponse(req.body, "hint");
      res.json(result);
    } catch (error) {
      sendError(res, error);
    }
  });

  router.post("/explain", rateLimit, async (req, res) => {
    try {
      const result = await generateAiResponse(req.body, "explain");
      res.json(result);
    } catch (error) {
      sendError(res, error);
    }
  });

  return router;
}

module.exports = {
  createAiRouter
};
