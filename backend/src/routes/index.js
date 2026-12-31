import { Router } from 'express';
import { sendSuccess } from '../utils/response.js';

const router = Router();

router.get('/health', (req, res) => {
    return sendSuccess(res, 200, 'Backend Hackathon 2027 berjalan normal.', {
        status: 'OK',
        timestamp: new Date().toISOString(),
    });
});

export default router;