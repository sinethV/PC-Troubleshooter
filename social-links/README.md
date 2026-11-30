# IT Portfolio / Social Links

A professional, single-page IT portfolio website. No backend, no database, no login —
just a static site with a hero, about section, skills, a featured project and contact links.

## Live website
https://my-social-links.zircon-hamburger.workers.dev

## Files
- `index.html` — the page layout and styling (you normally do not edit this)
- `links.js` — **edit this** to change your name, bio, skills, project and links
- `dist/` — the files deployed to Cloudflare (keep in sync after editing)
- `wrangler.toml` — Cloudflare deploy config

## Personalize it
Open `links.js` and replace the placeholders:

- `name`, `initials`, `role`, `tagline`, `about` — your profile text
- `highlights` — short facts in the hero
- `skills` — six skill cards (icon names: `server`, `network`, `shield`, `cloud`, `code`, `wrench`)
- `projects` — projects with `live` and `source` URLs
- `links` — your social links (icons: `globe`, `linkedin`, `github`, `telegram`, `facebook`, `instagram`, `mail`)

After editing, copy the two files into `dist/` and deploy:

```
Copy-Item index.html dist\index.html
Copy-Item links.js dist\links.js
npx wrangler deploy
```

Or just send me your details and I'll update and deploy it for you.
