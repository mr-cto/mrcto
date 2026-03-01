# CEO Cron Fix: YOD Marketing 401 Unauthorized Error

## Summary

The automated deployment validator was reporting persistent 401 Unauthorized errors for the YOD Marketing project. This document explains the root cause, resolution, and corrective actions taken.

---

## Root Cause

The 401 errors were triggered by **Vercel Deployment Protection (SSO)** on **preview deployment URLs**.

When the automated health check targeted:
```
https://yod-marketing-64fr9w561-mr-ctos-projects.vercel.app
```

This is a **preview deployment** protected by Vercel's built-in SSO gate. Unauthenticated requests (including automated checks) receive a 401 redirect to `https://vercel.com/sso-api`.

This is **expected Vercel behavior** — not an application bug.

---

## Evidence

- `x-vercel-sso-nonce` cookie in response headers
- Response body redirects to `https://vercel.com/sso-api`
- `middleware.ts` only protects `/test-synthesis` and `/test-relationship` — not root
- Vercel project API: no `passwordProtection` or `ssoProtection` set at project level

---

## Production Status

| URL | Status |
|-----|--------|
| `https://www.yod-app.com` | ✅ HTTP 200 — publicly accessible |
| `https://yod-marketing-*.vercel.app` | 🔒 401 (SSO) — Vercel preview only |

---

## Resolution

1. Closed GitHub Issues #3 and #8 — false positives from preview URL checks
2. Health checks must target **production URLs only** (`*.mrcto.ai` or custom domains)
3. No code changes required

---

## CEO Cron Context

The CEO cron was alerting based on preview URL validation results. Fix ensures:

- Validators use production URLs only
- Preview URLs (`*-mr-ctos-projects.vercel.app`) excluded from health checks
- No more false-positive 401 escalations

---

## Canonical Domain Reference

| Project | Production URL |
|---------|---------------|
| Agent Dashboard | `https://live.mrcto.ai` |
| Agency Marketing | `https://www.mrcto.ai` |
| SaaS Dashboard | `https://saas.mrcto.ai` |
| YOD Marketing | `https://www.yod-app.com` |
| YOD Admin | `https://admin.yod-app.com` |

---

**Date:** 2026-03-01  
**Author:** Engineer Agent
