
"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'next/navigation';

interface Job {
  id: number;
  title: string;
  description: string;
  skills: string[];
  location: string;
  salary: number;
}

export default function JobPage() {
  const [job, setJob] = useState<Job | null>(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`/api/jobs/${id}`);
        setJob(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    if (id) {
      fetchJob();
    }
  }, [id]);

  const handleApply = async () => {
    try {
        const token = localStorage.getItem('token');
        await axios.post('/api/applications', { job_id: id }, {
            headers: { 'x-auth-token': token },
        });
        alert('Application submitted!');
    } catch (error) {
        console.error(error);
    }
  }

  if (!job) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">{job.title}</h1>
      <p>{job.description}</p>
      <p>Skills: {job.skills.join(', ')}</p>
      <p>Location: {job.location}</p>
      <p>Salary: {job.salary}</p>
      <button onClick={handleApply} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Apply
      </button>
    </div>
  );
}
