# Rules for working on this site

This is the website for FrameLease: photography and property video tours for high-end houses and apartments in Manchester. It's a sister company to FreshLease (fresh-lease.co.uk, a separate repository that keeps running on its own).

It's a static site on GitHub Pages: plain HTML, CSS and a little vanilla JavaScript, with no framework and no build step. For now it's one page (`index.html`) plus `404.html`.

## Hard rules

- **Never invent anything.** No reviews, testimonials, client names or logos, stats, awards, guarantees, turnaround times, availability promises or business details.
  - Use a real figure only when the owner supplies it.
  - Don't show placeholders on the live site. Hide an element until its setting is filled in (see Settings), or leave an HTML `<!-- TODO: … -->` comment, and tell the owner.
- **Prices:** the prices on the page are the owner's to confirm. Don't change them without being asked. The first prices (Photography £295, Video tour £495, Photos + video £695) were suggestions; the owner must confirm them.
- **Images and video:** only the owner's own work. Never use stock photos or someone else's work to show what FrameLease does. If a video is AI-generated, say so.
- **No home address.** Say "Manchester".
- **Phone:** a business number only, never the owner's personal mobile.
- **No API keys or secrets in the code.**
- **Never push to `main`.** Work on a branch and open a pull request. The owner reviews and merges.

## Settings

Contact details live in `js/config.js`, and `js/main.js` fills them into the page: `enquiryEmail`, `phoneDisplay` and `phoneDial`. Anything that depends on a setting carries `data-needs="<setting>"` and `hidden`, and shows only once the setting is filled in. While there's no phone and no email, the contact section says they're being set up. The link tokens `tel:PHONE_NUMBER` and `mailto:ENQUIRY_EMAIL` stay in the HTML.

## House style

- Black and white, luxury, lots of space. Colour tokens are in `:root` in `css/styles.css`: `--bg #0A0A0A`, `--bg-alt #111111`, `--ink #F5F5F2`, `--mute #A3A3A0`, `--line #2A2A2A`. No other colours.
- Fonts: Cormorant Garamond for headings and the wordmark, Inter for text. Both self-hosted in `fonts/` under the SIL OFL, so there are no Google requests.
- Wordmark: "Frame*Lease*", with "Lease" in italic and `--mute`.
- Square corners everywhere. Buttons are hairline-bordered, uppercase and widely spaced.
- Plain UK English. Short sentences. "We" voice. Confident, no hype.
- Mobile first. Tap targets of at least 44px, visible focus states, WCAG AA contrast.

## Checks before a pull request

1. View each changed page at 390 × 844 and 1440 × 900. No sideways scroll, nothing cut off.
2. No broken links or anchors and no console errors.
3. Run an accessibility check (axe or Lighthouse) and fix serious issues.
4. Read the diff against the request. Remove anything that wasn't asked for.
5. List every setting still empty for the owner.
