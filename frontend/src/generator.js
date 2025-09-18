import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import appCss from './App.css?raw'; // bring in all styles including themes

// Helper: Convert a File into a Base64 data URL string
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

export async function generatePortfolioZip(data) {
  const zip = new JSZip();
  const imgFolder = zip.folder('images');

  let projectsHtml = '';
  for (const p of data.projects) {
    const file =
      p.image instanceof File ? p.image :
      (p.image && p.image[0] instanceof File) ? p.image[0] : null;

    let imgTag = '';
    if (file) {
      const base64 = (await fileToDataUrl(file)).split(',')[1];
      const safeName = (file.name || 'image').replace(/\s+/g, '_');
      imgFolder.file(safeName, base64, { base64: true });
      imgTag = `<img src="images/${safeName}" alt="${escapeHtml(p.title || '')}" />`;
    } else if (typeof p.image === 'string' && p.image.trim()) {
      imgTag = `<img src="${escapeAttr(p.image)}" alt="${escapeHtml(p.title || '')}" />`;
    }

    // Theme-specific layout
    if (data.theme === 'theme3') {
      projectsHtml += `
        <div class="card">
          ${imgTag}
          <div class="card-header">
            <h2>${escapeHtml(p.title || '')}</h2>
          </div>
          <p>${escapeHtml(p.description || '')}</p>
          ${p.link ? `<a href="${escapeAttr(p.link)}" target="_blank" rel="noopener">Visit</a>` : ''}
        </div>
      `;
    } else if (data.theme === 'theme2') {
      projectsHtml += `
        <div class="project">
          <h2>${escapeHtml(p.title || '')}</h2>
          ${imgTag}
          <p>${escapeHtml(p.description || '')}</p>
          ${p.link ? `<a href="${escapeAttr(p.link)}" target="_blank" rel="noopener">Visit</a>` : ''}
        </div>
      `;
    } else {
      // Theme 1
      projectsHtml += `
        <div class="project">
          ${imgTag}
          <div class="project-info">
            <h2>${escapeHtml(p.title || '')}</h2>
            <p>${escapeHtml(p.description || '')}</p>
            ${p.link ? `<a href="${escapeAttr(p.link)}" target="_blank" rel="noopener">Visit</a>` : ''}
          </div>
        </div>
      `;
    }
  }

  // Wrap projects in grid-container only for Theme 3
  const projectWrapperStart = data.theme === 'theme3' ? `<div class="grid-container">` : '';
  const projectWrapperEnd = data.theme === 'theme3' ? `</div>` : '';

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(data.name || 'My Portfolio')}</title>
  <style>
    ${appCss}
    :root { --accent: ${escapeHtml(data.accentColor || '#0077cc')} }
  </style>
</head>
<body class="container ${escapeHtml(data.theme || 'theme1')}">
  <header>
    <h1>${escapeHtml(data.name || '')}</h1>
    <p>${escapeHtml(data.bio || '')}</p>
    <p>Email: ${escapeHtml(data.email || '')}</p>
    <p>GitHub: ${escapeHtml(data.github || '')}</p>
    <p>LinkedIn: ${escapeHtml(data.linkedin || '')}</p>
  </header>
  <main>
    ${projectWrapperStart}
      ${projectsHtml}
    ${projectWrapperEnd}
  </main>
</body>
</html>`;

  zip.file('index.html', html);

  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, 'portfolio.zip');
}

// Escaping helpers
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeAttr(str) {
  return escapeHtml(str).replaceAll('`', '&#96;');
}
