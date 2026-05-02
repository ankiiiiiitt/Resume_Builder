import React from 'react';

const ProfessionalTemplate = ({ data }) => {
  const { personalInfo, experience, education, skills, projects, certifications, coCurricularActivities, achievements } = data;

  const sectionHeadingStyle = {
    fontSize: '1.2rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    borderBottom: '1.5px solid #000',
    marginTop: '1.2rem',
    marginBottom: '0.6rem',
    color: '#000'
  };

  const listStyle = {
    paddingLeft: '1.2rem',
    margin: '0.3rem 0',
  };

  return (
    <div style={{ 
      fontFamily: "'Inter', 'Segoe UI', sans-serif", 
      color: '#000', 
      lineHeight: '1.4', 
      fontSize: '10.5pt',
      padding: '20px'
    }}>
      {/* Header */}
      <header style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h1 style={{ fontSize: '2.4rem', margin: '0', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {personalInfo.fullName || 'YOUR NAME'}
        </h1>
        <div style={{ 
          fontSize: '9pt', 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '8px', 
          flexWrap: 'wrap',
          marginTop: '5px',
          fontWeight: '500'
        }}>
          {personalInfo.phone && <span>📞 {personalInfo.phone} |</span>}
          {personalInfo.email && <span>📧 {personalInfo.email} |</span>}
          {personalInfo.address && <span>📍 {personalInfo.address} |</span>}
          {/* Mocking LinkedIn and GitHub icons/links since they might not be in personalInfo yet */}
        </div>
      </header>

      {/* Career Objective */}
      <section>
        <h2 style={sectionHeadingStyle}>CAREER OBJECTIVE</h2>
        <p style={{ textAlign: 'justify', margin: '0' }}>
          {personalInfo.summary || 'Aspiring professional seeking opportunities to leverage my skills and contribute to impactful projects.'}
        </p>
      </section>
      
      {/* Work Experience */}
      {experience && experience.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>WORK EXPERIENCE</h2>
          {experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: '800', fontSize: '1.1rem' }}>{exp.position}</span>
                <span style={{ fontWeight: '500' }}>{exp.startDate} – {exp.endDate}</span>
              </div>
              <div style={{ fontStyle: 'italic', fontWeight: '600', color: '#333' }}>{exp.company}</div>
              <ul style={{ listStyleType: 'disc', ...listStyle }}>
                <li style={{ textAlign: 'justify', whiteSpace: 'pre-line' }}>{exp.description}</li>
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>EDUCATION</h2>
          <ul style={{ listStyleType: 'disc', ...listStyle }}>
            {education.map((edu, i) => (
              <li key={i} style={{ marginBottom: '5px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontWeight: '700' }}>
                    {edu.degree} {edu.major ? `– ${edu.major}` : ''}
                  </span>
                  <span style={{ fontWeight: '500' }}>{edu.startDate} – {edu.endDate}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span>{edu.institution}</span>
                    <span style={{ flex: 1, borderBottom: '1px dotted #999', margin: '0 8px', position: 'relative', top: '-4px' }}></span>
                    {edu.percentage && <span style={{ fontWeight: '600' }}>{edu.percentage}</span>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Projects */}
      {projects.length> 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>PROJECTS</h2>
          {projects.map((proj, i) => (
            <div key={i} style={{ marginBottom: '10px' }}>
              <div style={{ fontWeight: '800', fontSize: '1.1rem' }}>{proj.title}</div>
              <ul style={{ listStyleType: 'disc', ...listStyle }}>
                <li style={{ textAlign: 'justify' }}>
                    <span style={{ fontWeight: '700' }}>Description:</span> {proj.description}
                </li>
                {proj.technologies && (
                  <li>
                    <span style={{ fontWeight: '700' }}>Tools & Technologies:</span> {proj.technologies}
                  </li>
                )}
                {proj.link && (
                  <li>
                    <span style={{ fontWeight: '700' }}>Link:</span> {proj.link}
                  </li>
                )}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Technical Skills */}
      {skills.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>TECHNICAL SKILLS</h2>
          <ul style={{ listStyleType: 'disc', ...listStyle }}>
            {/* Logic to group skills if they were structured, otherwise just list them */}
            <li>{skills.join(', ')}</li>
          </ul>
        </section>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>CERTIFICATIONS</h2>
          <ul style={{ listStyleType: 'disc', ...listStyle }}>
            {certifications.map((cert, i) => (
              <li key={i} style={{ marginBottom: '4px' }}>
                <span style={{ fontWeight: '600' }}>{cert.title}</span> – {cert.platform}
                {cert.link && <div style={{ fontSize: '9pt', color: '#444' }}>🔗 {cert.link}</div>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Co-curricular Activities */}
      {coCurricularActivities && coCurricularActivities.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>CO-CURRICULAR ACTIVITIES</h2>
          <ul style={{ listStyleType: 'disc', ...listStyle }}>
            {coCurricularActivities.map((act, i) => (
              <li key={i}>{act}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Achievements */}
      {achievements && achievements.length > 0 && (
        <section>
          <h2 style={{ ...sectionHeadingStyle, textTransform: 'none' }}>Achievements</h2>
          <ul style={{ listStyleType: 'disc', ...listStyle }}>
            {achievements.map((ach, i) => (
              <li key={i}>{ach}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default ProfessionalTemplate;
