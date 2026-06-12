async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data.message || "The AI service could not complete the request.";
    throw new Error(message);
  }

  return data;
}

export async function listAiProviders() {
  const response = await fetch("/api/ai/providers");
  const data = await parseResponse(response);
  return Array.isArray(data.providers) ? data.providers : [];
}

export async function requestAiAssistance(mode, payload) {
  const response = await fetch(`/api/ai/${mode}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  return parseResponse(response);
}
