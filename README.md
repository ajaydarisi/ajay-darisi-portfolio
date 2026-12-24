# Ajay Darisi portfolio

The source of [ajay.darisi.in](https://ajay.darisi.in). One page, a contact form, and light and dark themes.

## Stack

- Next.js 15, React 19, TypeScript
- Plain CSS in `app/globals.css`, with colours for both themes at the top
- Nodemailer and Zod for the contact form

## Run it

```bash
npm install
npm run dev
```

The contact form needs `EMAIL_USER` and `EMAIL_APP_PASSWORD` in `.env.local`. Without them the page works and the form shows an error.

Check a change with `npx tsc --noEmit`, `npm run lint` and `npm run build`.

## Where things are

- `data/portfolio.json`: all page content
- `app/page.tsx`: the page
- `components/`: the theme button and the contact form
- `public/projects/`: app and site pictures
