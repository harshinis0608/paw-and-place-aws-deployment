import { createEmbedding, getClient, CHAT_MODEL } from './embeddings.js';
import { loadVectors, cosineSimilarity } from './vectorStore.js';

// Simple greetings don't need document search, so answer them directly
const GREETING = /^\s*(hi+|hii+|hello+|hey+|hola|namaste|yo|howdy|good\s+(morning|afternoon|evening))\W*$/i;

export async function answerQuestion(question) {
  if (GREETING.test(question)) {
    return {
      answer: 'Hi there! 🐾 Welcome to Paw & Place. I can help with our services, care hours, and Paw Pantry treats. What would you like to know?',
      sources: []
    };
  }

  const vectors = await loadVectors();
  if (!vectors.length) throw new Error('No indexed documents yet. Add text files to backend/data/documents and run: npm run index');

  const questionVector = await createEmbedding(question);  //embedding the question 
  //why? -> creates vector and comparison between vectors are easy rther than text
  const matches = vectors
    .map(item => ({ ...item, score: cosineSimilarity(questionVector, item.embedding) })) //compare and give similarity scores
    .sort((a, b) => b.score - a.score) //take highest scores
    .slice(0, 4); //send only top 4 to the LLM

  const context = matches.map((m, i) => `SOURCE ${i + 1}:\n${m.text}`).join('\n\n'); //take 4chunks and combine
  const client = getClient();
  const response = await client.chat.completions.create({
    model: CHAT_MODEL,
    temperature: 0.2,
    messages: [
      { role: 'system', content: 'You are the friendly assistant for Paw & Place, a dog care and wellness center. Answer using only the provided website context. Keep replies short and warm. If the user greets you or makes small talk, reply politely and offer to help. If the answer (for example a price) is not in the context, do not guess or make up numbers; say you do not have that detail and suggest contacting the team through the website contact form or the phone number in the context.' },
      { role: 'user', content: `Context:\n${context}\n\nQuestion:\n${question}` }
    ]
  });

  return {
    answer: response.choices[0].message.content,
    sources: matches.map(m => ({ source: m.source, score: Number(m.score.toFixed(3)) }))
  };
}

//Use embeddings to find relevant information and ask the AI to answer

//Take the user's question → 
// find relevant information from your documents → 
// give that information to the AI → 
// return the answer.

//getClient -> Used to connect to Ollama so we can eventually ask the AI to generate the answer.