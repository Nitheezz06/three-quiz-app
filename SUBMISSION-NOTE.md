# Submission Note – Milestone 4: Three-Question Quiz

**Project name:** Quiz Challenge (three-question quiz)
**Technologies:** HTML5, CSS3, vanilla JavaScript (no libraries, no build step)
**App/source link:** <paste your GitHub or Vercel link here>

## Features implemented
- Reads the original `questions` array (unchanged) and shows one question at a time with three answer buttons built using `document.createElement()` and `textContent`.
- First click locks all buttons (`answered` flag + `disabled`); score counts each question once.
- "Correct!" (green) / "Incorrect!" (red) feedback, with the right answer highlighted after a wrong pick.
- Next button is disabled until an answer is chosen; it never reads past the third question.
- Result screen: "Your Score: X / 3" plus a short message. Optional Restart button and progress bar.
- Responsive layout, no horizontal scroll at 375 / 768 / 1280 px.

## Test results (run in headless Chromium via Playwright)
- Correct-answer run (h1, CSS, 7): **3 / 3**
- Mixed-answer run (h1, SQL, 7): **2 / 3**
- Second click on the same question: ignored, score unchanged, buttons disabled.
- Next without answering: button disabled; forced click did nothing; stayed on Question 1.
- After question 3: result shown, no 4th question, no console/page errors.
- Restart: back to Question 1 of 3, score and feedback cleared; a re-run gave 3 / 3.

## One decision
<Write in your own words. Example: I disabled the Next button until an answer is picked, so skipping is impossible instead of just showing a warning.>

## One thing I learned
<Write in your own words.>

## Run locally
Unzip the folder and double-click `index.html`.

## GitHub and Vercel
1. Create a new repository on github.com (e.g. `three-question-quiz`).
2. In the project folder: `git init`, `git add .`, `git commit -m "Complete quiz"`, `git branch -M main`, `git remote add origin <repo-url>`, `git push -u origin main`.
   (Or use "Add file → Upload files" on GitHub and drag the files in.)
3. On vercel.com choose Add New → Project, import the repo, leave Framework Preset as "Other", no build command, and Deploy.
4. Open the Vercel link in a private window to confirm it works, then paste it above.
