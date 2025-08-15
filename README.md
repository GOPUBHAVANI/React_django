
# React + FastAPI Todo (Styled & Responsive)

A minimal full‑stack app using **only React (Vite)** on the frontend and **FastAPI (Python)** on the backend.

## Quick Start

### 1) Backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 2) Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```
Visit http://127.0.0.1:5173

---

### Notes
- Pure **fetch** API for HTTP (no extra libraries).
- Fully responsive layout, animated gradient background, glass cards.
- In‑memory data store (for demo). Restarting the backend resets data.
- Endpoints: `GET /todos`, `POST /todos {task}`, `DELETE /todos/{id}`.
