# FrameLease

Photography and property video tours for high-end houses and apartments in Manchester. A sister company to [FreshLease](https://fresh-lease.co.uk).

A static site for GitHub Pages: plain HTML, CSS and JavaScript, no build step. Open `index.html` in a browser to see it.

## Settings

Fill these in in `js/config.js`. Anything left empty stays hidden on the page.

| Setting | What it is |
|---|---|
| `enquiryEmail` | The booking email, shown in Contact |
| `phoneDisplay` | The phone number as written, e.g. `07388 281210` |
| `phoneDial` | The same number for dialling, e.g. `+447388281210` |

## Going live

1. In the repository on GitHub, go to **Settings > Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. The site appears at `https://shaun-finch.github.io/Frame-Lease/` within a few minutes.

For your own domain, add a `CNAME` file with the domain, point its DNS at GitHub Pages, and set it in **Settings > Pages**.

## Credits

Fonts: Cormorant Garamond and Inter, both under the SIL Open Font License 1.1 (see `fonts/LICENSE.md`).
