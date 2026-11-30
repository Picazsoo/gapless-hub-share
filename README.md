# Gapless hub share shell

A tiny installable PWA whose only job is to be an Android share target for YouTube Music.
Android installs share targets only from HTTPS, while the hub runs on plain HTTP on the LAN,
so this page (served over HTTPS, e.g. GitHub Pages) receives the share and navigates to
`http://<hub>/?share=<link>`. Top-level navigation from HTTPS to HTTP is allowed; the page never
fetches the hub, so there is no mixed content.

Setup: open the page on the phone, enter the hub address once (any http address, e.g. `http://192.168.1.50:8770` or `http://hub.lan`; a bare `host:port` means http, stored only
in the phone's browser; or open the page as `.../?hub=192.168.1.50:8770` to set it in one go), install it ("Install app"), then share from YouTube Music to "Gapless hub".

Files: `index.html` (start page + hub address), `share.html` (share target), `app.js`, `sw.js`
(required for installability), `manifest.webmanifest`, icons.

## Publish on GitHub Pages

1. Create an empty public repo, e.g. `gapless-hub-share`.
2. Push these files to `main` (root of the repo, `.nojekyll` included).
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. On the phone open `https://<you>.github.io/gapless-hub-share/?hub=192.168.1.50:8770`, then browser menu → "Install app".
