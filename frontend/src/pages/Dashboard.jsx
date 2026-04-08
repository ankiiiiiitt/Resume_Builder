import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { ResumeContext } from '../context/ResumeContext';
import api from '../services/api';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const { resumes, fetchResumes, loadResume, resetResume } = useContext(ResumeContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      fetchResumes();
    }
  }, [user, navigate]);

  const handleCreateNew = () => {
    resetResume();
    navigate('/builder');
  };

  const handleEdit = (id) => {
    loadResume(id);
    navigate('/builder');
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      try {
        await api.delete(`/resume/${id}`);
        fetchResumes();
      } catch (err) {
        console.error('Error deleting resume');
      }
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>My Resumes</h2>
        <button onClick={handleCreateNew} className="btn btn-primary">
          <Plus size={18} /> Create New
        </button>
      </div>

      {resumes.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>You haven't created any resumes yet.</p>
          <button onClick={handleCreateNew} className="btn btn-primary">Start Building Now</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {resumes.map(resume => (
            <div key={resume._id} className="card">
              <h3 style={{ marginBottom: '0.5rem' }}>{resume.personalInfo.fullName || 'Untitled Resume'}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Template: {resume.template} <br/>
                Last updated: {new Date(resume.updatedAt).toLocaleDateString()}
              </p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => handleEdit(resume._id)} className="btn btn-secondary" style={{ flex: 1 }}>
                  <Edit2 size={16} /> Edit
                </button>
                <button onClick={() => handleDelete(resume._id)} className="btn btn-outline" style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
