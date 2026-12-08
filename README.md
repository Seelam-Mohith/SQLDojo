# SQLDojo

A dark-themed SQL study and practice website with personal chapter notes. The frontend runs on GitHub Pages. SQL exercises run in your browser with SQLite, and signed-in personal notes sync through Supabase.

[Open SQLDojo](https://seelam-mohith.github.io/SQLDojo/)

## What you can do

- Study 11 chapters with 201 numbered topics, explanations, examples, and interview reminders.
- Search the study handbook and jump to topics using chapter contents.
- Work through 82 SQL practice questions with hints, solutions, and answer checks.
- Explore sample tables and write queries in the SQLite playground.
- Bookmark questions and track completed chapters and solved questions.
- Write separate notes for each chapter in a ruled notepad below the chapter list.
- Sign in to keep your personal notes available across devices.

The notepad extends alongside the lesson on desktop. On phones, it appears above the lesson in a shorter, resizable editor.

## Run locally

Install Python, open a terminal in the folder containing `index.html`, and run:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://localhost:8000/](http://localhost:8000/). Press Ctrl+C in the terminal to stop the server. After cloning, this folder is the repository root (`SQLDojo`); in the original download, it is `sql-mastery`.

No package installation or local database server is needed. Keep these website files together:

| File | Purpose |
| --- | --- |
| `index.html` | Navigation, study pages, practice, and playground |
| `data.js` | Chapter content, questions, and sample SQL data |
| `notes.js` | Study lesson rendering and search |
| `personal-notes.js` | Personal drafts, sign-in, and Supabase sync |
| `theme.css` | Dark theme, responsive layout, and ruled notepad |
| `favicon.svg` | Site icon and header mark |
| `sql-engine.js` | Shared SQL.js loader and database creation |
| `sql-sprint/index.html` | Standalone SQL Sprint page at `/sql-sprint/` |
| `sprint-data.js` | 20 lessons, 80 problems and three database fixtures |
| `sprint-core.js` | Read-only execution and result-based answer checking |
| `sprint.js`, `sprint.css` | Sprint interface, editors and local progress |

Internet access is needed to load SQL.js and the Supabase JavaScript library from jsDelivr. Cloud sign-in and syncing also need a connection.

## SQL Sprint

Open **SQL Sprint** in the navigation, or visit `http://localhost:8000/sql-sprint/` while the local server is running. The folder route also works under the existing GitHub Pages repository path. A request to `/sql-sprint` redirects to its trailing-slash folder route on standard static hosts.

Sprint adds 20 ordered lessons and exactly four problems per lesson, separate from the original 82 practice questions. Each lesson includes definitions, syntax, a worked output, table schemas and data, mistakes and interview Q&A. Editors highlight SQL; hints and solutions start collapsed. All executable SQL uses SQLite, with MySQL differences explained alongside the relevant lessons. It follows the site's existing dark theme.

**Run Query** executes on fresh sample data. **Check Answer** also tests two additional fixtures. Checks compare column names and positions (case-insensitive names), values, duplicate counts and row order when requested. Use the output aliases specified in each problem. Other row order is accepted. Empty results retain their column names. Checks test outputs rather than SQL text; passing three finite fixtures is not a proof for every possible dataset. Queries must be a single read-only SELECT or WITH statement and return at most 5,000 rows; the interface displays the first 100 rows.

Correct answers automatically mark completion; the checkbox also allows manual completion or unmarking. Completed topics are derived from their four problems. Drafts, completion and the last topic save under the separate `sqlmastery-sprint-v1` localStorage key. They survive refreshes in the same browser and origin, and do not sync through the personal-notes account. Reset progress asks for confirmation and affects Sprint only.

To reproduce Sprint verification, provide the JS and WASM files from the same SQL.js 1.13.0 runtime already used by the site:

```sh
node tests/sprint.test.cjs /path/to/sql-wasm.js /path/to/sql-wasm.wasm
node tests/sprint-browser.test.cjs /path/to/sql-wasm.js /path/to/sql-wasm.wasm
```

The SQL tests execute all 80 reference answers and all lesson syntax on three fixtures, exercise answer-validation edge cases, and execute the existing practice answers and worked examples. The browser tests require locally installed Chrome (or set `BROWSER_PATH` to Chrome/Edge), use a temporary profile and local server, and serve the supplied runtime bytes instead of relying on live CDN access. They check navigation, rendering, execution, completion, drafts, reload, reset and overflow at desktop, tablet and phone widths. They do not verify the published deployment or live CDN availability.

## How personal notes work

### Without signing in

Notes save automatically in this browser, separately for each chapter. They survive refreshes and browser restarts. Clearing site data removes these notes. Localhost and GitHub Pages have separate browser storage, so a guest note written locally will not appear on the hosted site automatically.

### With an account

1. Open **Study** and find **My notes** below the chapter list.
2. Enter your email and password, then choose **Create account**.
3. Open the confirmation email and confirm your address.
4. Return to the website and choose **Sign in**.
5. Write a note and wait for **Synced to your account**.
6. Sign in from another browser or device and open the same chapter to load it.

Account notes and guest notes are kept separately. To move an existing guest note into your account, choose **Copy browser note into account**, then **Keep my draft** to save it. Choose **Use cloud copy** to keep the account version instead. Importing does not delete the guest note.

Account drafts save locally immediately and sync after a short typing pause. **Saved locally** means the text is still waiting for cloud sync; **Synced to your account** means the server confirmed the save. Use **Sync now** to refresh the chapter from the cloud and retry pending changes.

If another device changed the cloud copy, the notepad asks you to choose **Keep my draft** or **Use cloud copy** before replacing either version. It also checks for changes when saving, so an older draft cannot silently overwrite a newer cloud version. Notes refresh when you open a chapter or choose Sync now; this is not a live collaborative editor.

If you lose your connection, keep writing in the local draft and retry sync after reconnecting. Copy your notes somewhere safe if browser storage fails. The site blocks sign-out while this session has unsynced notes. Account drafts remain in local storage after sign-out, so use a trusted browser.

Progress and bookmarks remain local to the browser; only personal chapter notes sync to Supabase.

## Set up Supabase

The website already has its Supabase project URL and publishable key configured in `personal-notes.js`. To use another project, replace those two values there.

1. Create a Supabase project.
2. Open **SQL Editor** and run [`supabase-setup.sql`](supabase-setup.sql). It can be run again safely for the expected schema.
3. Under **Authentication**, enable Email sign-in and keep email confirmation enabled.
4. In **Authentication > URL Configuration**, set **Site URL** to your published website address. For this repository, the expected address is `https://seelam-mohith.github.io/SQLDojo/`.
5. Add the same published address and `http://localhost:8000/` to **Redirect URLs**. Include the repository path and trailing slash.
6. Create an account from the website, confirm the email, and sign in.

The `page_notes` table stores:

| Column | Purpose |
| --- | --- |
| `user_id` | Account that owns the note |
| `page_id` | Chapter identifier |
| `content` | Plain text note |
| `updated_at` | Version timestamp used to check for conflicting changes |

The combined primary key allows one note per user per chapter. Row Level Security lets signed-in users read and change only their own rows. Anonymous visitors have no access to the table.

The publishable key is designed for browser use. Never put a Supabase secret key, `service_role` key, database password, or user password in website files. Keep Row Level Security enabled. See [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys) and [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).

Supabase's built-in email sender restricts recipients and sending rates. Configure [custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp) before opening email signup to other users. This website currently provides signup, email/password sign-in, and sign-out; it does not yet include a password reset screen.

## Troubleshooting notes

| Message or problem | What to check |
| --- | --- |
| Email not confirmed | Confirm the signup email before signing in. Check spam. If it never arrived, check the user's confirmation status and email delivery settings in Supabase. |
| Confirmation opens a different site | Check Site URL and Redirect URLs. You can confirm the email on the hosted site and then sign in locally. |
| Notes table is missing | Run `supabase-setup.sql` in the correct Supabase project. |
| Notes access was denied | Check table grants and the Row Level Security policy in the setup SQL. |
| Cloud sync failed | Check your connection and Supabase project status, then choose Sync now. Free projects may need to be resumed after inactivity. |
| Cloud connection unavailable | Check access to the Supabase library on jsDelivr and refresh. Guest notes still work. |
| Browser save failed | Keep the page open until cloud sync succeeds, or copy the text before closing. |
| Guest note is missing after signing in | Use Copy browser note into account in the same browser and on the same website address where you wrote it. |
| Supabase says No repository connected | A repository connection is not required. The website uses the project URL and publishable key. |

To check a cloud save, wait for **Synced to your account**, then open **Supabase > Table Editor > page_notes** and confirm the row is present. Sign in from another browser and check the same chapter.

## Publish with GitHub Pages

GitHub Pages continues to host the frontend. Supabase handles authentication and notes; no separate application server or hosting migration is needed.

Commit and push the website files to the branch and folder used by GitHub Pages. Keep all script and style files together. For a repository-root deployment, choose the `main` branch and `/ (root)` in **GitHub > Settings > Pages**, or keep your existing Pages workflow if already configured. Wait for the Pages deployment to complete and refresh the website. The SQL setup file and tests do not run on GitHub Pages.

If you change the published domain or repository path, update the Supabase Site URL and allowed redirects as well.

## Checks and limitations

With Node.js installed, run:

```sh
node --check personal-notes.js
node tests/personal-notes.test.cjs
```

The notes tests use a simulated Supabase client. They check guest persistence, chapter and account isolation, escaped text, insert/update saves, offline drafts after reload, conflict choices, guest imports, empty notes, racing writes, stale reads, and sign-out protection. These tests do not verify live email delivery or the deployed database policies. Confirm those with a real account and a second browser.

Earlier checks executed all 11 worked SQL examples and all 82 reference queries against the sample data with Python SQLite. Study rendering and navigation were checked with a simulated DOM. These checks do not replace visual browser testing or verify CDN availability.

The handbook includes MySQL theory; executable practice answers use SQLite. Practice checks run on fresh sample data and compare output, ignoring column aliases and most row ordering. They do not prove correctness for every possible input. Playground changes last until reset or navigation.
