# SQL Mastery

Dark-themed SQL study and practice workspace. The 11 study chapters contain 201 numbered topics with expanded explanations, labeled bullet points, step-by-step procedures, practical examples and reminders. Each topic explains the concept beyond a short definition. Clickable chapter contents and search help you navigate the notes.

The site also includes 82 SQL practice questions, a SQLite playground, bookmarks and saved learning progress. Completed chapters can be marked incomplete again.

## Run locally

From the directory containing `index.html`, run:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000. Press Ctrl+C in the terminal to stop the server. Keep `index.html`, `data.js`, `notes.js`, and `theme.css` together. No package installation or database server is needed.

After cloning this repository, use its root directory (`SQLDojo`) to run the command. In the original downloaded project, the site directory is `sql-mastery`.

## Validation

All 11 worked examples were executed against the seed data with Python SQLite. JavaScript syntax and rendering were checked with a simulated DOM for all 201 topics, contents links, ACID formatting, search, chapter completion toggling, the dashboard, practice and playground. HTML escaping was also checked. These checks do not replace visual browser testing or verify CDN loading.

Open index.html with internet access, or publish all files to GitHub Pages. The SQL.js WebAssembly engine is loaded from jsDelivr. No backend is required. Progress is stored in localStorage. Practice checks run on fresh data; playground changes persist until reset or navigation. Result comparison ignores column aliases and most row ordering; it checks the sample dataset, not all possible inputs. MySQL theory is retained, executable answers use SQLite. All 82 reference queries were tested with Python SQLite; browser UI and CDN loading were not tested here.
