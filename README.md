# Ransom Notes — Online Word Magnet Party Game

A browser-based clone of the tabletop party game **Ransom Notes** built for personal use with friends. Runs completely as a static site on **GitHub Pages** using **WebRTC (PeerJS)** for peer-to-peer multiplayer — no backend server required.

## Features

- **Authentic Tabletop Feel**: Aged parchment prompt cards, matte-black metal magnet trays with free-form 2D drag-and-drop (mouse & touch), typewriter word magnets, and suffix tiles (`-s`, `-ed`, `-ing`, `-er`, `-ly`, etc.).
- **Rotating Judge & Group Voting Modes**: Choose classic **Rotating Judge** (default — one Judge flips anonymous trays dramatically and picks the winner) or **Group Voting** (everyone plays and votes each round) right from the lobby.
- **Standard & 18+ NSFW Decks**: Choose Standard (110+ prompts), NSFW (90+ spicy prompts + adult word pool), or Mixed Chaos.
- **90-Second Synced Timer**: Configurable 60s / 90s / 120s / Unlimited timer with audio countdown cues and early lock-in.
- **Smart Word Refill**: Only the words you actually use on your tray are replaced after each round, plus an optional once-per-game full word dump.
- **Room Codes & 1-Click Invite Links**: Share a 4-letter code or `?room=XXXX` URL to connect directly via WebRTC.
- **Solo Sandbox Mode**: Flip prompts and arrange magnets offline anytime.

## Local Development

```bash
npm install
npm run dev
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. In your repository on GitHub, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` automatically builds and publishes to `https://<your-username>.github.io/<repo-name>/`.
