# EduBridge

A voice-first learning companion prototype for students. The demo lesson is Photosynthesis.

## Run without Docker

Open `index.html` in a modern browser, or serve the folder with a local static server.

## Run with Docker Compose

Install Docker, then run:

```bash
docker compose up --build
```

Open http://localhost:3000.

Stop the app with Ctrl+C, or run `docker compose down`.

## Demo functionality

- Browser speech recognition (when supported and permitted)
- Editable transcript and typed fallback
- Local keyword-based concept feedback
- One follow-up question
- Practice report
- Browser speech synthesis (where available)

## Limitations and privacy

This is a prototype. Evaluation uses transparent local keyword matching and is not a generative AI model. Browser speech recognition availability and language quality vary by browser, operating system, network, and language. In this prototype, typed answers are always available. The app does not send the written answer to a project server.

## Theme

Inclusive education — Tamil Nadu.

## Dependencies

Static HTML, CSS and JavaScript; Nginx in the Docker image. No API keys required.
