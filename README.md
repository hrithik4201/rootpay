# Rootpay • Signup flow (React + TypeScript)

This project implements the multi-step “Create your account” flow from the provided screenshots (account type → OTP → name → password → success modal) with realistic interaction/validation states.

## Tech stack
- **React + TypeScript** (Vite)
- **Tailwind CSS** (with a few CSS variables as design tokens in `src/index.css`)
- **react-hook-form + zod** (validation)
- **Framer Motion** (subtle step transitions + modal animation + OTP error shake)

## Project structure
- `src/App.tsx`: single-route wizard (controls step + collected data)
- `src/layouts/AuthLayout.tsx`: shared 2-column layout and step transition wrapper
- `src/features/signup/*/index.tsx`: each screen/step implementation
  - `AccountType`
  - `OtpPhone`
  - `OtpCode`
  - `Name`
  - `Password`
  - `SuccessModal`
- `src/components/ui/*`: reusable UI primitives (`Button`, `Input`, `Select`, `OtpInput`, `Modal`, etc.)

## Flow
Single route (one page). Only the **right column** swaps content per step:
- Account type → OTP (phone) → OTP (code) → Name → Password → Success modal

## Validation & error states
- **Phone**: digits only, length 7–15
- **OTP**: 4 digits
  - Enter **`0000`** to simulate a failed verification (shows error + shake)
- **Name**: first & last required
- **Password**: min 6 chars, confirm must match

## Local development

Install deps:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Deployment

### Vercel
- Import the repository in Vercel
- **Build command**: `npm run build`
- **Output directory**: `dist`
- `vercel.json` is included (safe to keep even though there’s only one route).

## Notes / enhancements
- Keyboard-friendly inputs and visible focus rings (`:focus-visible` and component focus states)
- Subtle page transitions between steps (fade + slide)
- Success modal uses animated overlay and prevents accidental close (no outside click handler)
