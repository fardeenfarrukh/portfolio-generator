# 🎓 Portfolio Website Generator

A responsive web-based tool that allows students to generate personalized portfolio websites by filling out a simple form. Built with React and Vite, it supports theme selection, live preview, image uploads, and generates a deployable static site as a ZIP file.

---

## 🚀 Features

- 📝 Form for entering project details (title, description, link, image)
- 🎨 Three responsive themes with accent color customization
- 📦 Generates a static site folder wired to the selected theme
- 🔍 Live preview of the portfolio as you type
- 🌙 Dark mode toggle for enhanced accessibility
- ✅ Automated tests for template integrity and edge cases

---

## 🧱 Tech Stack

| Layer         | Technology        |
|---------------|-------------------|
| Frontend      | React + Vite      |
| Styling       | CSS Modules       |
| Routing       | React Router      |
| Form Handling | React Hook Form   |
| Packaging     | JSZip             |
| Testing       | Jest              |

---

## 📂 Folder Structure

```
src/
├── pages/
│   ├── Home.jsx         # Form and live preview
│   ├── Preview.jsx      # Full preview and ZIP download
├── themes/
│   ├── theme1.html
│   ├── theme2.html
│   ├── theme3.html
├── generator.js         # Injects data and builds ZIP
├── App.jsx              # Routing and dark mode toggle
├── App.css              # Light mode styles
├── dark_mode.css        # Dark mode overrides
tests/
├── generator.test.js    # Template integrity tests
```

---

## 🧪 Testing

Run automated tests with:

```bash
npm test
```

Tests include:
- Valid HTML structure
- Theme injection
- Handling of missing fields
- ZIP generation validation

---

## 📦 How to Use

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Fill out the form, choose a theme, and preview your site.

4. Click **Download Site** to get a ZIP folder containing your static portfolio.

---

## 🌙 Dark Mode

Toggle dark mode using the button in the top-right corner. Preferences are saved across sessions.

---

## 📹 Demo Video

A short walkthrough video is included in the final submission, showcasing:
- Form input and live preview
- Theme selection and accent color
- ZIP generation and site structure
- Dark mode toggle
Watch the full walkthrough here: [YouTube Demo](https://www.youtube.com/watch?v=YOUR_VIDEO_ID)


---

## 📄 License

This project is for academic use under McMaster University's Computational Science & Engineering capstone guidelines.

---

Built with ❤️ by Fardeen
