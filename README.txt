# SK GAMING HUB — multi-page starter

## Files
- `index.html`: home
- `games.html`, `categories.html`: game directory
- `about.html`, `contact.html`, `feedback.html`
- `login.html`, `leaderboard.html`, `admin.html`
- `privacy.html`, `terms.html`
- `css/style.css`: shared responsive styles
- `js/common.js`, `js/features.js`, `js/config.js`

## Publish on GitHub Pages
1. Upload the contents of this folder to the root of your `SK-GAMING-HUB` repository (keep the `css` and `js` folders).
2. Commit changes to the `main` branch.
3. In Settings → Pages, use `main` and `/(root)` if Pages is not already configured.
4. Open `https://sikender85.github.io/SK-GAMING-HUB/`.

## Important setup and limitations
- Edit `js/config.js` and replace `YOUR_EMAIL@example.com` with an email address you control. Contact and feedback forms use `mailto:`: the visitor's email app opens and the visitor must press Send. This does not guarantee delivery and does not store messages.
- Login is a preview only. Do not collect passwords. Real accounts need a secure backend/auth provider.
- Leaderboard is a placeholder. Real scores need integration in the game and server-side validation/storage.
- Admin page is informational only. Real admin features require server-side authentication and authorization; never rely on a hidden front-end password.
- Privacy/terms are starter templates. Update them to reflect actual services, data collection and applicable requirements before monetization.
- No advertising, analytics, user tracking, or payment code is included.
