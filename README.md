# Research Paper Content Generator

This project is a lightweight academic content generator built with plain HTML, CSS, JavaScript, and a small Node server. It accepts a topic and generates structured research paper content in a formal academic tone.

## Features

- Topic-based research paper content generation
- Includes Title, Abstract, Introduction, Literature Review, Methodology, Results & Discussion, and Conclusion
- Clean browser-based interface
- Copy output to clipboard
- No build step or dependency installation required

## Files

- `index.html` - application structure
- `styles.css` - visual design and responsive layout
- `script.js` - content generation logic
- `server.js` - local Node server for localhost access
- `package.json` - project scripts
- `prompt-template.txt` - reusable AI research assistant prompt

## How to Run

## How to Run on Localhost

In the project folder, run:

`npm start`

Then open:

`http://localhost:3000`

## Example Topic

`Artificial intelligence for early disease detection in public healthcare systems`

## Notes

The current version uses local generation templates to produce original academic-style content from the topic provided by the user. It is designed as a simple localhost project foundation that can later be connected to an LLM API if needed.
