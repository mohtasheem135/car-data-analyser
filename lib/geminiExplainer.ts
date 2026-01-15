import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

type ExplainInput = {
  weekday: string;
  basePrice: number;
  suggestedPrice: number;
  reasons: string[];
};

export async function generateExplanation(input: ExplainInput) {
  const prompt = `
You are a pricing advisor for a car rental platform.

Explain to the host why the price for ${input.weekday} is suggested to change
from $${input.basePrice} to $${input.suggestedPrice}.

Signals:
${input.reasons.map((r) => `- ${r}`).join("\n")}

Rules:
- Be concise (2–3 sentences)
- Be professional
- Do NOT mention AI
- Do NOT claim certainty
- Sound like a helpful assistant
`;

  const result = await model.generateContent(prompt);
  return result.response.text();
}
