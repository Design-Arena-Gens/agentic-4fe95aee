
import { Router } from 'express';
import pool from '../db/db';
import auth from '../middleware/auth';

const router = Router();

// Create a profile
router.post('/', auth, async (req, res) => {
  const { name, skills, experience, preferred_role, preferred_location } = req.body;
  const user_id = (req as any).user.id;

  if (!name || !skills) {
    return res.status(400).json({ message: 'Please provide name and skills' });
  }

  try {
    const newProfile = await pool.query(
      'INSERT INTO profiles (user_id, name, skills, experience, preferred_role, preferred_location) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [user_id, name, skills, experience, preferred_role, preferred_location]
    );
    res.status(201).json(newProfile.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get a user's profile
router.get('/', auth, async (req, res) => {
  const user_id = (req as any).user.id;
  try {
    const profile = await pool.query('SELECT * FROM profiles WHERE user_id = $1', [user_id]);
    if (profile.rows.length === 0) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json(profile.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
