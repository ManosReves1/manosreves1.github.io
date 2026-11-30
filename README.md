# Hermano Audio website

Live at https://manosreves1.github.io (GitHub Pages, from the `main` branch root).

- `index.html`: page layout
- `assets/plugins.js`: the plugin list. Add a plugin by copying a block. Set `status: "available"` and fill in `downloads` to switch on the download buttons. `HERMANO_SIGNUP.formAction` is the email sign-up (MailerLite); while it's empty, the form is hidden.
- `assets/app.js`: renders the plugins (screenshot switches, download buttons, sign-up)
- `assets/style.css`: look (navy / teal, Inter + JetBrains Mono)
- `assets/monitorr-*.png`: real interface shots, rendered by MonitorR's `Tests/MonitorShot` showcase mode

Pushing to `main` updates the site within about a minute.

When you change `style.css`, `plugins.js` or `app.js`, bump the `?v=` number on their links in `index.html`. Otherwise visitors can see the old files for up to 10 minutes (GitHub Pages caching).

Visitor stats: GoatCounter at https://hermanoaudio.goatcounter.com (no cookies, so no consent banner). Clicks are counted as events: add `data-track="name"` to any link or button, or call `track("name")` in app.js.
