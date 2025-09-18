import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generatePortfolioZip } from '../generator';

export default function Preview({ liveData, isLive = false }) {
  const [formData, setFormData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isLive && liveData) {
      setFormData(liveData);
    } else if (!isLive) {
      const stored = sessionStorage.getItem('portfolioForm');
      if (stored) {
        setFormData(JSON.parse(stored));
      } else {
        navigate('/');
      }
    }
  }, [isLive, liveData, navigate]);

  if (!formData) return <div>Loading…</div>;

  const { projects, theme, accentColor } = formData;

  // Apply accent color as CSS variable
  document.documentElement.style.setProperty('--accent', accentColor || '#0077cc');

  return (
    <div className={`container ${theme}`}>
      <header>
        <h1>{formData.name || 'Untitled Portfolio'}</h1>
        <p>{formData.bio}</p>
        <p>Email: {formData.email}</p>
        <p>GitHub: {formData.github}</p>
        <p>LinkedIn: {formData.linkedin}</p>
      </header>

      {/* Theme-aware project layout */}
      <main className={theme === 'theme3' ? 'grid-container' : ''}>
        {projects.map((p, i) => {
          const file =
            p.image instanceof File ? p.image :
            (p.image && p.image[0] instanceof File) ? p.image[0] : null;

          const imgSrc = file ? URL.createObjectURL(file) : null;

          if (theme === 'theme3') {
            return (
              <div key={i} className="card">
                {imgSrc && <img src={imgSrc} alt={p.title} />}
                <div className="card-header">
                  <h2>{p.title}</h2>
                </div>
                <p>{p.description}</p>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer">
                    Visit
                  </a>
                )}
              </div>
            );
          }

          if (theme === 'theme2') {
            return (
              <div key={i} className="project">
                <h2>{p.title}</h2>
                {imgSrc && <img src={imgSrc} alt={p.title} />}
                <p>{p.description}</p>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer">
                    Visit
                  </a>
                )}
              </div>
            );
          }

          // Default to Theme 1
          return (
            <div key={i} className="project">
              {imgSrc && <img src={imgSrc} alt={p.title} />}
              <div className="project-info">
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer">
                    Visit
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </main>

      <div className="form-actions" style={{ marginTop: '2rem' }}>
        {!isLive && <button onClick={() => navigate('/')}>Back</button>}
        <button onClick={() => generatePortfolioZip(formData)}>Download Site</button>
      </div>
    </div>
  );
}
