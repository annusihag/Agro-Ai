# Frontend

This is the active React + TypeScript frontend for Smart Agro Care.

## Main Folders

- `src/app/` app shell and routing entry
- `src/features/` feature-based screens such as auth, dashboard, disease, and fertilizer
- `src/components/` shared UI pieces
- `src/routes/` protected route wrappers
- `src/services/` API and local storage helpers
- `src/test/` frontend tests

## Key Behavior

- Login and signup call the backend auth API
- Dashboard routes are protected
- Admin pages require the `admin` role
- Disease and fertilizer pages only open after login

## Run

From the project root:

```powershell
npm run dev:frontend
```
