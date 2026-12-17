# Batch Timings

A small Next.js timetable with an individual live countdown for each daily batch.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To create a production build, run `npm run build`.

## Change batch times

Edit the entries in `lib/batches.ts`. Set `startHour` and `endHour` using local 24-hour time, such as `9` for 9:00 AM or `15` for 3:00 PM.

## Deploy to Vercel

Push the project to a Git provider, import that repository in Vercel, and deploy using the detected Next.js settings. Vercel runs the production build automatically; no environment variables are needed.
