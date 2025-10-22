
import { Router } from 'express';
import pool from '../db/db';
import auth from '../middleware/auth';

const router = Router();

// Apply to a job
router.post('/', auth, async (req, res) => {
  const { job_id, message } = req.body;
  const job_seeker_id = (req as any).user.id;

  if (!job_id) {
    return res.status(400).json({ message: 'Please provide a job id' });
  }

  try {
    const newApplication = await pool.query(
      'INSERT INTO applications (job_id, job_seeker_id, message) VALUES ($1, $2, $3) RETURNING *',
      [job_id, job_seeker_id, message]
    );
    res.status(201).json(newApplication.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
