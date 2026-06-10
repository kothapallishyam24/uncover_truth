# User Manual

## Overview

Uncover Truth is a browser-based logic puzzle game. Each suspect is either a truth-teller or a liar. Assign every suspect, check the solution, and use the statements to find the only consistent answer.

## Installation

```bash
npm install
```

## Running Locally

```bash
npm run build
npm run dev
```

Open `http://localhost:3000`.

## Docker Usage

```bash
docker compose up --build
```

Open `http://localhost:3000`.

## Game Controls

- Choose a difficulty on the home screen.
- Select Truth or Liar for each suspect.
- Use the consistency indicators to reason through contradictions.
- Use hints when stuck.
- Check the solution after assigning all suspects.

## Troubleshooting

If dependencies are missing:

```bash
npm install
```

If port 3000 is unavailable:

```bash
PORT=8080 npm run dev
```

If the production server cannot find the frontend:

```bash
npm run build
```

## Release Tags

Tags are created manually. For the initial release:

```bash
git tag -a v1.0.0 -m "Initial release"
git push origin v1.0.0
```
