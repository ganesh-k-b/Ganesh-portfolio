<<<<<<< HEAD
# Ganesh K B: Portfolio
=======
# Ganesh K B: Full-Stack Portfolio
>>>>>>> origin/main

A personal portfolio with a **React (Vite)** frontend, a **Django REST Framework** backend and a **MySQL** database.
The contact form sends a validated message through Axios to Django, which stores it in MySQL. You read the messages privately in the Django admin; they are never exposed through the API.

```
Ganesh_Portfolio/
├── frontend/               React + Vite (deploy to Vercel)
│   ├── public/             favicon.svg, Ganesh_K_B_Resume.pdf
│   └── src/
<<<<<<< HEAD
│       ├── assets/         ganesh-profile.jpg (hero photo)
│       ├── components/     Navbar, Hero, HeroPhoto, About, Skills, Cloud, Experience, Projects,
=======
│       ├── components/     Navbar, Hero, About, Skills, Experience, Projects,
>>>>>>> origin/main
│       │   └── ui/         Education, Certifications, Contact, Footer + shared UI
│       ├── data/portfolio.js   ALL portfolio content lives here
│       ├── hooks/          theme, scroll reveal, active section, toast
│       ├── services/api.js     Axios instance + POST /api/contact/
│       ├── utils/validation.js client-side form validation
│       └── styles/index.css    design tokens + light/dark themes
├── backend/                Django + DRF (deploy to Render)
│   ├── config/             settings.py, urls.py, wsgi.py
│   ├── portfolio_api/      models, serializers, views, urls, admin, tests, migration
│   ├── sql/create_database.sql
│   ├── requirements.txt, build.sh, .env.example
├── render.yaml             Render blueprint for the backend
└── .gitignore
```

## 1. Prerequisites

| Tool | Version | Check |
|---|---|---|
| Node.js | 20.19+ or 22.12+ | `node -v` |
| Python | 3.10+ (3.12 recommended) | `python --version` |
| MySQL Server | 8.x | `mysql --version` |

`mysqlclient` (the MySQL driver) compiles a small C extension:
- **Windows:** `pip install mysqlclient` normally downloads a ready-made wheel, so nothing extra is needed.
- **macOS:** `brew install mysql pkg-config`
- **Ubuntu/Debian:** `sudo apt install python3-dev default-libmysqlclient-dev build-essential pkg-config`

## 2. MySQL setup

1. Install MySQL Server and make sure it is running.
2. Open `backend/sql/create_database.sql` and **change `CHANGE_ME_TO_A_STRONG_PASSWORD`** to a password of your own.
3. Run it as the MySQL admin user (from the `backend` folder):
   ```bash
   mysql -u root -p < sql/create_database.sql
   ```
   This creates the `ganesh_portfolio` database and a dedicated `portfolio_user` that can only touch that database.
4. Use the same password in `backend/.env` (next section).

## 3. Start the backend (Django)

```bash
cd backend
python -m venv .venv

# activate it
source .venv/bin/activate            # macOS / Linux
.venv\Scripts\Activate.ps1           # Windows PowerShell

pip install -r requirements.txt

cp .env.example .env                 # Windows: copy .env.example .env
```

Edit `backend/.env`:
- `DJANGO_SECRET_KEY`: generate one with
  `python -c "from django.core.management.utils import get_random_secret_key as g; print(g())"`
- `DB_PASSWORD`: the password you put in the SQL script.
- Keep `DJANGO_DEBUG=True` for local work only.

Then create the tables, an admin account, and start the server:

```bash
python manage.py migrate
python manage.py createsuperuser     # choose a strong password
python manage.py runserver
```

Django is now at <http://127.0.0.1:8000>. Quick check: open <http://127.0.0.1:8000/api/health/>; you should see `{"status":"ok"}`.

**Run the backend tests** (recommended before you start the frontend):
```bash
python manage.py test
# no MySQL yet?  DB_ENGINE=sqlite python manage.py test      (PowerShell: $env:DB_ENGINE="sqlite"; python manage.py test)
```
Testing on MySQL needs permission to create `test_ganesh_portfolio`; the SQL script grants it.

## 4. Start the frontend (React)

In a **second terminal**:

```bash
cd frontend
npm install
cp .env.example .env                 # Windows: copy .env.example .env
npm run dev
```

Open <http://localhost:5173>. `VITE_API_BASE_URL` in `frontend/.env` must point at Django (`http://127.0.0.1:8000`). Restart `npm run dev` after changing it.

