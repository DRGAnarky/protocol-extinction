# Protocol Extinction — IslePilot Player Hub

This update keeps the existing dark green Protocol Extinction dashboard style and reorganizes the site around features documented in the IslePilot API information supplied by the owner.

## Files
- `index.html` — updated player hub and feature sections
- `styles.css` — existing dashboard styling plus responsive player-hub styles
- `script.js` — navigation, mobile menu, active section tracking and refresh notice

## Included feature areas
Player account/profile, garage, dinosaur shop, skin shop and skin garage, wallet, clans and territories, Battle Pass, quests, events, giveaways, cases, marketplace, trades, teleports, killfeed, population, animal information, leaderboards, rules and player tickets.

## Important
This is a front-end layout update. It does not yet fetch live IslePilot data or perform account actions. The API connection must be implemented through a secure server-side endpoint; never put an IslePilot API key in `script.js`, HTML, or a public GitHub repository. Some individual features may require the relevant IslePilot plan feature and API scopes. Player sign-in and authorization also need to be configured securely before account-specific information or write actions are enabled.
