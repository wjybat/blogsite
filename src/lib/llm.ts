type LlmMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type LlmResponse = {
  content: string;
};

const DEFAULT_MODEL = "gpt-4o-mini";

export async function callLlm(messages: LlmMessage[]): Promise<LlmResponse> {
  const apiKey = process.env.LLM_API_KEY;
  const baseUrl = process.env.LLM_API_BASE_URL ?? "https://api.openai.com/v1";
  const model = process.env.LLM_MODEL ?? DEFAULT_MODEL;

  if (!apiKey) {
    throw new Error("Missing LLM_API_KEY.");
  }

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.2,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`LLM request failed: ${response.status} ${errorBody}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const content = data.choices?.[0]?.message?.content?.trim();
  if (!content) {
    throw new Error("LLM response was empty.");
  }

  return { content };
}
