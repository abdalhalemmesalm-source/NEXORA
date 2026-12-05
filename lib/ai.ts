import { GoogleGenAI } from "@google/genai";

const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function runAI(prompt: string, task: string) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_NOT_CONFIGURED");
  }

  const ai = new GoogleGenAI({ apiKey });

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents:
          "You are NEXORA AI assistant. " +
          "Task: " + task + ". " +
          "Be accurate and helpful. " +
          "Reply in the same language as the user. " +
          "User request: " + prompt,
      });

      return response.text || "لم أتمكن من إنشاء إجابة.";

    } catch (error: any) {
      const message = String(error?.message || "");
      const status = error?.status || error?.code;

      const temporary =
        status === 503 ||
        status === 429 ||
        message.includes("UNAVAILABLE") ||
        message.includes("high demand") ||
        message.includes("503");

      if (!temporary || attempt === 2) {
        throw error;
      }

      await sleep(1500 * (attempt + 1));
    }
  }

  throw new Error("تعذر تنفيذ الطلب بعد عدة محاولات.");
}