# Sayhere landing page (React + JavaScript)

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in /dist
```

Before publishing, edit `src/config.js`:
- `APK_URL` – your APK download link
- `SUPPORT_EMAIL` – your support address

Also replace the `[DATE]` and `[YOUR_SUPPORT_EMAIL]` placeholders in the legal text in `src/data.js`.

Structure: `src/App.jsx` holds theme + dialog state; sections live in `src/components/`;
palettes and legal text live in `src/data.js`; images in `src/assets/`.
