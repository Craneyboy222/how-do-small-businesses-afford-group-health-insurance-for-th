import express from 'express';
import { uploadDocument, getDocumentsByUserId } from '../services/documentService';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// Upload document
router.post('/', [
  body('userId').isInt(),
  body('documentType').isIn(['quote', 'policy', 'billing']),
  body('filePath').isString()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { userId, documentType, filePath } = req.body;

  try {
    const document = await uploadDocument({ userId, documentType, filePath });
    res.status(201).json(document);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Get documents by user ID
router.get('/:userId', async (req, res) => {
  const { userId } = req.params;

  try {
    const documents = await getDocumentsByUserId(parseInt(userId, 10));
    res.json(documents);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;