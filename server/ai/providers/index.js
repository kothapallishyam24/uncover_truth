const ollama = require("./ollama");
const openai = require("./openai");
const gemini = require("./gemini");
const anthropic = require("./anthropic");

const providers = [ollama, openai, gemini, anthropic];
const providerMap = new Map(providers.map((provider) => [provider.id, provider]));

function listProviders() {
  return providers.map(({ id, label, defaultModel, models, requiresKey, isLocal }) => ({
    id,
    label,
    defaultModel,
    models,
    requiresKey,
    isLocal
  }));
}

function getProvider(id) {
  return providerMap.get(id) || null;
}

module.exports = {
  listProviders,
  getProvider
};
