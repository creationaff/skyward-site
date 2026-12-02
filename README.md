# Skyward Heroes: Rooftop Rescue website

Official static game site for Skyward Heroes: Rooftop Rescue by Good Games.

## Public destination

Temporary launch URL: <https://creationaff.github.io/skyward-site/>

Roblox destination: <https://www.roblox.com/games/113942703885029/Skyward-Heroes-Rooftop-Rescue>

## Website copy

The Roblox listing is the source for the title and gameplay description. Check the listing for current access and product availability.

## Local verification

```bash
node scripts/test-site.mjs
python3 -m http.server 4173
```

Then open <http://127.0.0.1:4173/>.

## Deployment

The repository is deployed from the `main` branch root through GitHub Pages. No runtime service or secret is required. Roll back by reverting the release commit and pushing `main`.
