import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import Preview from './Preview';

export default function Home() {
  const navigate = useNavigate();

  // Set up form with sensible defaults
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      name: '',
      bio: '',
      email: '',
      github: '',
      linkedin: '',
      projects: [{ title: '', description: '', link: '', image: null }],
      theme: 'theme1',
      accentColor: '#0077cc'
    }
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'projects' });
  const watchedData = useWatch({ control }); // live preview data

  // Save to sessionStorage and go to Preview page
  const onSubmit = (data) => {
    sessionStorage.setItem('portfolioForm', JSON.stringify(data));
    navigate('/preview');
  };

  return (
    <div className="split-layout">
      {/* Left side: form */}
      <div className="form-column">
        <h1 className="page-title">Portfolio Generator</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Basic Info */}
          <div className="form-row"><label>Name</label><input {...register('name')} /></div>
          <div className="form-row"><label>Bio</label><textarea {...register('bio')} /></div>
          <div className="form-row"><label>Email</label><input {...register('email')} /></div>
          <div className="form-row"><label>GitHub</label><input {...register('github')} /></div>
          <div className="form-row"><label>LinkedIn</label><input {...register('linkedin')} /></div>

          {/* Dynamic project list */}
          {fields.map((field, idx) => (
            <section key={field.id} className="project-section">
              <input {...register(`projects.${idx}.title`)} placeholder="Project Title" />
              <textarea {...register(`projects.${idx}.description`)} placeholder="Description" />
              <input {...register(`projects.${idx}.link`)} placeholder="Link" />
              <input type="file" accept="image/*" {...register(`projects.${idx}.image`)} />
              <button type="button" onClick={() => remove(idx)}>Remove Project</button>
            </section>
          ))}
          <button
            type="button"
            className="add-project-btn"
            onClick={() => append({ title: '', description: '', link: '', image: null })}
          >
            Add Project
          </button>

          {/* Theme selection */}
          <div className="form-row">
            <label>Theme</label>
            <select {...register('theme')}>
              <option value="theme1">Theme 1</option>
              <option value="theme2">Theme 2</option>
              <option value="theme3">Theme 3</option>
            </select>
          </div>

          {/* Accent color */}
          <div className="form-row">
            <label>Accent Color</label>
            <input type="color" {...register('accentColor')} />
          </div>

          <button className="btn-primary" type="submit">Preview</button>
        </form>
      </div>

      {/* Right side: live preview */}
      <div className="preview-column">
        <Preview liveData={watchedData} isLive />
      </div>
    </div>
  );
}
