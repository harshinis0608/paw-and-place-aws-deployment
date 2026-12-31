import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createEmbedding } from './embeddings.js';
import { saveVectors } from './vectorStore.js';

const dir = path.join(process.cwd(), 'data', 'documents');
const files = (await fs.readdir(dir)).filter(name => /\.(txt|md)$/i.test(name));
const vectors = [];

for (const name of files) {
  const text = await fs.readFile(path.join(dir, name), 'utf8');
  const chunks = text.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
  for (const chunk of chunks) {
    vectors.push({ source: name, text: chunk, embedding: await createEmbedding(chunk) });
    console.log(`Indexed ${name}`);
  }
}

await saveVectors(vectors);
console.log(`Done. Indexed ${vectors.length} chunks.`);


// Take all your website documents → 
// split them into smaller pieces → 
// turn each piece into an embedding → 
// save them for later searching.

// This process is called indexing.

//this file uses the function in embedding.js and embeds manyyy chunks