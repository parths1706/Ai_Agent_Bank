# Deployment Guide

Use the following commands to build, run, and manage the containerized Next.js application.

## Build the image
```bash
docker build -t ai-agent-bank .
```

## Run with compose
```bash
docker compose up -d
```

## Check logs
```bash
docker compose logs -f
```

## Stop
```bash
docker compose down
```

## Exposing Locally via ngrok

To share your local application with others (like your manager), you can expose it using the installed `ngrok`:

1. Ensure the Docker container is running on port 3000.
2. Start the tunnel:
   ```bash
   ngrok http 3000
   ```
3. Copy the generated forwarding URL (e.g. `https://xxxx.ngrok-free.dev`) and share it with your manager.

