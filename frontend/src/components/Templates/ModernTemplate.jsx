const ModernTemplate = ({ data }) => {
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
      return <p style={{ margin: 0, textAlign: 'justify', fontSize: '10.5pt', color: '#374151' }}>{formatBoldText(description)}</p>;
    }
    return (
      <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0 0 0' }}>
        {lines.map((line, idx) => {
          const cleanLine = line.replace(/^[•\-\*\s]+/, '');
          return (
            <li key={idx} style={{ marginBottom: '0.15rem', textAlign: 'justify', fontSize: '10.5pt', color: '#374151' }}>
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
          <div style={{ fontSize: '10.5pt', marginBottom: '0.15rem', color: '#374151' }}>
            {(() => {
              const colonIdx = extractedTechStackLine.indexOf(':');
              if (colonIdx !== -1) {
                const label = extractedTechStackLine.substring(0, colonIdx);
                const value = extractedTechStackLine.substring(colonIdx + 1);
                return (
                  <span>
                    <strong style={{ fontWeight: '700', color: '#111827' }}>{label}:</strong>{formatBoldText(value)}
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
                <li key={idx} style={{ marginBottom: '0.15rem', textAlign: 'justify', fontSize: '10.5pt', color: '#374151' }}>
                  {formatBoldText(cleanLine)}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  };

  const contactInfo = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.address,
    personalInfo.linkedin && `LinkedIn: ${cleanLink(personalInfo.linkedin)}`,
    personalInfo.github && `GitHub: ${cleanLink(personalInfo.github)}`
  ].filter(Boolean);

  const sectionHeadingStyle = {
    fontSize: '13pt',
    color: '#4F46E5',
    borderBottom: '1.5px solid #e5e7eb',
    paddingBottom: '0.25rem',
    marginBottom: '0.5rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  };

  return (
    <div style={{ 
      fontFamily: "'Inter', sans-serif", 
      color: '#1f2937',
      padding: '0.5in 0.55in',
      lineHeight: '1.45',
      boxSizing: 'border-box'
    }}>
      {/* Header */}
      <header style={{ borderBottom: '2px solid #4F46E5', paddingBottom: '0.5rem', marginBottom: '0.85rem' }}>
        <h1 style={{ fontSize: '22pt', color: '#111827', margin: '0 0 0.25rem 0', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {personalInfo.fullName || 'YOUR NAME'}
        </h1>
        {contactInfo.length > 0 && (
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', color: '#4b5563', fontSize: '10.5pt', fontWeight: '500' }}>
            {contactInfo.map((info, idx, arr) => (
              <span key={idx}>
                {info}
                {idx < arr.length - 1 && <span style={{ marginLeft: '0.75rem', color: '#9ca3af' }}>•</span>}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Professional Summary */}
      {personalInfo.summary && (
        <section style={{ marginBottom: '0.85rem' }}>
          <p style={{ margin: 0, textAlign: 'justify', fontSize: '10.5pt', color: '#374151' }}>{formatBoldText(personalInfo.summary)}</p>
        </section>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={sectionHeadingStyle}>Skills</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
            {skills.map((skillLine, idx) => {
              const colonIndex = skillLine.indexOf(':');
              if (colonIndex !== -1) {
                const category = skillLine.substring(0, colonIndex);
                const list = skillLine.substring(colonIndex + 1);
                return (
                  <div key={idx} style={{ fontSize: '10.5pt', color: '#374151' }}>
                    <span style={{ fontWeight: '700', color: '#111827' }}>{formatBoldText(category)}:</span>{formatBoldText(list)}
                  </div>
                );
              }
              return (
                <div key={idx} style={{ fontSize: '10.5pt', color: '#374151' }}>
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
          <h2 style={sectionHeadingStyle}>Experience</h2>
          {experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h3 style={{ fontSize: '10.5pt', margin: '0', color: '#111827', fontWeight: '700' }}>{exp.position}</h3>
                <span style={{ fontSize: '10.5pt', color: '#6b7280', fontWeight: '500' }}>
                  {formatDates(exp.startDate, exp.endDate)}
                </span>
              </div>
              <h4 style={{ margin: '0.1rem 0 0.15rem 0', fontWeight: '600', color: '#4b5563', fontSize: '10.5pt', fontStyle: 'italic' }}>
                {exp.company}
              </h4>
              {renderBullets(exp.description)}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={sectionHeadingStyle}>Projects</h2>
          {projects.map((proj, i) => (
            <div key={i} style={{ marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h3 style={{ fontSize: '10.5pt', margin: '0 0 0.15rem 0', color: '#111827', fontWeight: '700' }}>
                  {proj.title}
                </h3>
                {proj.link && (
                  <span style={{ fontSize: '10.5pt' }}>
                    <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ color: '#4F46E5', textDecoration: 'none', fontWeight: '500' }}>
                      [Link]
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
          <h2 style={sectionHeadingStyle}>Education</h2>
          {education.map((edu, i) => (
            <div key={i} style={{ marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h3 style={{ fontSize: '10.5pt', margin: '0', color: '#111827', fontWeight: '700' }}>{edu.degree}</h3>
                <span style={{ fontSize: '10.5pt', color: '#6b7280', fontWeight: '500' }}>
                  {formatDates(edu.startDate, edu.endDate)}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10.5pt', color: '#4b5563' }}>
                <span>{edu.institution}</span>
                {edu.percentage && <span style={{ fontWeight: '600', color: '#374151' }}>{edu.percentage}</span>}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={sectionHeadingStyle}>Certifications</h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0' }}>
            {certifications.map((cert, i) => (
              <li key={i} style={{ marginBottom: '0.2rem', fontSize: '10.5pt', color: '#374151' }}>
                <span style={{ fontWeight: '600', color: '#111827' }}>{formatBoldText(cert.title)}</span> – {formatBoldText(cert.platform)}
                {cert.link && (
                  <span style={{ fontSize: '10.5pt', marginLeft: '0.5rem' }}>
                    (<a href={cert.link} target="_blank" rel="noopener noreferrer" style={{ color: '#4F46E5', textDecoration: 'none' }}>Link</a>)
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
          <h2 style={sectionHeadingStyle}>Co-curricular Activities</h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0' }}>
            {coCurricularActivities.map((act, i) => (
              <li key={i} style={{ marginBottom: '0.2rem', fontSize: '10.5pt', color: '#374151' }}>{formatBoldText(act)}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Achievements */}
      {achievements && achievements.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={sectionHeadingStyle}>Achievements</h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0' }}>
            {achievements.map((ach, i) => (
              <li key={i} style={{ marginBottom: '0.2rem', fontSize: '10.5pt', color: '#374151' }}>{formatBoldText(ach)}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default ModernTemplate;
