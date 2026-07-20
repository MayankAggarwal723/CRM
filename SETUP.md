# YNRS CRM — Setup Guide

This pass wired up a real backend: MongoDB models, bcrypt+JWT authentication for
both Admin and Employee roles, role-protected API routes, and matching client
service calls + route guards. Below is everything you need to run it.

## ⚠️ Do this first — rotate your database password

The old `server/.env` had a **live MongoDB Atlas username and password committed
in plaintext** (and the file wasn't even valid env syntax — it had leftover JS
code in it). I replaced it with a placeholder. If this repo was ever pushed to
GitHub, that password is compromised:

1. Go to MongoDB Atlas → Database Access → find `mayankaggarwal70657_db_user`
2. Edit → Autogenerate a new secure password → Save
3. Put the new connection string into `server/.env` as `MONGO_URI`
4. If the old `.env` is in your git history, scrub it: `git log --all --full-history -- server/.env`
   — if it shows commits, the old string is still recoverable from history even
   after this fix, so rotating the password is the only real remedy.

## 1. Server setup

```bash
cd server
npm install
cp .env.example .env   # then fill in your real MONGO_URI and a random JWT_SECRET
npm run seed            # creates the first admin + a demo employee
npm run dev              # starts on http://localhost:8080
```

Seeded accounts:
- **Admin** — loginId: `admin` / password: `Admin@123`
- **Employee** — loginId: `emp001` / password: `Employee@123`

Change both passwords immediately via Settings once you log in — `Admin@123`
is only meant to get you into the app for the first time.

Generate a real `JWT_SECRET` with:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## 2. Client setup

```bash
cd clinet
npm install
npm run dev    # starts on http://localhost:5173
```

The client's axios instance (`src/api/axios.js`) points to
`http://localhost:8080/api` — matches the server's default port.

## 3. What changed

**Backend (`server/`)**
- Real Mongoose models: `Admin`, `Employee`, `Lead`, `Task`, `LoginLog`, `Document`, `Schedule`
- `authController.js` — bcrypt password check, JWT issuing, login attempts logged
- `authMiddleware.js` — `protect` (verifies JWT) and `authorize(...roles)` (role guard)
- Full CRUD routes for employees, leads, tasks, logs, dashboard stats, settings,
  documents (file upload via multer), and schedule — see `server.js` for the route map
- `seed.js` — creates your first admin account
- `.env` no longer has a leaked password, and `.gitignore` now excludes `.env` and `node_modules`

**Frontend (`clinet/`)**
- `src/api/axios.js` — attaches the JWT to every request, redirects to login on 401
- All `src/services/*.js` — fixed to call the real endpoints on the right port
- `src/components/auth/ProtectedRoute.jsx` — **new**. Every `/admin/*` and
  `/employee/*` route in `App.jsx` is now wrapped in it — previously anyone
  could open those URLs with no login at all
- Every page's sidebar Logout button now actually clears the session and
  redirects to `/` (previously decorative)
- `src/context/AuthContext.jsx` — implemented, available if you want to move
  off the localStorage-per-page pattern later (not required, current pages
  don't use it yet)

## 4. Known gaps / next steps

- **Tasks.jsx** (admin) still renders a local `mockTasks` array with no API
  calls at all — the "Assign Task" panel doesn't submit anywhere yet. This is
  the one page I didn't wire up (605 lines, an assign-panel flow with local
  selection state) — I'd rather flag it than guess at the UX blind. `tasksService.js`
  and the `/api/tasks` + `/api/employee/tasks` endpoints are ready and working;
  it just needs the page's fetch effect and submit handler pointed at them,
  the same way I did for Employee.jsx and Lead.jsx.
- No password-reset flow yet ("Forgot password?" on the login page is a dead button)
- No refresh tokens — JWT is valid for 7 days, then the user has to log in again
- Employee-side pages (EmployeeDashboard, EmployeeTasks, Documents, Schedule,
  EmployeeSettings) already had fetch effects pointed at the right services —
  double check them against the live API once you're testing end-to-end, since
  I haven't traced every one of those as closely as the admin pages.

## 5. What's now fully wired end-to-end

- Login (admin + employee) → real JWT auth
- Route protection on every admin/employee page
- Logout on every page
- Admin → Employees list (search/filter/sort/pagination, live from DB)
- Admin → Create Employee (submits to DB, hashes password)
- Admin → Leads list (live from DB, with stats)
- Admin → Login/Logout Logs (was already wired, now hits the right port with auth)

