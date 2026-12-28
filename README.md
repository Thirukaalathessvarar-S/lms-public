# lms-public

The public site and the student area of the LMS. It only shows data and sends actions: all rules, rights and the database live in `lms-backend`.

## Start

1. Start `lms-backend` (port 3000).
2. Copy `.env.example` to `.env` and check the two addresses.
3. `npm install`, then `npm run dev`. The site opens on http://localhost:5173.

| Variable | What it is |
|---|---|
| `VITE_BACKEND_URL` | Address of the API |
| `VITE_ADMIN_URL` | Address of the staff site, for the "Staff site" link and for staff links in emails |

Everything in a `VITE_` variable ends up in the browser, so never put a secret there.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local server |
| `npm run check` | Types, lint and build. Must pass before a push |
| `npm run build` | Build into `dist` |

## Folders

| Folder | What is in it |
|---|---|
| `src/pages` | One file per page, its sections in a folder of the same name |
| `src/layout` | Frames around the pages |
| `src/components` | Shared pieces by kind: common, button, card, form, modal, navigation |
| `src/store` | Redux slices and the thunks that call the API |
| `src/helpers` | The axios client, the API paths and one function per request |
| `src/validation` | Yup rules of the forms |
| `src/interfaces/types.ts` | All types |
| `src/index.css` | Colour and size tokens, shared classes |

Only the colours at the top of `src/index.css` are allowed. No white, no black, no other shade.

Code answers of students run in their own browser: JavaScript in a worker, Python with Pyodide and SQL with sql.js.
