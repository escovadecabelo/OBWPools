---
name: mobile-appsec-audit
description: Use before releasing any Android/Capacitor build or public web portal update. Runs dual-angle OWASP MASVS (Android) and OWASP Top 10 / API Security checks across manifests, Gradle, Capacitor, client services, and FastAPI backend.
---

# Mobile & AppSec Pre-Release Security Audit

Run this checklist and dispatch parallel read-only security auditors (`android-mobile-sec-auditor` and `appsec-backend-client-auditor`) before promoting any Android `.aab` to Closed Testing / Production or exposing backend endpoints publicly.

## 1. Android & Capacitor Hardening Gates (OWASP MASVS)
- `client/android/app/src/main/AndroidManifest.xml`:
  - `android:allowBackup="false"` and `android:fullBackupContent="false"` (plus `dataExtractionRules` for Android 12+).
  - Only `.MainActivity` is `android:exported="true"`.
  - Remove unused broad storage permissions (avoid `READ_MEDIA_IMAGES` unless core gallery access is required; prefer Android Photo Picker).
- `client/capacitor.config.ts`:
  - Remove `cleartext: true` in production; require HTTPS.
- `client/android/app/build.gradle`:
  - `minifyEnabled true` and `shrinkResources true` for `release` builds with R8/ProGuard.
- `client/android/app/src/main/res/xml/file_paths.xml`:
  - Scope `FileProvider` paths to dedicated subdirectories (never `path="."`).

## 2. Authentication, Secrets & API Gates (OWASP Top 10 / API Top 10)
- **No dev bypass tokens in production:** `dev-offline-bypass-token` and mock admin login fallbacks must be stripped or strictly gated behind `import.meta.env.DEV` / explicit dev-only environment flags.
- **Mandatory Auth Gate:** `PortalApp.tsx` must require a verified session before rendering routes, customer PII, or gate codes.
- **Backend Fail-Closed:**
  - `server/auth.py`: Fail fast if `JWT_SECRET` or `ADMIN_API_KEY` are unset/default in non-dev environments; enforce `alg == "HS256"` and `exp`.
  - `server/main.py`: Require `Depends(get_current_user)` and tenant/role checks on all operational & agent endpoints (`/api/agent/*`, `/api/routes/*`, `/api/pools/*`).
  - `server/lead_verification.py`: Fail closed (`success: False`) on exceptions and disable test-token bypasses in production.
- **Client Hygiene:**
  - `client/src/lib/security.ts`: Restrict `ALLOWED_PROTOCOLS` to `['https:', 'tel:', 'mailto:']` and reject `//` protocol-relative URLs.
  - Do not allow arbitrary `localStorage.getItem('wandpool_api_url')` overrides in production builds.
