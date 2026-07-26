const ClassicTemplate = ({ data }) => {
  const { personalInfo, experience, education, skills, projects, certifications, coCurricularActivities, achievements } = data;

  const formatBoldText = (text) => {
    if (!text) return '';
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} style={{ fontWeight: 'bold' }}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const cleanLink = (url) => {
    if (!url) return '';
    return url.replace(/^(https?:\/\/)?(www\.)?/, '');
  };

  const formatDates = (startDate, endDate) => {
    const start = startDate ? startDate.trim() : '';
    const end = endDate ? endDate.trim() : '';
    if (!start && !end) return '';
    if (!start) return end;
    if (!end) return start;
    return `${start} - ${end}`;
  };

  const renderBullets = (description) => {
    if (!description) return null;
    const lines = description.split('\n').map(line => line.trim()).filter(Boolean);
    if (lines.length <= 1) {
      return <p style={{ margin: 0, textAlign: 'justify', fontSize: '10.5pt' }}>{formatBoldText(description)}</p>;
    }
    return (
      <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0 0 0' }}>
        {lines.map((line, idx) => {
          const cleanLine = line.replace(/^[•\-\*\s]+/, '');
          return (
            <li key={idx} style={{ marginBottom: '0.15rem', textAlign: 'justify', fontSize: '10.5pt' }}>
              {formatBoldText(cleanLine)}
            </li>
          );
        })}
      </ul>
    );
  };

  const renderProjectDescription = (proj) => {
    const description = proj.description;
    const techStack = proj.techStack;
    
    const lines = description ? description.split('\n').map(line => line.trim()).filter(Boolean) : [];
    const techStackPrefixes = ['tech stack:', 'technologies:', 'tools:', 'tools & technologies:'];
    
    let extractedTechStackLine = techStack ? `Tech Stack: ${techStack}` : null;
    const bulletLines = [];

    lines.forEach(line => {
      const lowerLine = line.toLowerCase();
      if (techStackPrefixes.some(prefix => lowerLine.startsWith(prefix))) {
        if (!extractedTechStackLine) {
          extractedTechStackLine = line;
        }
      } else {
        bulletLines.push(line);
      }
    });

    return (
      <div style={{ marginTop: '0.15rem' }}>
        {extractedTechStackLine && (
          <div style={{ fontSize: '10.5pt', marginBottom: '0.15rem', color: '#000' }}>
            {(() => {
              const colonIdx = extractedTechStackLine.indexOf(':');
              if (colonIdx !== -1) {
                const label = extractedTechStackLine.substring(0, colonIdx);
                const value = extractedTechStackLine.substring(colonIdx + 1);
                return (
                  <span>
                    <strong style={{ fontWeight: 'bold' }}>{label}:</strong>{formatBoldText(value)}
                  </span>
                );
              }
              return formatBoldText(extractedTechStackLine);
            })()}
          </div>
        )}
        {bulletLines.length > 0 && (
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0 0 0' }}>
            {bulletLines.map((line, idx) => {
              const cleanLine = line.replace(/^[•\-\*\s]+/, '');
              return (
                <li key={idx} style={{ marginBottom: '0.15rem', textAlign: 'justify', fontSize: '10.5pt' }}>
                  {formatBoldText(cleanLine)}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  };

  const contactDetails = [
    personalInfo.address,
    personalInfo.phone,
    personalInfo.email,
    personalInfo.linkedin && `LinkedIn: ${cleanLink(personalInfo.linkedin)}`,
    personalInfo.github && `GitHub: ${cleanLink(personalInfo.github)}`
  ].filter(Boolean).join('   •   ');

  return (
    <div style={{ 
      fontFamily: "'Times New Roman', Times, serif", 
      color: '#000', 
      padding: '0.5in 0.55in', 
      lineHeight: '1.35', 
      fontSize: '10.5pt',
      boxSizing: 'border-box'
    }}>
      {/* Header */}
      <header style={{ textAlign: 'center', borderBottom: '1.5px solid #000', paddingBottom: '0.5rem', marginBottom: '0.85rem' }}>
        <h1 style={{ fontSize: '22pt', margin: '0 0 0.25rem 0', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {personalInfo.fullName || 'YOUR NAME'}
        </h1>
        {contactDetails && (
          <div style={{ fontSize: '10.5pt', color: '#333' }}>
            {contactDetails}
          </div>
        )}
      </header>

      {/* Professional Summary */}
      {personalInfo.summary && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={{ fontSize: '13pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.3rem', paddingBottom: '2px' }}>
            Professional Summary
          </h2>
          <p style={{ margin: 0, textAlign: 'justify', fontSize: '10.5pt' }}>{formatBoldText(personalInfo.summary)}</p>
        </section>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={{ fontSize: '13pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.3rem', paddingBottom: '2px' }}>
            Skills
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
            {skills.map((skillLine, idx) => {
              const colonIndex = skillLine.indexOf(':');
              if (colonIndex !== -1) {
                const category = skillLine.substring(0, colonIndex);
                const list = skillLine.substring(colonIndex + 1);
                return (
                  <div key={idx} style={{ fontSize: '10.5pt' }}>
                    <span style={{ fontWeight: 'bold' }}>{formatBoldText(category)}:</span>{formatBoldText(list)}
                  </div>
                );
              }
              return (
                <div key={idx} style={{ fontSize: '10.5pt' }}>
                  {formatBoldText(skillLine)}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Work Experience */}
      {experience && experience.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={{ fontSize: '13pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.3rem', paddingBottom: '2px' }}>
            Experience
          </h2>
          {experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '10.5pt' }}>
                <span>{exp.position}</span>
                <span style={{ fontWeight: 'normal', fontSize: '10.5pt' }}>{formatDates(exp.startDate, exp.endDate)}</span>
              </div>
              <div style={{ fontStyle: 'italic', marginBottom: '0.15rem', color: '#333', fontSize: '10.5pt', fontWeight: 'bold' }}>
                {exp.company}
              </div>
              {renderBullets(exp.description)}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={{ fontSize: '13pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.3rem', paddingBottom: '2px' }}>
            Projects
          </h2>
          {projects.map((proj, i) => (
            <div key={i} style={{ marginBottom: '0.5rem' }}>
              <div style={{ fontWeight: 'bold', fontSize: '10.5pt', display: 'flex', justifyContent: 'space-between' }}>
                <span>{proj.title}</span>
                {proj.link && (
                  <span style={{ fontWeight: 'normal', fontSize: '10.5pt' }}>
                    <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>
                      {proj.link}
                    </a>
                  </span>
                )}
              </div>
              {renderProjectDescription(proj)}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={{ fontSize: '13pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.3rem', paddingBottom: '2px' }}>
            Education
          </h2>
          {education.map((edu, i) => (
            <div key={i} style={{ marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '10.5pt' }}>
                <span>{edu.degree}</span>
                <span style={{ fontWeight: 'normal', fontSize: '10.5pt' }}>{formatDates(edu.startDate, edu.endDate)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10.5pt', color: '#333' }}>
                <span>{edu.institution}</span>
                {edu.percentage && <span style={{ fontWeight: '600' }}>{edu.percentage}</span>}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={{ fontSize: '13pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.3rem', paddingBottom: '2px' }}>
            Certifications
          </h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0' }}>
            {certifications.map((cert, i) => (
              <li key={i} style={{ marginBottom: '0.15rem', fontSize: '10.5pt' }}>
                <span style={{ fontWeight: 'bold' }}>{formatBoldText(cert.title)}</span> – {formatBoldText(cert.platform)}
                {cert.link && (
                  <span style={{ fontSize: '10.5pt', marginLeft: '0.5rem' }}>
                    (<a href={cert.link} target="_blank" rel="noopener noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>Link</a>)
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Co-curricular Activities */}
      {coCurricularActivities && coCurricularActivities.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={{ fontSize: '13pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.3rem', paddingBottom: '2px' }}>
            Co-curricular Activities
          </h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0' }}>
            {coCurricularActivities.map((act, i) => (
              <li key={i} style={{ marginBottom: '0.15rem', fontSize: '10.5pt' }}>{formatBoldText(act)}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Achievements */}
      {achievements && achievements.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={{ fontSize: '13pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.3rem', paddingBottom: '2px' }}>
            Achievements
          </h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0' }}>
            {achievements.map((ach, i) => (
              <li key={i} style={{ marginBottom: '0.15rem', fontSize: '10.5pt' }}>{formatBoldText(ach)}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default ClassicTemplate;
