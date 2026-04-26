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
