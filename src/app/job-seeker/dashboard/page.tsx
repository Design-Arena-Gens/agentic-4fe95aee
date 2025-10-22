
"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';

interface Job {
  id: number;
  title: string;
  description: string;
  skills: string[];
  location: string;
  salary: number;
}

export default function JobSeekerDashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [profile, setProfile] = useState(null);
  // Add state for profile form

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get('/api/jobs');
        setJobs(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/profiles', {
                headers: { 'x-auth-token': token },
            });
            setProfile(res.data);
        } catch (error) {
            console.error(error);
        }
    }
    fetchJobs();
    fetchProfile();
  }, []);

  // Add handleSubmit for profile form

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">Job Seeker Dashboard</h1>
      {profile ? (
        <div>
            <h2 className="text-xl font-bold">Your Profile</h2>
            {/* Display profile */}
        </div>
      ) : (
        <div className="my-4">
          <h2 className="text-xl font-bold">Create your profile</h2>
          {/* Profile creation form */}
        </div>
      )}
      <div>
        <h2 className="text-xl font-bold">Available Jobs</h2>
        <ul>
          {jobs.map((job) => (
            <li key={job.id}>
              <Link href={`/jobs/${job.id}`}>{job.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
