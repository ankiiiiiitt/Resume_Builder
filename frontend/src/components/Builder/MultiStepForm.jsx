import { useContext, useState } from 'react';
import { ResumeContext } from '../../context/ResumeContext';

const MultiStepForm = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const [activeTab, setActiveTab] = useState('personal');

  const handleChange = (section, field, value) => {
    if (section === 'personalInfo') {
      setResumeData({
        ...resumeData,
        personalInfo: { ...resumeData.personalInfo, [field]: value }
      });
    } else if (section === 'template') {
        setResumeData({ ...resumeData, template: value });
    }
  };

  const handleArrayChange = (section, index, field, value) => {
    const updatedArray = [...resumeData[section]];
    updatedArray[index] = { ...updatedArray[index], [field]: value };
    setResumeData({ ...resumeData, [section]: updatedArray });
  };

  const addArrayItem = (section, item) => {
    setResumeData({ ...resumeData, [section]: [...resumeData[section], item] });
  };

  const removeArrayItem = (section, index) => {
    const updatedArray = [...resumeData[section]];
    updatedArray.splice(index, 1);
    setResumeData({ ...resumeData, [section]: updatedArray });
  };

  const handleSkillChange = (e) => {
    const skills = e.target.value.split(',').map(s => s.trim());
    setResumeData({ ...resumeData, skills });
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', overflowX: 'auto', borderBottom: '1px solid var(--border-color)', padding: '1rem', gap: '0.5rem' }}>
        {['Template', 'Personal', 'Experience', 'Education', 'Skills', 'Projects'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            className={`btn ${activeTab === tab.toLowerCase() ? 'btn-primary' : 'btn-outline'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
        {activeTab === 'template' && (
          <div className="form-section">
            <h3 className="form-section-title">Select Template</h3>
            <select 
              className="form-input" 
              value={resumeData.template} 
              onChange={(e) => handleChange('template', null, e.target.value)}
            >
              <option value="modern">Modern Professional</option>
              <option value="classic">Timeless Classic</option>
            </select>
          </div>
        )}

        {activeTab === 'personal' && (
          <div className="form-section">
            <h3 className="form-section-title">Personal Information</h3>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" value={resumeData.personalInfo.fullName} onChange={e => handleChange('personalInfo', 'fullName', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" className="form-input" value={resumeData.personalInfo.email} onChange={e => handleChange('personalInfo', 'email', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input type="text" className="form-input" value={resumeData.personalInfo.phone} onChange={e => handleChange('personalInfo', 'phone', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Address</label>
              <input type="text" className="form-input" value={resumeData.personalInfo.address} onChange={e => handleChange('personalInfo', 'address', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Professional Summary</label>
              <textarea className="form-input" value={resumeData.personalInfo.summary} onChange={e => handleChange('personalInfo', 'summary', e.target.value)} />
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="form-section">
            <h3 className="form-section-title">Work Experience</h3>
            {resumeData.experience.map((exp, index) => (
              <div key={index} className="entry-card">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <h4>Experience {index + 1}</h4>
                  <button onClick={() => removeArrayItem('experience', index)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', color: 'var(--danger-color)' }}>Remove</button>
                </div>
                <input type="text" placeholder="Company" className="form-input" style={{ marginTop: '0.5rem' }} value={exp.company} onChange={e => handleArrayChange('experience', index, 'company', e.target.value)} />
                <input type="text" placeholder="Position" className="form-input" style={{ marginTop: '0.5rem' }} value={exp.position} onChange={e => handleArrayChange('experience', index, 'position', e.target.value)} />
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <input type="text" placeholder="Start Date" className="form-input" value={exp.startDate} onChange={e => handleArrayChange('experience', index, 'startDate', e.target.value)} />
                  <input type="text" placeholder="End Date" className="form-input" value={exp.endDate} onChange={e => handleArrayChange('experience', index, 'endDate', e.target.value)} />
                </div>
                <textarea placeholder="Job Description" className="form-input" style={{ marginTop: '0.5rem' }} value={exp.description} onChange={e => handleArrayChange('experience', index, 'description', e.target.value)} />
              </div>
            ))}
            <button onClick={() => addArrayItem('experience', { company: '', position: '', startDate: '', endDate: '', description: '' })} className="btn btn-secondary">+ Add Experience</button>
          </div>
        )}

        {activeTab === 'education' && (
          <div className="form-section">
            <h3 className="form-section-title">Education</h3>
            {resumeData.education.map((edu, index) => (
              <div key={index} className="entry-card">
                 <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <h4>Education {index + 1}</h4>
                  <button onClick={() => removeArrayItem('education', index)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', color: 'var(--danger-color)' }}>Remove</button>
                </div>
                <input type="text" placeholder="Institution" className="form-input" style={{ marginTop: '0.5rem' }} value={edu.institution} onChange={e => handleArrayChange('education', index, 'institution', e.target.value)} />
                <input type="text" placeholder="Degree" className="form-input" style={{ marginTop: '0.5rem' }} value={edu.degree} onChange={e => handleArrayChange('education', index, 'degree', e.target.value)} />
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <input type="text" placeholder="Start Year" className="form-input" value={edu.startDate} onChange={e => handleArrayChange('education', index, 'startDate', e.target.value)} />
                  <input type="text" placeholder="End Year" className="form-input" value={edu.endDate} onChange={e => handleArrayChange('education', index, 'endDate', e.target.value)} />
                </div>
              </div>
            ))}
            <button onClick={() => addArrayItem('education', { institution: '', degree: '', startDate: '', endDate: '' })} className="btn btn-secondary">+ Add Education</button>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="form-section">
            <h3 className="form-section-title">Skills</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Enter skills separated by commas (,)</p>
            <textarea 
              className="form-input" 
              value={resumeData.skills.join(', ')} 
              onChange={handleSkillChange}
              placeholder="e.g. JavaScript, React, Node.js, Project Management"
            />
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="form-section">
            <h3 className="form-section-title">Projects</h3>
            {resumeData.projects.map((proj, index) => (
              <div key={index} className="entry-card">
                 <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <h4>Project {index + 1}</h4>
                  <button onClick={() => removeArrayItem('projects', index)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', color: 'var(--danger-color)' }}>Remove</button>
                </div>
                <input type="text" placeholder="Project Title" className="form-input" style={{ marginTop: '0.5rem' }} value={proj.title} onChange={e => handleArrayChange('projects', index, 'title', e.target.value)} />
                <input type="text" placeholder="Project Link" className="form-input" style={{ marginTop: '0.5rem' }} value={proj.link} onChange={e => handleArrayChange('projects', index, 'link', e.target.value)} />
                <textarea placeholder="Project Description" className="form-input" style={{ marginTop: '0.5rem' }} value={proj.description} onChange={e => handleArrayChange('projects', index, 'description', e.target.value)} />
              </div>
            ))}
            <button onClick={() => addArrayItem('projects', { title: '', link: '', description: '' })} className="btn btn-secondary">+ Add Project</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiStepForm;
