# Portfolio Generator - Requirements Documents

## Tech Stack
- Framework: React (with Vite)
- Styling: CSS (App.css)
- Form Handling: react-hook-form
- Routing: react-router-dom
- ZIP Generation: JS-based logic in 'generator.js'

## Web Form Schema
- Name (text)
- Bio (textarea)
- Email (text)
- GitHub (URL)
- LinkedIn (URL)
- Projects (array of):
    - Title
    - Description
    - Link
    - Image (file upload)
- Theme (select: theme1, theme2, theme3)
- Accent Color (color picker)

## Theme Specs
- Theme 1: Classic layout with sidebar
- Theme 2: Dark mode grid layout
- Theme 3: Card-based responsive layout

## Output
- Static site folder with:
- 'index.html'
- 'assets/' (images, CSS)
- Theme-specific layout