## 5. See your messages

**In Django admin:** open <http://127.0.0.1:8000/admin/>, log in with the superuser, and open *Contact messages*. The list can be searched and filtered, and is read-only apart from deleting.

**In MySQL:**
```bash
mysql -u portfolio_user -p ganesh_portfolio
```
```sql
SELECT id, name, email, subject, created_at FROM portfolio_api_contactmessage ORDER BY created_at DESC;
```
(Times are stored in UTC.)

## 6. How the contact form works

1. The visitor fills in the form; React validates it (`utils/validation.js`).
2. Axios sends `POST /api/contact/` with JSON `{name, email, subject, message, website}` (`services/api.js`).
3. Django's CORS middleware checks the request origin against `CORS_ALLOWED_ORIGINS`.
4. DRF throttling (default 5 per hour per IP) runs, then `ContactMessageSerializer` validates the data again on the server.
5. If the hidden honeypot field `website` is filled in (bots), the request pretends to succeed and stores nothing.
6. Otherwise the Django ORM saves a `ContactMessage` row in MySQL and returns `201 {"message": "..."}`.
7. React shows a success toast, or maps a `400` / `429` / network error to a clear message.

Only `POST /api/contact/` exists for messages. `GET /api/contact/` returns 405 and there is no list or detail endpoint. `GET /api/health/` is an extra, harmless endpoint for hosting health checks.

## 7. Updating the content

Everything shown on the site is in **`frontend/src/data/portfolio.js`**. Items that are `null` are hidden automatically:

| To add… | Edit |
|---|---|
<<<<<<< HEAD
| A project's "View Project" link | change `repoUrl` for that project (all three are set) |
| A certificate link or date | set `url` / `date` on that certificate |
| Elewate internship dates | set `dates` on the AWS Cloud Intern entry |
| Infosys end date | change `dates` on the Infosys entry (currently "July 2026 – September 2026") |
| Cloud section (hands-on vs concepts) | edit `cloud` in `portfolio.js` |
| A newer resume | replace `frontend/public/Ganesh_K_B_Resume.pdf` (same file name) |
| A different hero photo | replace `frontend/src/assets/ganesh-profile.jpg` with a 4:5 portrait (for example 960 × 1200 px, under about 150 KB) keeping the same file name |
=======
| A GitHub / Live demo button on a project | set `repoUrl` / `demoUrl` for that project |
| A certificate link or date | set `url` / `date` on that certificate |
| Elewate internship dates | set `dates` on the AWS Cloud Intern entry |
| Infosys end date | change `dates` on the Infosys entry (currently "July 2026 – Present", copied from your resume) |
| A newer resume | replace `frontend/public/Ganesh_K_B_Resume.pdf` (same file name) |
>>>>>>> origin/main

## 8. Deployment

### 8.1 Put the code on GitHub
```bash
cd Ganesh_Portfolio
git init
git add .
git status            # confirm no .env file is listed!
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/ganesh-k-b/<your-repo>.git
git push -u origin main
```
`.gitignore` already excludes `.env`, `node_modules`, virtual environments and `dist`.

### 8.2 Database: managed MySQL
Render does not host MySQL, so use a managed provider (for example Aiven, TiDB Cloud or PlanetScale-compatible MySQL, or AWS RDS for MySQL). Free tiers and terms change, so check the provider's current plan. You need four values: **host, port, database name, user, password**, plus whether TLS is required (most are; keep `DB_SSL_MODE=REQUIRED`). Create a database named `ganesh_portfolio` (or use the one provided) and do **not** reuse your admin password for the app.

### 8.3 Backend on Render
1. In Render choose **New → Blueprint** and select your GitHub repo (it reads `render.yaml`), or create a *Web Service* manually with: root directory `backend`, build command `./build.sh`, start command `gunicorn config.wsgi:application --workers 2 --bind 0.0.0.0:$PORT`, health check path `/api/health/`.
2. Fill in the environment variables Render asks for:

| Variable | Value |
|---|---|
| `DJANGO_SECRET_KEY` | generated automatically by the blueprint |
| `DJANGO_DEBUG` | `False` |
| `DJANGO_ALLOWED_HOSTS` | `.onrender.com` (add your own domain later) |
| `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT` | from your MySQL provider |
| `DB_SSL_MODE` | `REQUIRED` (leave empty only if your provider has no TLS) |
| `CORS_ALLOWED_ORIGINS` | your Vercel URL, e.g. `https://ganesh-portfolio.vercel.app` (no trailing slash) |
| `CSRF_TRUSTED_ORIGINS` | your Render URL, e.g. `https://ganesh-portfolio-api.onrender.com` |
| `NUM_PROXIES` | `1` |

