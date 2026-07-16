import express from 'express';
import { getResume, saveResume } from '../controllers/resumeController.js';

const router = express.Router();

router.route('/').get(getResume).post(saveResume);

export default router;
