import { OpenAiProvider } from "./openai.provider.js";
import type { AiProvider } from "./types.js";

let provider: AiProvider = new OpenAiProvider();

export function setAiProvider(nextProvider: AiProvider) {
  provider = nextProvider;
}

export function getAiProvider() {
  return provider;
}
