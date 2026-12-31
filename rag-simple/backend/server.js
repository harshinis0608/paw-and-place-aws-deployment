import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import chatRouter from './routes/chat.js';
import { sendContactEmail } from './email.js';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use('/api', chatRouter);
app.post('/api/contact', async (req, res) => {
  const {
    name,
    email,
    dogName,
    service,
    message,
  } = req.body;

  try {
    await sendContactEmail({
      name,
      email,
      dogName,
      service,
      message,
    });

    res.json({
      message: 'Thanks for reaching out! Your message has been sent successfully.',
    });
  } catch (error) {
    console.error('Email error:', error);

    res.status(500).json({
      message: 'Could not send your message. Please try again.',
    });
  }
});
app.get('/api/health', (req, res) => res.json({ ok: true }));

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});
