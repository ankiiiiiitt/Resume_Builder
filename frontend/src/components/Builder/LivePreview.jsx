import { useContext } from 'react';
import { ResumeContext } from '../../context/ResumeContext';
import ModernTemplate from '../Templates/ModernTemplate';
import ClassicTemplate from '../Templates/ClassicTemplate';

const LivePreview = ({ printRef }) => {
  const { resumeData } = useContext(ResumeContext);

  return (
    <div className="preview-wrapper" ref={printRef}>
      {resumeData.template === 'classic' ? (
        <ClassicTemplate data={resumeData} />
      ) : (
        <ModernTemplate data={resumeData} />
      )}
    </div>
  );
};

export default LivePreview;
