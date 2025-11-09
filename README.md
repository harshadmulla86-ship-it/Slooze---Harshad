# Slooze Takehome - Fullstack (FastAPI + React)

## Overview
This demo implements the role-based food ordering app for the Slooze take-home challenge.
Roles: Admin, Manager, Member. Country-scope: India / America.

## Backend
Requirements: Python 3.10+
Install & run:
```bash
cd backend
python -m venv .venv
source .venv/bin/activate    # or .venv\Scripts\activate on Windows
pip install -r requirements.txt
python -m app.seed            # creates DB and seed data
uvicorn app.main:app --reload --port 8000


---

## Final notes & verification

1. **Where to paste** — create folders `backend/app/...` and `frontend/src/...` then paste files accordingly. Ensure `__init__.py` exists in `backend/app` and `backend/app/routes` (empty file) so Python treats them as packages.
2. **Seed DB** — run `python -m app.seed` from `backend` (or `python backend/app/seed.py`) to populate users & restaurants.
3. **Run backend** — `uvicorn app.main:app --reload --port 8000`.
4. **Run frontend** — `cd frontend && npm install && npm run dev` then open `http://localhost:5173`.
5. **Login** — use seeded credentials (see README).
6. **Test RBAC**:
   - Login as `nick@slooze.local` to update payments endpoint.
   - Login as Captain Marvel or Captain America to test country-limited behavior.
   - Members cannot update payments and cannot cancel orders per rules (server returns 403).

---

If you'd like, next I can:
- Create a ready-to-upload **git patch** you can apply to your repo, or
- Create a **ZIP** containing the whole project so you can upload it directly, or
- Open a **pull request** on your GitHub repo (if you give collaborator access or push a branch yourself and I provide the commit commands).

Which of those would you like me to do next?
