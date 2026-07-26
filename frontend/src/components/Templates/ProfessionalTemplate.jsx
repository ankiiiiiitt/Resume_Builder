import React from 'react';

const ProfessionalTemplate = ({ data }) => {
  const { personalInfo, experience, education, skills, projects, certifications, coCurricularActivities, achievements } = data;

  const sectionHeadingStyle = {
    fontSize: '13pt',
    fontWeight: '700',
    textTransform: 'uppercase',
    borderBottom: '1.5px solid #000',
    marginTop: '0.85rem',
    marginBottom: '0.4rem',
    paddingBottom: '2px',
    color: '#000'
  };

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
    return `${start} – ${end}`;
  };

  const renderBullets = (description) => {
    if (!description) return null;
    const lines = description.split('\n').map(line => line.trim()).filter(Boolean);
    return (
      <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0' }}>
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
                    <strong style={{ fontWeight: '750' }}>{label}:</strong>{formatBoldText(value)}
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
    personalInfo.phone,
    personalInfo.email,
    personalInfo.address,
    personalInfo.linkedin && `LinkedIn: ${cleanLink(personalInfo.linkedin)}`,
    personalInfo.github && `GitHub: ${cleanLink(personalInfo.github)}`
  ].filter(Boolean).join('   |   ');

  return (
    <div style={{ 
      fontFamily: "'Inter', 'Segoe UI', sans-serif", 
      color: '#000', 
      lineHeight: '1.4', 
      fontSize: '10.5pt',
      padding: '0.5in 0.55in',
      boxSizing: 'border-box'
    }}>
      {/* Header */}
      <header style={{ textAlign: 'center', marginBottom: '0.85rem' }}>
        <h1 style={{ fontSize: '22pt', margin: '0', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {personalInfo.fullName || 'YOUR NAME'}
        </h1>
        {contactDetails && (
          <div style={{ 
            fontSize: '10.5pt', 
            marginTop: '0.3rem',
            fontWeight: '500',
            color: '#333'
          }}>
            {contactDetails}
          </div>
        )}
      </header>

      {/* Professional Summary */}
      <section style={{ marginBottom: '0.85rem' }}>
        <h2 style={sectionHeadingStyle}>PROFESSIONAL SUMMARY</h2>
        <p style={{ textAlign: 'justify', margin: '0', fontSize: '10.5pt' }}>
          {personalInfo.summary ? formatBoldText(personalInfo.summary) : 'Aspiring professional seeking opportunities to leverage my skills and contribute to impactful projects.'}
        </p>
      </section>

      {/* Technical Skills */}
      {skills && skills.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={sectionHeadingStyle}>TECHNICAL SKILLS</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
            {skills.map((skillLine, idx) => {
              const colonIndex = skillLine.indexOf(':');
              if (colonIndex !== -1) {
                const category = skillLine.substring(0, colonIndex);
                const list = skillLine.substring(colonIndex + 1);
                return (
                  <div key={idx} style={{ fontSize: '10.5pt', textAlign: 'justify' }}>
                    <span style={{ fontWeight: '700' }}>{formatBoldText(category)}:</span>{formatBoldText(list)}
                  </div>
                );
              }
              return (
                <div key={idx} style={{ fontSize: '10.5pt', textAlign: 'justify' }}>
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
          <h2 style={sectionHeadingStyle}>WORK EXPERIENCE</h2>
          {experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: '700', fontSize: '10.5pt' }}>{exp.position}</span>
                <span style={{ fontWeight: '500', fontSize: '10.5pt' }}>{formatDates(exp.startDate, exp.endDate)}</span>
              </div>
              <div style={{ fontStyle: 'italic', fontWeight: '600', color: '#333', fontSize: '10.5pt', marginBottom: '0.15rem' }}>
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
          <h2 style={sectionHeadingStyle}>PROJECTS</h2>
          {projects.map((proj, i) => (
            <div key={i} style={{ marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: '700', fontSize: '10.5pt' }}>{proj.title}</span>
                {proj.link && (
                  <span style={{ fontSize: '10.5pt' }}>
                    <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>
                      {proj.link}
                    </a>
                  </span>
                )}
              </div>
              {renderProjectDescription(proj)}
              {proj.technologies && !proj.techStack && (
                <div style={{ fontSize: '10.5pt', margin: '0.15rem 0 0 0' }}>
                  <span style={{ fontWeight: '700' }}>Tools & Technologies:</span> {formatBoldText(proj.technologies)}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={sectionHeadingStyle}>EDUCATION</h2>
          {education.map((edu, i) => (
            <div key={i} style={{ marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: '700', fontSize: '10.5pt' }}>
                  {edu.degree} {edu.major ? `– ${edu.major}` : ''}
                </span>
                <span style={{ fontWeight: '500', fontSize: '10.5pt' }}>{formatDates(edu.startDate, edu.endDate)}</span>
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
          <h2 style={sectionHeadingStyle}>CERTIFICATIONS</h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0' }}>
            {certifications.map((cert, i) => (
              <li key={i} style={{ marginBottom: '0.2rem', fontSize: '10.5pt' }}>
                <span style={{ fontWeight: '600' }}>{formatBoldText(cert.title)}</span> – {formatBoldText(cert.platform)}
                {cert.link && (
                  <span style={{ fontSize: '10.5pt', color: '#555', marginLeft: '0.5rem' }}>
                    (<a href={cert.link} target="_blank" rel="noopener noreferrer" style={{ color: '#555', textDecoration: 'underline' }}>Link</a>)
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
          <h2 style={sectionHeadingStyle}>CO-CURRICULAR ACTIVITIES</h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0' }}>
            {coCurricularActivities.map((act, i) => (
              <li key={i} style={{ marginBottom: '0.2rem', fontSize: '10.5pt' }}>{formatBoldText(act)}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Achievements */}
      {achievements && achievements.length > 0 && (
        <section style={{ marginBottom: '0.85rem' }}>
          <h2 style={sectionHeadingStyle}>ACHIEVEMENTS</h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: '0.15rem 0' }}>
            {achievements.map((ach, i) => (
              <li key={i} style={{ marginBottom: '0.2rem', fontSize: '10.5pt' }}>{formatBoldText(ach)}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default ProfessionalTemplate;
