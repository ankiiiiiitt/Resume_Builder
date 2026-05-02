import { useContext } from 'react';
import { ResumeContext } from '../../context/ResumeContext';
import ModernTemplate from '../Templates/ModernTemplate';
import ClassicTemplate from '../Templates/ClassicTemplate';
import ProfessionalTemplate from '../Templates/ProfessionalTemplate';

const LivePreview = ({ printRef }) => {
  const { resumeData } = useContext(ResumeContext);

  const renderTemplate = () => {
    switch (resumeData.template) {
      case 'professional': return <ProfessionalTemplate data={resumeData} />;
      case 'classic': return <ClassicTemplate data={resumeData} />;
      default: return <ModernTemplate data={resumeData} />;
    }
  };

  return (
    <div className="preview-wrapper" ref={printRef}>
      {renderTemplate()}
    </div>
  );
};

export default LivePreview;
