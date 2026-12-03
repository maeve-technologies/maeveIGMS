# Institution Gate Management frontend

Next.js frontend starter for a single institution. The public gate screen requires a staff session; `/admin` is the staff login and active-visitors console. Browser requests call `/api/hub` only; the route signs requests to Apps Script.

## Install and run

- Node.js 20.9+
- `npm install`
- `npm run dev`
- Configure `APPS_SCRIPT_URL` and `APPS_SCRIPT_API_SECRET` in Vercel project environment variables, then redeploy.

Do not put either secret in `NEXT_PUBLIC_*` variables or browser code. Each institution must use its own Apps Script URL and secret.

## Included in this starter
- Gate visitor arrival form.
- Staff sign-in.
- Active visitor list and record-exit action.
- Backend API proxy with signed request envelope and action allow-list.

Vehicle/item capture screens, reports, staff management, host approval UI, appointment pre-registration, offline write queue, multi-gate configuration and automated tests are planned extensions and are not yet included.
