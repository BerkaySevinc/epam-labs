# Quickstart: Task Management App

## Purpose
Get the Task Management App running locally with the minimal required setup.

## Project Layout

Expected implementation structure:

```text
src/
├── index.html
├── styles.css
├── app.js
├── icons/
└── widgets/
```

## Run Locally

### Option 1: Open file directly
1. Implement the static app files under `src/`.
2. Open `src/index.html` in a modern browser.

### Option 2: Use a local static server
1. Open a terminal in the repository root.
2. Run one of these commands:
   - `python -m http.server 8080`
   - `npx serve src`
3. Open `http://localhost:8080/src/` in a browser.

## Validation Checklist

- [ ] The app loads successfully in modern browsers.
- [ ] Theme preference applies before CSS renders.
- [ ] Tasks can be created, edited, completed, and reopened.
- [ ] Tasks persist after reload using browser local storage.
- [ ] Projects/lists can be created and selected.
- [ ] Filter, search, and sort controls work as required.
- [ ] The UI adapts cleanly across mobile, tablet, and desktop breakpoints.
- [ ] Glassmorphism surfaces and motion are present and smooth.

## Notes

- This app is intentionally dependency-light. The implementation should avoid frameworks and external runtime libraries.
- Use inline SVG, CSS transitions, and native DOM APIs to keep the experience simple and maintainable.
