import { generatePortfolioZip } from '../src/generator';

describe('generatePortfolioZip – Template Integrity Tests', () => {
  const mockData = {
    name: 'Fardeen',
    bio: 'Aspiring developer',
    email: 'fardeen@example.com',
    github: 'https://github.com/fardeen',
    linkedin: 'https://linkedin.com/in/fardeen',
    projects: [
      {
        title: 'Test Project',
        description: 'A sample project',
        link: 'https://example.com',
        image: null
      }
    ],
    theme: 'theme2',
    accentColor: '#0077cc'
  };

  it('should return a Blob when given valid form data', async () => {
    const zipBlob = await generatePortfolioZip(mockData);
    expect(zipBlob).toBeInstanceOf(Blob);
  });

  it('should include the selected theme class in the generated HTML', async () => {
    const zipBlob = await generatePortfolioZip(mockData);
    const htmlText = await zipBlob.text();
    expect(htmlText).toContain('class="theme2"');
  });

  it('should include name, bio, and email in the generated HTML', async () => {
    const zipBlob = await generatePortfolioZip(mockData);
    const htmlText = await zipBlob.text();
    expect(htmlText).toContain(mockData.name);
    expect(htmlText).toContain(mockData.bio);
    expect(htmlText).toContain(mockData.email);
  });

  it('should not throw if project link or image is missing', async () => {
    const data = {
      ...mockData,
      projects: [{ title: 'No Link', description: 'Missing link and image' }]
    };
    await expect(generatePortfolioZip(data)).resolves.toBeInstanceOf(Blob);
  });

  it('should produce valid HTML structure with <html>, <head>, and <body>', async () => {
    const zipBlob = await generatePortfolioZip(mockData);
    const htmlText = await zipBlob.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlText, 'text/html');
    expect(doc.querySelector('html')).not.toBeNull();
    expect(doc.querySelector('head')).not.toBeNull();
    expect(doc.querySelector('body')).not.toBeNull();
  });

  it('should render multiple projects in the HTML', async () => {
    const data = {
      ...mockData,
      projects: [
        { title: 'Project One', description: 'Desc One', link: '', image: null },
        { title: 'Project Two', description: 'Desc Two', link: '', image: null }
      ]
    };
    const zipBlob = await generatePortfolioZip(data);
    const htmlText = await zipBlob.text();
    expect(htmlText).toContain('Project One');
    expect(htmlText).toContain('Project Two');
  });

  it('should include the selected accent color in the CSS', async () => {
    const zipBlob = await generatePortfolioZip(mockData);
    const htmlText = await zipBlob.text();
    expect(htmlText).toContain('--accent: #0077cc');
  });

  it('should include theme-specific layout elements', async () => {
    const data = { ...mockData, theme: 'theme3' };
    const zipBlob = await generatePortfolioZip(data);
    const htmlText = await zipBlob.text();
    expect(htmlText).toContain('class="card"');
  });

  it('should not fail if GitHub or LinkedIn are missing', async () => {
    const data = { ...mockData, github: '', linkedin: '' };
    await expect(generatePortfolioZip(data)).resolves.toBeInstanceOf(Blob);
  });
});
