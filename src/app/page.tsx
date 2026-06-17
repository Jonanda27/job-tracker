'use client';

import { useState, useEffect, useMemo } from 'react';
import { useJobTracker, JobApplication, JobStatus } from '@/hooks/useJobTracker';
import styles from './page.module.css';

export default function JobTrackerDashboard() {
  const { jobs, isLoaded, addJob, updateJob, deleteJob, clearAllJobs, stats } = useJobTracker();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobApplication | null>(null);

  const quotes = useMemo(() => [
    "Setiap penolakan adalah langkah lebih dekat menuju jawaban 'Ya'.",
    "Masa depan dimiliki oleh mereka yang percaya pada mimpi mereka.",
    "Jangan pernah menyerah, kesempatan besar sedang menantimu.",
    "Kegagalan hanyalah data, batu pijakan menuju kesuksesan.",
    "Teruslah bertumbuh, teruslah belajar setiap hari."
  ], []);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  // Form state
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState<JobStatus>('Dilamar');
  const [notes, setNotes] = useState('');
  const [link, setLink] = useState('');
  const [dateApplied, setDateApplied] = useState(new Date().toISOString().split('T')[0]);

  const resetForm = () => {
    setCompany('');
    setRole('');
    setStatus('Dilamar');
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

  const handleClearAll = () => {
    if (window.confirm("Apakah Anda yakin ingin menghapus SEMUA data lamaran? Tindakan ini tidak dapat dibatalkan.")) {
      clearAllJobs();
    }
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadgeClass = (status: JobStatus) => {
    switch (status) {
      case 'Dilamar': return 'badge-applied';
      case 'Wawancara': return 'badge-interview';
      case 'Penawaran': return 'badge-offer';
      case 'Ditolak': return 'badge-rejected';
      default: return 'badge-applied';
    }
  };

  if (!isLoaded) return null;

  return (
    <div className={styles.container}>
      
      {/* 3D Animated Background */}
      <div className={styles['animated-bg']}>
        {/* Glowing Orbs */}
        <div className={`${styles.orb} ${styles['orb-1']}`}></div>
        <div className={`${styles.orb} ${styles['orb-2']}`}></div>
        <div className={`${styles.orb} ${styles['orb-3']}`}></div>
        
        {/* 3D Glass Cubes */}
        <div className={styles['cube-container']}>
          {[1, 2, 3, 4, 5].map((num) => (
            <div key={num} className={`${styles.cube} ${styles[`cube-${num}`]}`}>
              <div className={`${styles.face} ${styles.front}`}></div>
              <div className={`${styles.face} ${styles.back}`}></div>
              <div className={`${styles.face} ${styles.right}`}></div>
              <div className={`${styles.face} ${styles.left}`}></div>
              <div className={`${styles.face} ${styles.top}`}></div>
              <div className={`${styles.face} ${styles.bottom}`}></div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Banner Section */}
      <div className={`${styles['hero-banner']} animate-fade-in`}>
        <div className={styles['hero-content']}>
          <div>
            <h1 className={styles['hero-title']}>Pelacak Lamaran</h1>
            <p className={styles['hero-subtitle']}>Kelola lamaran pekerjaan Anda dengan efisien.</p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {jobs.length > 0 && (
              <button 
                className="btn" 
                onClick={handleClearAll} 
                style={{ 
                  padding: '12px 20px', 
                  fontSize: '1rem', 
                  background: 'rgba(239, 68, 68, 0.1)', 
                  color: '#fca5a5', 
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.8)'; e.currentTarget.style.color = 'white'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; e.currentTarget.style.color = '#fca5a5'; }}
              >
                Kosongkan Data
              </button>
            )}
            <button className="btn btn-primary" onClick={() => handleOpenModal()} style={{ padding: '12px 24px', fontSize: '1.05rem' }}>
              + Lamaran Baru
            </button>
          </div>
        </div>
      </div>

      <section className={`${styles['stats-grid']} animate-fade-in delay-100`}>
        <div className={`glass-card ${styles['stat-card']}`}>
          <div className={styles['stat-value']}>{stats.total}</div>
          <div className={styles['stat-label']}>Total Lamaran</div>
        </div>
        <div className={`glass-card ${styles['stat-card']}`}>
          <div className={styles['stat-value']} style={{ color: '#3b82f6' }}>{stats.applied}</div>
          <div className={styles['stat-label']}>Dilamar</div>
        </div>
        <div className={`glass-card ${styles['stat-card']}`}>
          <div className={styles['stat-value']} style={{ color: '#f59e0b' }}>{stats.interviewing}</div>
          <div className={styles['stat-label']}>Wawancara</div>
        </div>
        <div className={`glass-card ${styles['stat-card']}`}>
          <div className={styles['stat-value']} style={{ color: '#10b981' }}>{stats.offer}</div>
          <div className={styles['stat-label']}>Penawaran</div>
        </div>
      </section>

      <section className={`animate-fade-in delay-200`}>
        <div className={styles.toolbar}>
          <input
            type="text"
            placeholder="Cari berdasarkan perusahaan atau posisi..."
            className={styles['search-bar']}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className={styles['quote-container']}>
            <div key={quoteIndex} className={styles['animated-quote']}>
              <span className={styles['quote-icon']}>✦</span>
              <div className={styles['quote-text']}>
                {quotes[quoteIndex].split(' ').map((word, i) => (
                  <span 
                    key={i} 
                    className={styles['jumping-word']} 
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    {word}&nbsp;
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <div className={styles['empty-state']}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5, color: 'var(--primary)' }}>
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="12" y1="18" x2="12" y2="12"></line>
              <line x1="9" y1="15" x2="15" y2="15"></line>
            </svg>
            <h3>Belum ada lamaran</h3>
            <p>Siap untuk melamar? Tambahkan lamaran pertama Anda untuk mulai melacak.</p>
            <button className="btn btn-primary" onClick={() => handleOpenModal()} style={{ marginTop: '10px' }}>
              Tambah Lamaran Sekarang
            </button>
          </div>
        ) : (
          <div className={styles['job-grid']}>
            {filteredJobs.map((job) => (
              <div key={job.id} className={styles['job-card']}>
                <div className={styles['job-card-header']}>
                  <div>
                    <div className={styles['job-company']}>{job.company}</div>
                    <div className={styles['job-role']}>{job.role}</div>
                  </div>
                  <span className={`badge ${getStatusBadgeClass(job.status)}`}>{job.status}</span>
                </div>
                
                <div className={styles['job-body']}>
                  <div className={styles['job-date']}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    Dilamar: {new Date(job.dateApplied).toLocaleDateString('id-ID')}
                  </div>
                  {job.notes && (
                    <div style={{ marginTop: '12px', fontSize: '0.95rem', fontStyle: 'italic', opacity: 0.8 }}>
                      "{job.notes.length > 60 ? job.notes.substring(0, 60) + '...' : job.notes}"
                    </div>
                  )}
                </div>

                <div className={styles['job-footer']}>
                  {job.link ? (
                    <a href={job.link} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Lihat Lowongan
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                  ) : (
                    <span></span>
                  )}
                  
                  <div className={styles['job-actions']}>
                    <button className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }} onClick={() => handleOpenModal(job)}>Edit</button>
                    <button className="btn btn-danger" style={{ padding: '8px 16px', fontSize: '0.9rem' }} onClick={() => deleteJob(job.id)}>Hapus</button>
                  </div>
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
              <h2 className={styles['modal-title']}>{editingJob ? 'Edit Lamaran' : 'Tambah Lamaran'}</h2>
              <button className={styles['close-btn']} onClick={handleCloseModal}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className={styles['form-group']}>
                <label>Nama Perusahaan</label>
                <input required type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Contoh: Google" />
              </div>
              <div className={styles['form-group']}>
                <label>Posisi / Peran</label>
                <input required type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Contoh: Frontend Engineer" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className={styles['form-group']}>
                  <label>Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value as JobStatus)}>
                    <option value="Dilamar">Dilamar</option>
                    <option value="Wawancara">Wawancara</option>
                    <option value="Penawaran">Penawaran</option>
                    <option value="Ditolak">Ditolak</option>
                  </select>
                </div>
                <div className={styles['form-group']}>
                  <label>Tanggal Melamar</label>
                  <input required type="date" value={dateApplied} onChange={(e) => setDateApplied(e.target.value)} />
                </div>
              </div>
              <div className={styles['form-group']}>
                <label>Tautan Lowongan (Opsional)</label>
                <input type="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://..." />
              </div>
              <div className={styles['form-group']}>
                <label>Catatan (Opsional)</label>
                <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Tuliskan catatan tambahan..." />
              </div>
              
              <div className={styles['form-actions']}>
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Batal</button>
                <button type="submit" className="btn btn-primary">{editingJob ? 'Simpan Perubahan' : 'Tambahkan'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
