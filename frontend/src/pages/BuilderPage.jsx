import { useContext, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import html2pdf from 'html2pdf.js';
import { Save, Download, ArrowLeft } from 'lucide-react';
import MultiStepForm from '../components/Builder/MultiStepForm';
import LivePreview from '../components/Builder/LivePreview';
import { ResumeContext } from '../context/ResumeContext';
import { AuthContext } from '../context/AuthContext';

const BuilderPage = () => {
  const { saveResume } = useContext(ResumeContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const printRef = useRef();

  const handleSave = async () => {
    if (!user) {
      alert('Please login to save your resume.');
      navigate('/login');
      return;
    }
    await saveResume();
    alert('Resume saved successfully!');
  };

  const handleDownload = () => {
    const element = printRef.current;
    const opt = {
      margin:       0,
      filename:     'resume.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="builder-layout">
      <div className="builder-sidebar">
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid var(--border-color)', background: 'var(--surface-color)' }}>
          <button onClick={() => navigate(user ? '/dashboard' : '/')} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem' }}>
            <ArrowLeft size={16} /> Back
          </button>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button onClick={handleSave} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem' }}>
              <Save size={16} /> Save
            </button>
            <button onClick={handleDownload} className="btn btn-primary" style={{ padding: '0.4rem 0.8rem' }}>
              <Download size={16} /> Export PDF
            </button>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'hidden' }}>
           <MultiStepForm />
        </div>
      </div>
      <div className="builder-main">
        <LivePreview printRef={printRef} />
      </div>
    </div>
  );
};

export default BuilderPage;
