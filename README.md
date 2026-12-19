# Protocol Extinction — Evrima Command Center

This is a responsive dashboard-style redesign based on the reference screenshot you supplied. It replaces the previous public-facing landing page with a left-navigation admin dashboard.

## Preview
Open `index.html` in a modern browser. Google Fonts and the forest background image require an internet connection.

## Files
- `index.html` — dashboard layout and panels
- `styles.css` — dark green HUD-inspired responsive styling
- `script.js` — mobile navigation, demo search tabs, and preview notifications

## Important: preview vs. live functionality
The interface is currently a front-end preview. Player counts, server status, uptime, wipe countdowns, activity logs, population charts, tracking, and admin actions are intentionally shown as unconnected rather than fabricated live data.

To make these features real, the next stage is to connect your server host / IslePilot (if supported) through a secure backend. API keys must stay on the server and must never be placed in browser JavaScript. Discord sign-in and admin permissions should also be validated server-side.

The server name and community branding are set to Protocol Extinction. The reference screenshot's ARK-specific labels have been adapted for The Isle: Evrima.
