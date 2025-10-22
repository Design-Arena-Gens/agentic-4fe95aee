
"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';

interface Job {
  id: number;
  title: string;
  description: string;
  skills: string[];
  location: string;
  salary: number;
}

export default function EmployerDashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/jobs', {
          headers: { 'x-auth-token': token },
        });
        setJobs(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchJobs();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        '/api/jobs',
        { title, description, skills: skills.split(','), location, salary: parseFloat(salary) },
        { headers: { 'x-auth-token': token } }
      );
      setJobs([...jobs, res.data]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">Employer Dashboard</h1>
      <div className="my-4">
        <h2 className="text-xl font-bold">Post a new job</h2>
        <form onSubmit={handleSubmit}>
          {/* Form fields for job posting */}
        </form>
      </div>
      <div>
        <h2 className="text-xl font-bold">Posted Jobs</h2>
        <ul>
          {jobs.map((job) => (
            <li key={job.id}>{job.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
