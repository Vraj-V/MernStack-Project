# MERN ToDo Deployment Guide

This document captures the complete deployment flow used for this project, including mistakes we faced and how to avoid them next time.

## 1) Final Working Architecture

- Frontend: Vite React app deployed on Vercel (`Root Directory = frontend`)
- Backend: Express + Mongoose API deployed on Vercel (`Root Directory = backend`)
- Database: MongoDB Atlas
- Connection: Frontend calls backend using `VITE_API_URL`

## 2) Project Requirements

- Node.js: `24.x` for Vercel compatibility
- Two separate Vercel projects:
- one for backend
- one for frontend

## 3) Backend Setup (Express + MongoDB)

### 3.1 Required env variable

In backend Vercel project:

- `MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/CRUB?retryWrites=true&w=majority`

Important:

- Variable name must be exactly `MONGODB_URI`
- URI should include database name (example: `/CRUB`)

### 3.2 Backend `package.json`

Set Node engine in `backend/package.json`:

```json
"engines": {
  "node": "24.x"
}
```

### 3.3 Backend deploy settings on Vercel

- Framework preset: `Other`
- Root Directory: `backend`

### 3.4 Verify backend deployment

Open:

- `https://<your-backend-domain>.vercel.app/get`

Expected:

- JSON array (empty `[]` or todo documents)

## 4) Frontend Setup (Vite React)

### 4.1 Required env variable

In frontend Vercel project:

- `VITE_API_URL=https://<your-backend-domain>.vercel.app`

### 4.2 Frontend deploy settings on Vercel

- Framework preset: `Vite`
- Root Directory: `frontend`

### 4.3 Verify frontend deployment

- Open frontend domain
- Add todo item
- Confirm data appears in UI
- Confirm backend `/get` also shows same data

## 5) Issues We Faced and Fixes

### Issue A: `Cannot GET /` page

Reason:

- Backend URL was opened expecting frontend UI

Fix:

- Use frontend Vercel URL for UI
- Use backend URL for API routes like `/get`

### Issue B: Data not visible in Atlas expected collection

Reason:

- DB name/collection confusion

Fix:

- Ensure `MONGODB_URI` includes target DB name
- Ensure model/collection naming matches expected collection

### Issue C: Backend build failed on Node version

Error:

- Node `18.x` unsupported on Vercel

Fix:

- Set backend engine to `24.x`

### Issue D: Frontend build failed (`ERESOLVE`)

Reason:

- `eslint@10` conflicted with `eslint-plugin-react-hooks@7`

Fix:

- Pin eslint to compatible version (`9.x`)
- Reinstall dependencies and redeploy

### Issue E: `npm audit fix --force` broke versions again

Reason:

- Force audit upgraded eslint back to incompatible major

Fix:

- Avoid `npm audit fix --force` during active deploy stabilization
- Prefer manual dependency pinning

## 6) Reliable Re-Deploy Workflow

Use this order every time:

1. Deploy backend project first
2. Verify backend `/get` route
3. Update frontend `VITE_API_URL` to backend domain
4. Redeploy frontend
5. Test create/update/delete from frontend

## 7) Quick Troubleshooting Checklist

1. Backend URL working?
- Open `/get` and check JSON response

2. Frontend env correct?
- `VITE_API_URL` points to current backend domain

3. Wrong project root selected?
- Backend project root must be `backend`
- Frontend project root must be `frontend`

4. Vercel build dependency error?
- Check `package.json` versions
- Avoid `npm audit fix --force` until deployment is stable

5. Atlas connectivity valid?
- User/password correct
- Network access allowed in Atlas

## 8) Recommended Production Improvements

1. Replace `location.reload()` with React state updates
2. Add root health route in backend (`GET /`)
3. Restrict CORS to frontend domain only
4. Add consistent status codes and error handling
5. Add `.env.example` files for frontend/backend

## 9) Useful Commands

From repo root:

```bash
git add .
git commit -m "deploy update"
git push
```

Frontend dependency refresh:

```bash
cd frontend
npm install
npm ls eslint
```

## 10) Final Verification

After deployment:

1. Open frontend URL and create todo
2. Open backend `/get` and verify inserted record
3. Check same record in MongoDB Atlas

If all 3 pass, deployment is fully successful.
