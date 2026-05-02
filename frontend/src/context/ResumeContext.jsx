import { createContext, useState } from 'react';
import api from '../services/api';

export const ResumeContext = createContext();

const initialResumeData = {
  template: 'modern',
  personalInfo: { fullName: '', email: '', phone: '', address: '', summary: '' },
  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
  coCurricularActivities: [],
  achievements: []
};

export const ResumeProvider = ({ children }) => {
  const [resumeData, setResumeData] = useState(initialResumeData);
  const [resumes, setResumes] = useState([]);
  const [currentId, setCurrentId] = useState(null);

  const fetchResumes = async () => {
    try {
      const res = await api.get('/resume');
      setResumes(res.data);
    } catch (err) {
      console.error('Failed to fetch resumes', err);
    }
  };

  const saveResume = async () => {
    try {
      if (currentId) {
        await api.put(`/resume/${currentId}`, resumeData);
      } else {
        const res = await api.post('/resume', resumeData);
        setCurrentId(res.data._id);
      }
      fetchResumes();
    } catch (err) {
      console.error('Failed to save resume', err);
    }
  };

  const loadResume = (id) => {
    const found = resumes.find(r => r._id === id);
    if (found) {
      setResumeData(found);
      setCurrentId(found._id);
    }
  };
  
  const resetResume = () => {
    setResumeData(initialResumeData);
    setCurrentId(null);
  };

  return (
    <ResumeContext.Provider value={{ 
      resumeData, 
      setResumeData, 
      resumes, 
      fetchResumes, 
      saveResume, 
      loadResume,
      resetResume,
      currentId
    }}>
      {children}
    </ResumeContext.Provider>
  );
};
