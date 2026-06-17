'use client';

import { useState, useEffect } from 'react';

export type JobStatus = 'Dilamar' | 'Wawancara' | 'Penawaran' | 'Ditolak';

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  dateApplied: string;
  status: JobStatus;
  notes: string;
  link: string;
}

export function useJobTracker() {
  const [jobs, setJobs] = useState<JobApplication[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage
  useEffect(() => {
    const savedJobs = localStorage.getItem('jobTracker_applications');
    if (savedJobs) {
      try {
        setJobs(JSON.parse(savedJobs));
      } catch (e) {
        console.error('Failed to parse jobs from localStorage', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage whenever jobs change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('jobTracker_applications', JSON.stringify(jobs));
    }
  }, [jobs, isLoaded]);

  const addJob = (job: Omit<JobApplication, 'id'>) => {
    const newJob = { ...job, id: crypto.randomUUID() };
    setJobs((prev) => [newJob, ...prev]);
  };

  const updateJob = (id: string, updatedFields: Partial<JobApplication>) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === id ? { ...job, ...updatedFields } : job))
    );
  };

  const deleteJob = (id: string) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  };

  const clearAllJobs = () => {
    setJobs([]);
    localStorage.removeItem('jobTracker_applications');
  };

  const stats = {
    total: jobs.length,
    applied: jobs.filter(j => j.status === 'Dilamar').length,
    interviewing: jobs.filter(j => j.status === 'Wawancara').length,
    offer: jobs.filter(j => j.status === 'Penawaran').length,
    rejected: jobs.filter(j => j.status === 'Ditolak').length,
  };

  return {
    jobs,
    isLoaded,
    addJob,
    updateJob,
    deleteJob,
    clearAllJobs,
    stats,
  };
}
