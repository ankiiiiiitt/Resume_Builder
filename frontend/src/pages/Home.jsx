import { Link } from 'react-router-dom';
import { FileText, Wand2, Download } from 'lucide-react';

const Home = () => {
  return (
    <div className="container">
      <section className="hero">
        <h1>Create a Professional Resume in Minutes</h1>
        <p>Our intuitive resume builder helps you create a standout resume dynamically. Beautiful templates, ATS-friendly designs, and instant PDF downloads.</p>
        <Link to="/builder" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
          Build My Resume Now
        </Link>
      </section>

      <section style={{ padding: '4rem 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <Wand2 size={40} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
          <h3>Dynamic Live Preview</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>See your resume update in real-time as you type. No guesswork needed.</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <FileText size={40} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
          <h3>Premium Templates</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Choose from multiple professionally designed templates to fit your industry.</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <Download size={40} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
          <h3>Instant PDF Output</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Export to a high-quality PDF format perfectly scaled for A4 printing and digital sharing.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
