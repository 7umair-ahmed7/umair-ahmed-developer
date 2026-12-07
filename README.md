# Umair Ahmed — Frontend Developer Portfolio (JavaScript version)

A five-page React portfolio (Home, About, Work, Skills, Contact) built with TanStack Start,
React 19, plain JavaScript/JSX and Tailwind CSS v4.

## Run it locally

You need Node.js 20 or newer (check with `node -v`).

```sh
npm install
npm run dev
```

Then open http://localhost:8080.

Other commands:

```sh
npm run build      # production build into dist/
npm run preview    # serve the production build
npm run test       # run the tests
npm run lint       # check the code
npm run format     # tidy formatting with Prettier
```

### About the "'vite' is not recognized" error

That message means `npm install` did not finish, so the `vite` tool was never installed.
With the earlier download npm crashed with
`Cannot read properties of null (reading 'edgesOut')` — a known npm bug when it checks which
package versions the test tools expect. This copy includes an `.npmrc` file
(`legacy-peer-deps=true`) and a `package-lock.json`, so a plain `npm install` finishes.
If you ever see the error again, delete `node_modules`, then run `npm install` again and
read its last lines for an error before running `npm run dev`.

## Where to change things

```
src/
  data/portfolio.js        all site text: profile, projects, skills, education, links
  routes/                  one file per page: index.jsx (Home), about.jsx, work.jsx,
                           skills.jsx, contact.jsx; __root.jsx = shared header/footer/fonts
  components/site/         Header, Footer and the Icon helper
  styles.css               colours, fonts, glass cards and button styles
  lib/inquiries.functions.js  form rules + saving inquiries
  lib/notify-inbox.js      emails each inquiry to 7umairahmed7@gmail.com (FormSubmit)
  assets/projects/         the six project screenshots (.jpg)
  routeTree.gen.ts         page list — written automatically, never edit
drizzle/migrations/        SQL that created the inquiries table
```

- **New page:** add a file in `src/routes/` (for example `blog.jsx`) using
  `createFileRoute("/blog")`; the page list updates itself.
- **Icons:** `<Icon name="rocket_launch" />` — any name from
  https://fonts.google.com/icons.

## Notes for this local copy

- **Only one TypeScript file is left:** `src/routeTree.gen.ts`. TanStack Start rewrites it
  every time the site starts and always adds a small TypeScript block, so it can't be `.js`.
  You never open or edit it; everything you edit is `.js` / `.jsx`.
- **Emails:** forms send each inquiry to the owner's inbox through FormSubmit. Delivery starts
  after the one-time "Activate Form" link sent to that inbox is clicked.
- **Storage:** the hosted site also saves every inquiry in its database. Saving needs a
  private key that only the hosted site has, so on your own computer the form confirms and
  emails without saving (see `src/lib/inquiries.functions.js`).
- **`.env`** holds the backend address and public key only — safe to keep.

## Built with

TanStack Start · React 19 · JavaScript (JSX) · Vite · Tailwind CSS v4 · Zod ·
Material Symbols · Lovable Cloud backend

## Saving inquiries to your Supabase
1. In Supabase, open SQL Editor, paste `supabase-setup.sql`, and click Run (once).
2. `.env` already holds your project URL and publishable key.
3. Submissions appear in Table Editor → project_inquiries. Each one is also emailed via FormSubmit.
