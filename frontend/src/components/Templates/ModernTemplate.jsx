const ModernTemplate = ({ data }) => {
  const { personalInfo, experience, education, skills, projects } = data;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: '#1f2937' }}>
      <header style={{ borderBottom: '3px solid #4F46E5', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#111827', margin: '0 0 0.5rem 0', fontWeight: '800' }}>
          {personalInfo.fullName || 'YOUR NAME'}
        </h1>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', color: '#4b5563', fontSize: '0.9rem' }}>
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.address && <span>• {personalInfo.address}</span>}
        </div>
      </header>

      {personalInfo.summary && (
        <section style={{ marginBottom: '1.5rem' }}>
          <p style={{ lineHeight: '1.6', color: '#374151' }}>{personalInfo.summary}</p>
        </section>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          {experience.length > 0 && (
            <section style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#4F46E5', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                EXPERIENCE
              </h2>
              {experience.map((exp, i) => (
                <div key={i} style={{ marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h3 style={{ fontSize: '1.1rem', margin: '0', color: '#111827' }}>{exp.position}</h3>
                    <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>
                      {exp.startDate} - {exp.endDate}
                    </span>
                  </div>
                  <h4 style={{ margin: '0.25rem 0 0.5rem 0', fontWeight: '500', color: '#4b5563' }}>{exp.company}</h4>
                  <p style={{ margin: '0', fontSize: '0.95rem', lineHeight: '1.5', whiteSpace: 'pre-line' }}>{exp.description}</p>
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#4F46E5', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                PROJECTS
              </h2>
              {projects.map((proj, i) => (
                <div key={i} style={{ marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.25rem 0' }}>
                    {proj.title} {proj.link && <a href={proj.link} style={{ fontSize: '0.8rem', color: '#4F46E5', textDecoration: 'none' }}>[Link]</a>}
                  </h3>
                  <p style={{ margin: '0', fontSize: '0.95rem', lineHeight: '1.5' }}>{proj.description}</p>
                </div>
              ))}
            </section>
          )}
        </div>

        <div>
          {education.length > 0 && (
            <section style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#4F46E5', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                EDUCATION
              </h2>
              {education.map((edu, i) => (
                <div key={i} style={{ marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1rem', margin: '0 0 0.25rem 0', color: '#111827' }}>{edu.degree}</h3>
                  <div style={{ color: '#4b5563', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{edu.institution}</div>
                  <div style={{ color: '#6b7280', fontSize: '0.85rem' }}>
                    {edu.startDate} - {edu.endDate}
                    {edu.percentage && <span> • {edu.percentage}</span>}
                  </div>
                </div>
              ))}
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h2 style={{ fontSize: '1.25rem', color: '#4F46E5', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                SKILLS
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {skills.map((skill, i) => skill && (
                  <span key={i} style={{ background: '#f3f4f6', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.85rem' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModernTemplate;
