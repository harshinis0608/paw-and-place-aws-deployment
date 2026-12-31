# Simple RAG Landing Page

A deliberately simple full-stack starter based on the uploaded Paw & Place landing page.

## Structure

- `frontend/` — React + Vite landing page and chatbot UI
- `backend/` — Node.js + Express RAG API
- `backend/data/documents/` — your knowledge-base text files
- `backend/data/vectors.json` — generated embeddings (created after indexing)

## Run frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Run backend

In another terminal:

```bash
cd backend
npm install
copy .env.example .env
```

Put your OpenAI API key in `.env`, then:

```bash
npm run index
npm run dev
```

The backend runs at http://localhost:4000.

## Add your own RAG knowledge

1. Put `.txt` or `.md` files into `backend/data/documents/`.
2. Run `npm run index` whenever the documents change.
3. Start the backend with `npm run dev`.
4. Open the chat bubble on the website.

## Important

This starter intentionally uses a tiny JSON vector store instead of a hosted vector database so the project stays easy to understand. Once the RAG flow works, you can replace `rag/vectorStore.js` with Chroma, Pinecone, Qdrant, etc. without changing the frontend.

## Contact form

The contact form is left as a simple frontend form for now. The RAG chatbot is the backend feature implemented in this starter.
