# Barwise

Bar exam study for people skipping law school: a short daily session, spaced repetition,
practice questions, timed sets and an AI tutor.

## What is here

- `public/` is the site Vercel serves. It is built ahead of time and committed.
- `api/tutor.js` is the AI tutor endpoint. It calls Vercel AI Gateway using the deployment's
  own identity, so there is no key to store. The tutor's instructions live in that file.
- `src/` is the app. `tools/` holds the question bank sources and the build scripts.

## Working on it

```
npm install
npm run content   # rebuild the question bank (dist/content.json)
npm run site      # rebuild the app into public/
npm run dev       # try it at http://localhost:4173 with a stand-in for the AI
```

Commit the rebuilt `public/` folder. Vercel deploys whatever is in it.

## Settings on Vercel

- `TUTOR_MODEL` (optional): the AI Gateway model the tutor uses. Defaults to the value in `api/tutor.js`.
- `TUTOR_FALLBACK_MODEL` (optional): used when the plan does not include the first model.
- Spend is capped by the AI Gateway budget on the project.

## Good to know

- There are no accounts yet. Progress is saved in each visitor's browser.
- The rules and questions were written by an AI and have not been checked line by line against
  primary sources. Not legal advice.
