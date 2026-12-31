import OpenAI from 'openai';

// Ollama exposes an OpenAI-compatible API, so we keep the same SDK
// and just point it at the local Ollama server instead of OpenAI.
export const EMBED_MODEL = process.env.EMBED_MODEL || 'nomic-embed-text';
export const CHAT_MODEL = process.env.CHAT_MODEL || 'llama3.2';

export function getClient() {
  return new OpenAI({
    baseURL: process.env.OLLAMA_BASE_URL || 'http://localhost:11434/v1',
    apiKey: 'ollama', // required by the SDK, ignored by Ollama
  });
}

export async function createEmbedding(text) {
  const client = getClient();
  const response = await client.embeddings.create({ model: EMBED_MODEL, input: text });
  return response.data[0].embedding;
}
//this file connects with Ollama (local, free) and with its help converts text to numbers/vectors
      //           createEmbedding()
      //                  │
      //                  ▼
      //  "Where can I groom my dog?"
      //                  │
      //                  ▼
      //            Ollama API
      //                  │
      //                  ▼
      //         embedding model
      //                  │
      //                  ▼
      //   [0.021, -0.143, 0.782, ...]
      //                  │
      //                  ▼
      //               return
// Chunk 1
// "Paw Pantry sells healthy food..."
//         ↓
// [0.12, -0.32, 0.44, ...]

//function that embeds 1 chunk