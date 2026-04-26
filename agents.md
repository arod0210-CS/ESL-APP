Read AGENTS.md first.

I want to use this open-source repo as inspiration/source:
https://github.com/sanidhyy/duolingo-clone.git

Goal:
Analyze the Duolingo clone and merge ONLY useful, working ideas/components into my current project without breaking my app.

Important rules:
- First verify the source repo license. It appears to be MIT, but confirm from the LICENSE/package files.
- Keep required MIT attribution/copyright notices.
- Do NOT copy the full project blindly.
- Do NOT overwrite my existing working files.
- Create a new branch named feature-duolingo-style-integration.
- Prefer adapting/rebuilding features to fit my app instead of dumping code in.
- If dependencies are needed, explain them before adding.
- Keep my current project structure clean and beginner-friendly.

Step 1: Analyze both projects.
- Identify my current app structure.
- Identify useful features from the Duolingo clone.
- Recommend what fits my app and what does not.

Focus on useful features like:
- Gamified dashboard cards
- XP/progress/streak system
- Lesson/task path layout
- Hearts/lives system if useful
- Quests/challenges
- Clean sidebar or bottom navigation
- Mobile-friendly UI ideas
- Reusable UI components

Step 2: Create an integration plan.
For each feature, explain:
- What it does
- Why it helps my app
- Which files need to change
- Risk level: Low / Medium / High

Step 3: Implement safely.
- Start with only the lowest-risk feature first.
- Keep my existing buttons/functions working.
- Do not remove current features.
- Do not change database/auth setup unless I approve.
- Do not introduce Clerk, Drizzle, or PostgreSQL unless absolutely necessary.

Step 4: Test.
After changes, test:
- All buttons
- Forms
- Navigation
- Mobile layout
- Desktop layout
- Console errors
- Saved data/localStorage if my app uses it

Step 5: Report.
When done, give me:
- Files changed
- What was added
- What was reused/adapted from the open-source repo
- Any attribution added
- How to test everything
- Any risks or next steps