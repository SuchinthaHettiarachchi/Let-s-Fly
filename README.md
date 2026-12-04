# Let's Fly.lk

The website and CMS for **Let's Fly.lk**, a travel agency in Rajagiriya, Sri Lanka. The site covers holiday packages in Sri Lanka and overseas, trains and cruises, air tickets, visa services, car and bike rentals, projects and a travellers gallery. Staff manage the content from a CMS.

| | Address |
|---|---|
| Live website | https://letsfly.lk |
| CMS | https://cms.letsfly.lk |
| Preview (Vercel) | https://let-s-fly.vercel.app |

## What's in this repo

| Folder | What it is | Stack |
|---|---|---|
| [`frontend/`](frontend/) | The public website and the CMS screens | Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript |
| [`backend/`](backend/) | The API: content, uploads, inquiries, newsletter, CMS logins | Node.js, Express 5, MongoDB (Mongoose), Cloudflare R2 for files |

Keep changes inside your own folder so the two sides don't conflict. If something has to change on both sides (for example a new form field), agree on it first.

## How it fits together

```
Visitor ──> letsfly.lk (Next.js) ──> /api/backend/* proxy ──> Express API ──> MongoDB
                  │                                                │
                  └── EmailJS (form emails)                        └── Cloudflare R2 (images, videos)

Staff ──> cms.letsfly.lk (same Next.js app, /cms) ──> Express API
```

- **Content.** Packages, visas, rentals, projects, gallery, jobs and the home page blocks are stored in MongoDB and edited in the CMS. Some fixed text, such as contact details, lives in `frontend/src/data/`.
- **Forms.** The Contact, Inquiry, Visa, Package and Plan My Trip forms save each submission to the CMS (**Inquiries**) and then email it to the office through EmailJS. The newsletter form adds the address to **Newsletter Subscribers** in the CMS.
- **CMS address.** `frontend/src/proxy.ts` sends `/cms` and `/login` to `cms.letsfly.lk`, and shows the login page at the root of that address.

## Run it on your computer

You need **Node.js 20.9 or newer** (22 LTS recommended), npm and Git.

```bash
git clone https://github.com/SuchinthaHettiarachchi/Let-s-Fly.git
cd Let-s-Fly
```

### Backend

```bash
cd backend
npm install
npm run dev
```

It runs on the port set in `PORT` (5000 if not set). Check it with `GET /health`.

### Frontend

```bash
cd frontend
cp .env.example .env.local   # then fill in the values
npm install
npm run dev
```

Open http://localhost:3000.

| Command (in `frontend/`) | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the production version and checks types |
| `npm run start` | Runs the production build |
| `npm run lint` | Checks the code for problems |

## Settings (environment variables)

Never commit real values. They go in `frontend/.env.local` and `backend/.env`, which git ignores.

**Frontend**

| Name | What it's for |
|---|---|
| `NEXT_PUBLIC_API_URL` | Address of the backend API |
| `NEXT_PUBLIC_R2_PUBLIC_URL` | Public address of the R2 file bucket |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | Form emails. Setup steps: [frontend/docs/emailjs-setup.md](frontend/docs/emailjs-setup.md) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | Analytics. These only load after the visitor accepts cookies |
| `JWT_SECRET` | Checks CMS logins. Must match the backend |

**Backend**

| Name | What it's for |
|---|---|
| `PORT` | Port the API listens on |
| `MONGO_URI` | MongoDB connection string |
| `FRONTEND_URL` | Sites allowed to call the API (CORS). Include `https://letsfly.lk` |
| `JWT_SECRET`, `JWT_EXPIRES_IN`, `COOKIE_DOMAIN` | CMS logins |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_PUBLIC_URL`, `S3_API` | Cloudflare R2 file storage |
| `R2_STORAGE_LIMIT_GB`, `R2_STORAGE_QUOTA_GB` | Storage limits shown in the CMS |
| `TRUST_PROXY` | Number of proxies in front of the API (default 1) |

## Project layout

```
frontend/
  public/images/        Logo, photos and flags
  src/app/              One folder per page; the folder name is the web address
  src/app/cms/          CMS screens
  src/app/api/          Login and the /api/backend proxy to the Express API
  src/components/       Header, footer, cards, forms and other shared pieces
  src/data/             Fixed content such as contact details
  src/lib/              API calls, form emails and helpers
  src/proxy.ts          Sends CMS addresses to cms.letsfly.lk

backend/
  index.js              Starts the API
  routers/ controllers/ models/ validators/ middleware/
  services/             R2 uploads and other shared logic
  scripts/              One-off seed and migration scripts
```

## Pages

| Page | Address |
|---|---|
| Home | `/` |
| Travel Sri Lanka | `/holidays/sri-lanka` |
| Travel Overseas | `/holidays/outbound` |
| Trains & Cruises | `/holidays/trains-cruises` |
| Package detail | `/packages/<slug>` |
| Air Tickets | `/air-tickets` |
| Visa Services | `/visa`, `/visa/<slug>` |
| Rentals | `/rentals` |
| Our Journeys (projects) | `/projects`, `/projects/<slug>` |
| Travellers Gallery | `/gallery` |
| About Us | `/about` |
| Contact | `/contact` |
| FAQ, Privacy, Terms, Refund Policy, GDPR | `/faq`, `/privacy`, `/terms`, `/refund-policy`, `/gdpr` |

## Deploying

**Vercel (preview).** Every push to `main` deploys to let-s-fly.vercel.app on its own. The project's **Root Directory** must be `frontend`.

**letsfly.lk (VPS).** The live site doesn't update by itself. After changes reach `main`, on the server:

```bash
git pull origin main
cd frontend && npm ci && npm run build
pm2 restart <app-name>
```

Restart the backend the same way if `backend/` changed.

## Design rules

| Colour | Hex | Used for |
|---|---|---|
| Navy | `#0B2545` | Header bar, dark sections, footer |
| Ocean | `#13579B` | Buttons and links (hover `#1B6CC0`) |
| Sun | `#FFEA00` | Small highlights only. Never a button colour, and never white text on it |
| Sand | `#F7F4EC` and up | Alternating section backgrounds and borders |

Font: Poppins. Icons: Material Symbols.

## Team

- **Frontend:** Suchintha Hettiarachchi
- **Backend and CMS:** Pasindu Hansana
