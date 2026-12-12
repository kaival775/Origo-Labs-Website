# Indra by Origo Labs marketing site

This folder builds a static React and Tailwind site. Use Node 24 with npm. From this directory run `npm install` on a fresh checkout and `npm run dev` for local development.

## Production

Set SITE_URL to the final public HTTPS directory, including any hosting subpath. Then run `npm run build` and `npm test`. Publish only the contents of dist. No application server is required. Preview with `npm run preview` or open dist/index.html directly.

Without SITE_URL the build omits domain-specific canonical, share image and sitemap links. For subpath hosting, add the sitemap URL to the host's root robots.txt. Check indexing after deployment. Google Fonts is optional and the site falls back to local fonts.

## Maintenance

### Contact notifications

The contact form uses FormSubmit to forward messages to origolabsbusiness@gmail.com. FormSubmit processes visitor details. Include this in your published privacy notice. No Gmail password or API key is needed.

After deploying, submit a test inquiry on the public HTTPS site. Open the FormSubmit activation email in the business inbox and confirm the form. Check Spam if needed. Submit a second test and verify arrival and the reply address before announcing the form. Test on the deployed domain, since the local file preview cannot submit. Keep the direct email link available if the service is unavailable.

Check the release tag, installer notes, links, handbook and test counts against the repository before changing release claims. Keep the FAQ and software metadata aligned with visible content. Screenshots and the voice preview come from docs/media and use demonstration data.

Before publishing, test the menu, gallery navigation, touch swipe, enlarged images, workflow selector, video and keyboard dismissal. Check narrow screens, reduced motion and the page with JavaScript disabled.

