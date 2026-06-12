const geminiProvider = {
  id: "gemini",
  label: "Gemini",
  defaultModel: "gemini-1.5-flash",
  models: ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-2.0-flash"],
  requiresKey: true,
  isLocal: false,

  async checkAvailability() {
    return true;
  },

  async generate({ model, apiKey, prompt, signal }) {
    const encodedModel = encodeURIComponent(model);
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodedModel}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 220
          }
        }),
        signal
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.map((part) => part.text).join("") || "";
  }
};

module.exports = geminiProvider;