3. `build.sh` installs dependencies, runs `collectstatic` and `migrate` on every deploy, so the tables are created automatically.
4. Create the admin user once, from the service's **Shell** tab (paid plans) or by temporarily running it locally with the production database variables:
   ```bash
   python manage.py createsuperuser
   ```
5. Visit `https://<your-service>.onrender.com/api/health/`.

Notes: static files for the admin are served by WhiteNoise. Render's free web services sleep when idle, so the first contact-form submission after a quiet period can take a while. Rate limiting is counted per Gunicorn worker (in-memory), so the effective limit can be a little higher than the configured one with 2 workers.

### 8.4 Frontend on Vercel
1. In Vercel choose **Add New → Project** and import the repo.
2. Set **Root Directory** to `frontend`. The framework preset is detected as Vite (build `npm run build`, output `dist`).
3. Add the environment variable `VITE_API_BASE_URL` = `https://<your-service>.onrender.com` (no trailing slash).
4. Deploy. If you change `VITE_API_BASE_URL` later, redeploy, because Vite inlines it at build time.
5. Copy the final Vercel URL into `CORS_ALLOWED_ORIGINS` on Render (and redeploy the backend).

### 8.5 Test the deployed site
- Open the Vercel URL; check both themes and the mobile layout.
- Submit the contact form; you should see the success toast.
- Log in at `https://<your-service>.onrender.com/admin/` and confirm the message appears.
- Check the browser DevTools Network tab: the request goes to your Render URL and returns `201`.
- If you see "Could not reach the server", the usual causes are a wrong `VITE_API_BASE_URL`, a missing or mistyped `CORS_ALLOWED_ORIGINS`, or the Render service still waking up.

## 9. Security notes

- Secrets (`DJANGO_SECRET_KEY`, database credentials) are read only from environment variables; the repo contains `.env.example` files with placeholders.
- With `DJANGO_DEBUG=False` Django refuses to start without a real secret key, enforces HTTPS redirects, secure cookies and HSTS.
- The admin is protected by Django login. Use a strong password. Optionally set `DJANGO_ADMIN_URL` to a less guessable path.
- CORS allows only the origins you list; the API accepts JSON only.
- Input is validated in the browser and again on the server; the contact endpoint has a honeypot and a per-IP rate limit.
- `VITE_*` variables are public: never put secrets in the frontend.
<<<<<<< HEAD
- The resume PDF contains your phone number and email. Anyone who visits the site can download it; the Contact section also shows your phone number publicly, so expect some spam calls. Remove `phone` / `phoneHref` from `portfolio.js` and the phone item in `Contact.jsx` if you prefer not to show it.
=======
- The resume PDF contains your phone number and email. Anyone who visits the site can download it; the site itself does not display your phone number.
>>>>>>> origin/main

## 10. Troubleshooting

| Symptom | Fix |
|---|---|
| `mysqlclient` fails to install | Install the system packages listed in section 1, then retry. |
| `ImproperlyConfigured: DJANGO_SECRET_KEY…` | Create `backend/.env` from `.env.example` and set the key (or `DJANGO_DEBUG=True` for local work). |
| `Access denied for user 'portfolio_user'` | The password in `.env` does not match the one in the SQL script, or the script was not run. |
| `Unknown database 'ganesh_portfolio'` | Run `sql/create_database.sql`. |
| Browser console shows a CORS error | Add the exact frontend origin (scheme + host + port, no trailing slash) to `CORS_ALLOWED_ORIGINS` and restart Django. |
| Form says "Too many messages" | The rate limit was hit; wait, or raise `CONTACT_THROTTLE_RATE`. |
| Admin looks unstyled in production | Make sure `collectstatic` ran (it is part of `build.sh`). |

## 11. Tech summary

- **Frontend:** React 19, Vite, Axios, React Icons, plain CSS with custom properties.
- **Backend:** Django 5.2, Django REST Framework, django-cors-headers, mysqlclient, python-dotenv, Gunicorn, WhiteNoise.
- **Database:** MySQL (`ganesh_portfolio`), one model: `ContactMessage(id, name, email, subject, message, created_at)`.
