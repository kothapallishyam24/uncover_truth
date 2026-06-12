const anthropicProvider = {
  id: "anthropic",
  label: "Anthropic",
  defaultModel: "claude-3-5-haiku-latest",
  models: ["claude-3-5-haiku-latest", "claude-3-5-sonnet-latest", "claude-3-opus-latest"],
  requiresKey: true,
  isLocal: false,

  async checkAvailability() {
    return true;
  },

  async generate({ model, apiKey, prompt, signal }) {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model,
        max_tokens: 220,
        temperature: 0.2,
        system: "You are a concise logic puzzle assistant. Give helpful reasoning without fabricating facts.",
        messages: [{ role: "user", content: prompt }]
      }),
      signal
    });

    if (!response.ok) {
      throw new Error(`Anthropic request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data.content?.map((part) => part.text).join("") || "";
  }
};

module.exports = anthropicProvider;
