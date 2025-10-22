
import { Router } from 'express';
import pool from '../db/db';
import auth from '../middleware/auth';

const router = Router();

// Post a job
router.post('/', auth, async (req, res) => {
  const { title, description, skills, location, salary } = req.body;
  const employer_id = (req as any).user.id;

  if (!title || !description || !skills || !location) {
    return res.status(400).json({ message: 'Please provide all required fields' });
  }

  try {
    const newJob = await pool.query(
      'INSERT INTO jobs (employer_id, title, description, skills, location, salary) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [employer_id, title, description, skills, location, salary]
    );
    res.status(201).json(newJob.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await pool.query('SELECT * FROM jobs');
    res.json(jobs.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get a single job
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const job = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
    if (job.rows.length === 0) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get applicants for a job
router.get('/:id/applicants', auth, async (req, res) => {
    const { id } = req.params;
    const employer_id = (req as any).user.id;

    try {
        const job = await pool.query('SELECT * FROM jobs WHERE id = $1 AND employer_id = $2', [id, employer_id]);
        if (job.rows.length === 0) {
            return res.status(404).json({ message: 'Job not found or you are not the owner' });
        }

        const applicants = await pool.query(
            'SELECT u.email, p.name, p.skills, p.experience, a.message FROM applications a JOIN users u ON a.job_seeker_id = u.id JOIN profiles p ON a.job_seeker_id = p.user_id WHERE a.job_id = $1',
            [id]
        );
        res.json(applicants.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});


export default router;
