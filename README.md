# Skyward: Rift Rescue website

Official static game site for Skyward: Rift Rescue by Good Games.

## Public destination

Temporary launch URL: <https://creationaff.github.io/skyward-site/>

Roblox destination: <https://www.roblox.com/games/113942703885029/Skyward-Rift-Rescue>

## Launch contract

- **Done now:** identity, responsive homepage, real gameplay video, mission loop, truthful suit catalogue, cross-device controls, phone instructions, FAQ, privacy, terms, status, SEO/share metadata, sitemap, robots, manifest, health marker and accessibility basics.
- **Blocked:** custom-domain purchase and DNS until exact domain, one-year maximum spend, contact source and DNS target are approved.
- **Blocked:** Roblox public-play and suit-sale claims until provider verification passes.
- **Deferred:** analytics and a branded support mailbox until the custom domain is owned and its privacy implications are accepted.

## Local verification

```bash
node scripts/test-site.mjs
python3 -m http.server 4173
```

Then open <http://127.0.0.1:4173/>.

## Deployment

The repository is deployed from the `main` branch root through GitHub Pages. No runtime service or secret is required. Roll back by reverting the release commit and pushing `main`.
