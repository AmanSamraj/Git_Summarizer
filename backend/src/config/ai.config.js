
import "dotenv/config";

const apiKey = process.env.GEMINI_API_KEY;

const model =
  process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

export const aiConfig = {
  apiKey,
  model,
  apiUrl: `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
};

export function checkAIConfiguration() {
  if (!apiKey) {
    throw new Error(
      "Gemini API key is missing. Add GEMINI_API_KEY to your backend .env file."
    );
  }

  return true;
}
