import { Router } from 'express';
import { answerQuestion } from '../rag/retriever.js';

const router = Router();

router.post('/chat', async (req, res) => {
  const message = String(req.body?.message || '').trim();
  if (!message) return res.status(400).json({ message: 'Message is required.' });
  try {
    const result = await answerQuestion(message);
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || 'RAG request failed.' });
  }
});

export default router;
