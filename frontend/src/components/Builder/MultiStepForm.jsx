import { useContext, useState } from 'react';
import { ResumeContext } from '../../context/ResumeContext';
import aiService from '../../services/aiService';
import { Sparkles, Loader2 } from 'lucide-react';

const MultiStepForm = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const [activeTab, setActiveTab] = useState('personal');
  const [loadingAI, setLoadingAI] = useState(null); // stores field ID being enhanced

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
    const skills = e.target.value.split('\n').filter(line => line.trim() !== '');
    setResumeData({ ...resumeData, skills });
  };

  const handleAIEnhance = async (type, text, section, index = null, field = null) => {
    if (!text && type !== 'skills') {
      alert('Please enter some text first for AI to enhance.');
      return;
    }

    const loadingId = index !== null ? `${section}-${index}-${field}` : section;
    setLoadingAI(loadingId);

    try {
      const enhancedText = await aiService.enhanceText(type, text);
      
      if (index !== null) {
        handleArrayChange(section, index, field, enhancedText);
      } else if (section === 'personalInfo') {
        handleChange('personalInfo', 'summary', enhancedText);
      } else if (section === 'skills') {
        const separator = enhancedText.includes('\n') ? '\n' : ',';
        const skillsArr = enhancedText.split(separator).map(s => s.trim()).filter(Boolean);
        setResumeData({ ...resumeData, skills: skillsArr });
      }
    } catch (error) {
      alert(error);
    } finally {
      setLoadingAI(null);
    }
  };

  const makeSelectionBold = (inputId, section, field, index = null) => {
    const textarea = document.getElementById(inputId);
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;

    if (start !== end) {
      const selectedText = text.substring(start, end);
      const newText = text.substring(0, start) + `**${selectedText}**` + text.substring(end);
      
      if (index !== null) {
        handleArrayChange(section, index, field, newText);
      } else if (section === 'personalInfo') {
        handleChange('personalInfo', field, newText);
      }

      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start, end + 4);
      }, 0);
    } else {
      const newText = text.substring(0, start) + '****' + text.substring(end);
      if (index !== null) {
        handleArrayChange(section, index, field, newText);
      } else if (section === 'personalInfo') {
        handleChange('personalInfo', field, newText);
      }

      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + 2, start + 2);
      }, 0);
    }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', overflowX: 'auto', borderBottom: '1px solid var(--border-color)', padding: '1rem', gap: '0.5rem' }}>
        {['Template', 'Personal', 'Experience', 'Education', 'Skills', 'Projects', 'Certifications', 'Activities', 'Achievements'].map(tab => (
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
              <option value="professional">Impact Professional (New)</option>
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
              <label className="form-label">LinkedIn URL</label>
              <input type="text" className="form-input" value={resumeData.personalInfo.linkedin || ''} onChange={e => handleChange('personalInfo', 'linkedin', e.target.value)} placeholder="e.g. linkedin.com/in/username" />
            </div>
            <div className="form-group">
              <label className="form-label">GitHub URL</label>
              <input type="text" className="form-input" value={resumeData.personalInfo.github || ''} onChange={e => handleChange('personalInfo', 'github', e.target.value)} placeholder="e.g. github.com/username" />
            </div>
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label className="form-label" style={{ marginBottom: 0 }}>Professional Summary</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button 
                    type="button"
                    onClick={() => makeSelectionBold('summary-input', 'personalInfo', 'summary')}
                    className="btn btn-outline"
                    style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', minWidth: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    title="Bold Selection"
                  >
                    B
                  </button>
                  <button 
                    onClick={() => handleAIEnhance('summary', resumeData.personalInfo.summary, 'personalInfo')}
                    className="btn btn-secondary btn-sm"
                    disabled={loadingAI === 'personalInfo'}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}
                  >
                    {loadingAI === 'personalInfo' ? <Loader2 className="animate-spin" size={14} /> : <Sparkles size={14} />}
                    AI Enhance
                  </button>
                </div>
              </div>
              <textarea id="summary-input" className="form-input" value={resumeData.personalInfo.summary} onChange={e => handleChange('personalInfo', 'summary', e.target.value)} rows={4} placeholder="e.g. Dedicated software engineer with 5 years of experience..." />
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', marginBottom: '0.25rem' }}>
                  <label className="form-label" style={{ fontSize: '0.875rem', marginBottom: 0 }}>Job Description</label>
                  <button 
                    type="button"
                    onClick={() => makeSelectionBold(`exp-desc-${index}`, 'experience', 'description', index)}
                    className="btn btn-outline"
                    style={{ padding: '0.1rem 0.4rem', fontSize: '0.7rem', fontWeight: 'bold', minWidth: '22px', height: '22px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                    title="Bold Selection"
                  >
                    B
                  </button>
                </div>
                <div style={{ position: 'relative' }}>
                  <textarea 
                    id={`exp-desc-${index}`}
                    placeholder="Job Description" 
                    className="form-input" 
                    value={exp.description} 
                    onChange={e => handleArrayChange('experience', index, 'description', e.target.value)} 
                    rows={3}
                  />
                  <button 
                    onClick={() => handleAIEnhance('description', exp.description, 'experience', index, 'description')}
                    className="btn btn-secondary btn-sm"
                    disabled={loadingAI === `experience-${index}-description`}
                    style={{ 
                      position: 'absolute', 
                      bottom: '0.5rem', 
                      right: '0.5rem',
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.4rem', 
                      fontSize: '0.7rem', 
                      padding: '0.15rem 0.4rem',
                      opacity: 0.8
                    }}
                  >
                    {loadingAI === `experience-${index}-description` ? <Loader2 className="animate-spin" size={12} /> : <Sparkles size={12} />}
                    AI Fix
                  </button>
                </div>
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
                  <input type="text" placeholder="Percentage/CGPA" className="form-input" value={edu.percentage || ''} onChange={e => handleArrayChange('education', index, 'percentage', e.target.value)} />
                </div>
              </div>
            ))}
            <button onClick={() => addArrayItem('education', { institution: '', degree: '', startDate: '', endDate: '', percentage: '' })} className="btn btn-secondary">+ Add Education</button>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="form-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="form-section-title">Skills</h3>
              <button 
                onClick={() => handleAIEnhance('skills', resumeData.skills.join('\n'), 'skills')}
                className="btn btn-secondary btn-sm"
                disabled={loadingAI === 'skills'}
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}
              >
                {loadingAI === 'skills' ? <Loader2 className="animate-spin" size={14} /> : <Sparkles size={14} />}
                AI Suggest
              </button>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Enter each category on a new line (e.g. Programming: Python, C++)</p>
            <textarea 
              className="form-input" 
              value={resumeData.skills.join('\n')} 
              onChange={handleSkillChange}
              placeholder="e.g. Programming: Python, C++&#10;Machine Learning: Machine Learning, Data Mining"
              rows={6}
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
                <input type="text" placeholder="Tech Stack (e.g. Python, Pandas, Scikit-learn)" className="form-input" style={{ marginTop: '0.5rem' }} value={proj.techStack || ''} onChange={e => handleArrayChange('projects', index, 'techStack', e.target.value)} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', marginBottom: '0.25rem' }}>
                  <label className="form-label" style={{ fontSize: '0.875rem', marginBottom: 0 }}>Project Description</label>
                  <button 
                    type="button"
                    onClick={() => makeSelectionBold(`proj-desc-${index}`, 'projects', 'description', index)}
                    className="btn btn-outline"
                    style={{ padding: '0.1rem 0.4rem', fontSize: '0.7rem', fontWeight: 'bold', minWidth: '22px', height: '22px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                    title="Bold Selection"
                  >
                    B
                  </button>
                </div>
                <div style={{ position: 'relative' }}>
                  <textarea 
                    id={`proj-desc-${index}`}
                    placeholder="Project Description" 
                    className="form-input" 
                    value={proj.description} 
                    onChange={e => handleArrayChange('projects', index, 'description', e.target.value)} 
                    rows={3}
                  />
                  <button 
                    onClick={() => handleAIEnhance('description', proj.description, 'projects', index, 'description')}
                    className="btn btn-secondary btn-sm"
                    disabled={loadingAI === `projects-${index}-description`}
                    style={{ 
                      position: 'absolute', 
                      bottom: '0.5rem', 
                      right: '0.5rem',
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.4rem', 
                      fontSize: '0.7rem', 
                      padding: '0.15rem 0.4rem',
                      opacity: 0.8
                    }}
                  >
                    {loadingAI === `projects-${index}-description` ? <Loader2 className="animate-spin" size={12} /> : <Sparkles size={12} />}
                    AI Fix
                  </button>
                </div>
              </div>
            ))}
            <button onClick={() => addArrayItem('projects', { title: '', link: '', description: '', techStack: '' })} className="btn btn-secondary">+ Add Project</button>
          </div>
        )}

        {/* New sections */}
        {activeTab === 'certifications' && (
          <div className="form-section">
            <h3 className="form-section-title">Certifications</h3>
            {resumeData.certifications.map((cert, index) => (
              <div key={index} className="entry-card">
                 <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <h4>Certification {index + 1}</h4>
                  <button onClick={() => removeArrayItem('certifications', index)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', color: 'var(--danger-color)' }}>Remove</button>
                </div>
                <input type="text" placeholder="Title" className="form-input" style={{ marginTop: '0.5rem' }} value={cert.title} onChange={e => handleArrayChange('certifications', index, 'title', e.target.value)} />
                <input type="text" placeholder="Platform/Issuer" className="form-input" style={{ marginTop: '0.5rem' }} value={cert.platform} onChange={e => handleArrayChange('certifications', index, 'platform', e.target.value)} />
                <input type="text" placeholder="Link" className="form-input" style={{ marginTop: '0.5rem' }} value={cert.link} onChange={e => handleArrayChange('certifications', index, 'link', e.target.value)} />
              </div>
            ))}
            <button onClick={() => addArrayItem('certifications', { title: '', platform: '', link: '' })} className="btn btn-secondary">+ Add Certification</button>
          </div>
        )}

        {activeTab === 'activities' && (
          <div className="form-section">
            <h3 className="form-section-title">Co-curricular Activities</h3>
            {resumeData.coCurricularActivities.map((act, index) => (
              <div key={index} className="form-group" style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input 
                  type="text" 
                  className="form-input" 
                  value={act} 
                  onChange={e => {
                    const updated = [...resumeData.coCurricularActivities];
                    updated[index] = e.target.value;
                    setResumeData({ ...resumeData, coCurricularActivities: updated });
                  }} 
                />
                <button onClick={() => removeArrayItem('coCurricularActivities', index)} className="btn btn-outline" style={{ color: 'var(--danger-color)' }}>×</button>
              </div>
            ))}
            <button onClick={() => addArrayItem('coCurricularActivities', '')} className="btn btn-secondary">+ Add Activity</button>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="form-section">
            <h3 className="form-section-title">Achievements</h3>
            {resumeData.achievements.map((ach, index) => (
              <div key={index} className="form-group" style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input 
                  type="text" 
                  className="form-input" 
                  value={ach} 
                  onChange={e => {
                    const updated = [...resumeData.achievements];
                    updated[index] = e.target.value;
                    setResumeData({ ...resumeData, achievements: updated });
                  }} 
                />
                <button onClick={() => removeArrayItem('achievements', index)} className="btn btn-outline" style={{ color: 'var(--danger-color)' }}>×</button>
              </div>
            ))}
            <button onClick={() => addArrayItem('achievements', '')} className="btn btn-secondary">+ Add Achievement</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiStepForm;
