'use client';

import { useState } from 'react';
import { useJobTracker, JobApplication, JobStatus } from '@/hooks/useJobTracker';
import styles from './page.module.css';

export default function JobTrackerDashboard() {
  const { jobs, isLoaded, addJob, updateJob, deleteJob, stats } = useJobTracker();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobApplication | null>(null);

  // Form state
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState<JobStatus>('Applied');
  const [notes, setNotes] = useState('');
  const [link, setLink] = useState('');
  const [dateApplied, setDateApplied] = useState(new Date().toISOString().split('T')[0]);

  const resetForm = () => {
    setCompany('');
    setRole('');
    setStatus('Applied');
    setNotes('');
    setLink('');
    setDateApplied(new Date().toISOString().split('T')[0]);
    setEditingJob(null);
  };

  const handleOpenModal = (job?: JobApplication) => {
    if (job) {
      setEditingJob(job);
      setCompany(job.company);
      setRole(job.role);
      setStatus(job.status);
      setNotes(job.notes);
      setLink(job.link);
      setDateApplied(job.dateApplied);
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingJob) {
      updateJob(editingJob.id, { company, role, status, notes, link, dateApplied });
    } else {
      addJob({ company, role, status, notes, link, dateApplied });
    }
    handleCloseModal();
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadgeClass = (status: JobStatus) => {
    switch (status) {
      case 'Applied': return 'badge-applied';
      case 'Interviewing': return 'badge-interview';
      case 'Offer': return 'badge-offer';
      case 'Rejected': return 'badge-rejected';
      default: return 'badge-applied';
    }
  };

  if (!isLoaded) return null; // Or a loading spinner

  return (
    <div className={styles.container}>
      <header className={`${styles.header} animate-fade-in`}>
        <div>
          <h1 className="gradient-text">Job Tracker</h1>
          <p>Manage your applications efficiently.</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          + New Application
        </button>
      </header>

      <section className={`${styles['stats-grid']} animate-fade-in delay-100`}>
        <div className={`glass-card ${styles['stat-card']}`}>
          <div className={styles['stat-value']}>{stats.total}</div>
          <div className={styles['stat-label']}>Total Applications</div>
        </div>
        <div className={`glass-card ${styles['stat-card']}`}>
          <div className={styles['stat-value']} style={{ background: 'linear-gradient(to right, #60a5fa, #3b82f6)', WebkitBackgroundClip: 'text' }}>{stats.applied}</div>
          <div className={styles['stat-label']}>Applied</div>
        </div>
        <div className={`glass-card ${styles['stat-card']}`}>
          <div className={styles['stat-value']} style={{ background: 'linear-gradient(to right, #fbbf24, #f59e0b)', WebkitBackgroundClip: 'text' }}>{stats.interviewing}</div>
          <div className={styles['stat-label']}>Interviewing</div>
        </div>
        <div className={`glass-card ${styles['stat-card']}`}>
          <div className={styles['stat-value']} style={{ background: 'linear-gradient(to right, #34d399, #10b981)', WebkitBackgroundClip: 'text' }}>{stats.offer}</div>
          <div className={styles['stat-label']}>Offers</div>
        </div>
      </section>

      <section className={`animate-fade-in delay-200`}>
        <div className={styles.toolbar}>
          <input
            type="text"
            placeholder="Search company or role..."
            className={styles['search-bar']}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredJobs.length === 0 ? (
          <div className={`glass-panel ${styles['empty-state']}`}>
            <h3>No applications found</h3>
            <p>Ready to apply? Add your first job application to start tracking.</p>
          </div>
        ) : (
          <div className={styles['job-list']}>
            {filteredJobs.map((job) => (
              <div key={job.id} className={`glass-card ${styles['job-item']}`}>
                <div>
                  <div className={styles['job-company']}>{job.company}</div>
                  <div className={styles['job-role']}>{job.role}</div>
                </div>
                <div className={styles['job-date']}>Applied: {job.dateApplied}</div>
                <div>
                  <span className={`badge ${getStatusBadgeClass(job.status)}`}>{job.status}</span>
                </div>
                <div>
                  {job.link && (
                    <a href={job.link} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.9rem' }}>
                      View Posting
                    </a>
                  )}
                </div>
                <div className={styles['job-actions']}>
                  <button className="btn btn-secondary" onClick={() => handleOpenModal(job)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => deleteJob(job.id)}>Del</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Modal */}
      {isModalOpen && (
        <div className={styles['modal-overlay']}>
          <div className={`glass-panel ${styles['modal-content']} animate-fade-in`}>
            <div className={styles['modal-header']}>
              <h2 className={styles['modal-title']}>{editingJob ? 'Edit Application' : 'Add Application'}</h2>
              <button className={styles['close-btn']} onClick={handleCloseModal}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className={styles['form-group']}>
                <label>Company Name</label>
                <input required type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. Google" />
              </div>
              <div className={styles['form-group']}>
                <label>Role</label>
                <input required type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Frontend Engineer" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className={styles['form-group']}>
                  <label>Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value as JobStatus)}>
                    <option value="Applied">Applied</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div className={styles['form-group']}>
                  <label>Date Applied</label>
                  <input required type="date" value={dateApplied} onChange={(e) => setDateApplied(e.target.value)} />
                </div>
              </div>
              <div className={styles['form-group']}>
                <label>Job Posting Link</label>
                <input type="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://..." />
              </div>
              <div className={styles['form-group']}>
                <label>Notes</label>
                <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Any notes..." />
              </div>
              
              <div className={styles['form-actions']}>
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingJob ? 'Save Changes' : 'Add Job'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
