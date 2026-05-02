const ClassicTemplate = ({ data }) => {
  const { personalInfo, experience, education, skills, projects } = data;

  return (
    <div style={{ fontFamily: "'Times New Roman', serif", color: '#000', maxWidth: '800px', margin: '0 auto', lineHeight: '1.5' }}>
      <header style={{ textAlign: 'center', borderBottom: '1px solid #000', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', fontWeight: 'bold', textTransform: 'uppercase' }}>
          {personalInfo.fullName || 'YOUR NAME'}
        </h1>
        <div style={{ fontSize: '1rem' }}>
          {personalInfo.address && <span>{personalInfo.address} • </span>}
          {personalInfo.phone && <span>{personalInfo.phone} • </span>}
          {personalInfo.email && <span>{personalInfo.email}</span>}
        </div>
      </header>

      {personalInfo.summary && (
        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.1rem', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.5rem' }}>Professional Summary</h2>
          <p style={{ margin: 0 }}>{personalInfo.summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.1rem', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.5rem' }}>Experience</h2>
          {experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                <span>{exp.position}</span>
                <span>{exp.startDate} - {exp.endDate}</span>
              </div>
              <div style={{ fontStyle: 'italic', marginBottom: '0.25rem' }}>{exp.company}</div>
              <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.1rem', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.5rem' }}>Education</h2>
          {education.map((edu, i) => (
            <div key={i} style={{ marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                <span>{edu.degree}</span>
                <span>{edu.startDate} - {edu.endDate}</span>
              </div>
              <div>
                {edu.institution}
                {edu.percentage && <span> • {edu.percentage}</span>}
              </div>
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.1rem', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.5rem' }}>Projects</h2>
          {projects.map((proj, i) => (
            <div key={i} style={{ marginBottom: '0.5rem' }}>
              <div style={{ fontWeight: 'bold' }}>
                {proj.title} {proj.link && <span>({proj.link})</span>}
              </div>
              <p style={{ margin: 0 }}>{proj.description}</p>
            </div>
          ))}
        </section>
      )}

       {skills.length > 0 && (
        <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.1rem', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '0.5rem' }}>Skills</h2>
          <p style={{ margin: 0 }}>{skills.join(', ')}</p>
        </section>
      )}
    </div>
  );
};

export default ClassicTemplate;
