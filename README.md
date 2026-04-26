# Ruta English

Ruta English is a research-backed ESL learning app prototype for Spanish-speaking students learning English in middle school and high school.

The first version in this workspace focuses on:

- grade-based progression for grades 6-12
- research-aligned placement using WIDA-style proficiency bands
- separate middle school (`6-8`) and high school (`9-12`) pathways
- minimal hints in lessons only
- no hints in quizzes or tests
- sample curriculum, level data, and a simple teacher/admin view

## Included

- [Research notes](./docs/research.md)
- [Architecture notes](./docs/architecture.md)
- `src/server.js` zero-dependency HTTP server
- `src/data/` research, curriculum, and policy data
- `src/services/` placement and progression logic
- `public/` frontend app

## Run locally

This workspace does not currently expose `node` on `PATH`, so use the bundled runtime:

```powershell
& "C:\Users\Alber\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" "C:\Users\Alber\OneDrive\Desktop\ESL app\src\server.js"
```

Then open [http://localhost:3000](http://localhost:3000).

## Live website

This project is now set up for GitHub Pages deployment from the repository:

- Expected live URL: [https://arod0210-cs.github.io/ESL-APP/](https://arod0210-cs.github.io/ESL-APP/)

If the Pages site does not appear right away after pushing:

1. Open the repo on GitHub.
2. Go to `Settings` -> `Pages`.
3. Make sure the build source is `GitHub Actions`.
4. Wait for the `Deploy GitHub Pages` workflow to finish.

To refresh the static Pages files locally, run:

```powershell
npm run build:pages
```

## Phone preview

If the server is running and your phone is on the same Wi-Fi network, open:

- [http://192.168.1.213:3000](http://192.168.1.213:3000)

Quick notes:

- Keep this computer awake while you demo the app.
- Start the app first with `npm run dev` or `F5` in VS Code.
- If your local IP changes later, update this link to match the new Wi-Fi IPv4 address from `ipconfig`.

## Open in VS Code

The folder is now organized so you can open it directly in VS Code and run the app without manually pasting the Node path every time.

### Recommended workflow

1. Open the folder in VS Code.
2. Press `F5`.
3. Choose `Launch Ruta English`.
4. VS Code will start the server and open `http://localhost:3000`.

### Included VS Code helpers

- `.vscode/launch.json` debug/run profile
- `.vscode/tasks.json` run and syntax-check tasks
- `scripts/start-ruta-english.ps1` local start script
- `scripts/check-ruta-english.ps1` local syntax-check script

## Product assumptions

- The app uses research-aligned placement logic, but it does not replace official district EL identification or WIDA scoring rules.
- Spanish is treated as the home language context for onboarding and family support, not as an answer-reveal system.
- Lessons may include micro-hints such as grammar or structure cues.
- Quizzes and tests never expose hints, translations of the answer, or guided elimination.
