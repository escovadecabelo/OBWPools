# OBW Pools Modular Folder Reorganization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reorganize `client/src/` and `server/` from flat monolithic folders into clear domain-driven feature directories (`features/`, `components/layout/`, `services/`, `server/repositories/`) without breaking any existing routes, CRM functionality, or tests.

**Architecture:** Group files that change together by business domain (Landing Page, Routes & Team, Chemistry & Lab, Pools & Customers, Operations & Billing) instead of dumping 28+ components into a flat `components/` folder. Keep thin facade re-exports where needed during migration so every task leaves TypeScript (`tsc --noEmit`), `oxlint`, and `vite build` green.

**Tech Stack:** React 19, TypeScript, Vite 8, oxlint, Python FastAPI + SQLite, pytest.

## Global Constraints

- Public landing page (`/` via `viewMode === 'landing'`) and internal CRM portal (`/portal` via `viewMode === 'app'`) must remain completely isolated in styles (`landing.css` vs `index.css`).
- Every task must end with `npx tsc --noEmit`, `npm run lint`, and `npm run build` passing (`0 errors`).
- Move files cleanly with updated relative imports; remove empty old files/folders once imports are migrated.

---

## Target Directory Blueprint

```
client/src/
├── app/ (or App.tsx + main.tsx)
├── components/
│   └── layout/                 # Shared portal shell: Navbar, BottomNav, WelcomeScreen
├── features/
│   ├── landing/                # Public paid-traffic site: LandingPage, LandingHeader, LandingEnrichment,
│   │                           # BeforeAfterSlider, PricingCalculator, QuoteFormModal, TurnstileWidget, landing.css
│   ├── routes/                 # RouteManager, RouteMapView, EditRouteModal, TeamManager,
│   │                           # EditTechnicianModal, PhotoProofManager
│   ├── chemistry/              # WaterLab, DosageCalculator, VolumeCalculator
│   ├── pools/                  # Dashboard, CustomerManager, NewPoolModal, EditPoolModal,
│   │                           # PoolHistoryModal, EquipmentManager, ServiceChecklist
│   └── operations/             # TruckInventory, WorkOrderManager, BillingManager, HermesCopilot
├── services/                   # API client + domain modules (client.ts, poolsApi.ts, routesApi.ts,
│                               # techniciansApi.ts, seedData.ts, index.ts)
├── lib/                        # Pure domain/utility helpers (chemistry.ts, inventory.ts,
│                               # leadGuard.ts, security.ts, attribution.ts)
└── types/                      # pool.ts

server/
├── main.py                     # FastAPI routes
├── auth.py
├── chemistry.py
├── models.py
├── lead_verification.py
├── hermes_pool_tools.py
└── storage/                    # Split from 855-line db.py: connection.py, seed.py, queries.py
```

---

### Task 1: Isolate Public Landing Feature (`client/src/features/landing/`)

**Files:**
- Move: `client/src/components/LandingPage.tsx` -> `client/src/features/landing/LandingPage.tsx`
- Move: `client/src/components/LandingHeader.tsx` -> `client/src/features/landing/LandingHeader.tsx`
- Move: `client/src/components/LandingEnrichment.tsx` -> `client/src/features/landing/LandingEnrichment.tsx`
- Move: `client/src/components/BeforeAfterSlider.tsx` -> `client/src/features/landing/BeforeAfterSlider.tsx`
- Move: `client/src/components/PricingCalculator.tsx` -> `client/src/features/landing/PricingCalculator.tsx`
- Move: `client/src/components/QuoteFormModal.tsx` -> `client/src/features/landing/QuoteFormModal.tsx`
- Move: `client/src/components/TurnstileWidget.tsx` -> `client/src/features/landing/TurnstileWidget.tsx`
- Move: `client/src/styles/landing.css` -> `client/src/features/landing/landing.css`
- Modify: `client/src/App.tsx` (update `LandingPage` import to `./features/landing/LandingPage`)

- [ ] **Step 1:** Create `client/src/features/landing/` and move all 7 landing TSX files + `landing.css` using `git mv`.
- [ ] **Step 2:** Update relative imports inside moved landing files (`../lib/...` -> `../../lib/...`, `../styles/landing.css` -> `./landing.css`) and in `client/src/App.tsx`.
- [ ] **Step 3:** Run `cd client; npx tsc --noEmit; npm run lint; npm run build` and verify `0 errors`.
- [ ] **Step 4:** Commit `refactor(client): move public site into features/landing`.

---

### Task 2: Group Portal Layout & Domain Features (`layout/`, `routes/`, `chemistry/`, `pools/`, `operations/`)

**Files:**
- Move to `client/src/components/layout/`: `Navbar.tsx`, `BottomNav.tsx`, `WelcomeScreen.tsx`
- Move to `client/src/features/routes/`: `RouteManager.tsx`, `RouteMapView.tsx`, `EditRouteModal.tsx`, `TeamManager.tsx`, `EditTechnicianModal.tsx`, `PhotoProofManager.tsx`
- Move to `client/src/features/chemistry/`: `WaterLab.tsx`, `DosageCalculator.tsx`, `VolumeCalculator.tsx`
- Move to `client/src/features/pools/`: `Dashboard.tsx`, `CustomerManager.tsx`, `NewPoolModal.tsx`, `EditPoolModal.tsx`, `PoolHistoryModal.tsx`, `EquipmentManager.tsx`, `ServiceChecklist.tsx`
- Move to `client/src/features/operations/`: `TruckInventory.tsx`, `WorkOrderManager.tsx`, `BillingManager.tsx`, `HermesCopilot.tsx`
- Modify: `client/src/App.tsx` and cross-feature imports inside moved files.

- [ ] **Step 1:** Move files into their domain folders with `git mv`.
- [ ] **Step 2:** Update relative imports (`../lib/...` -> `../../lib/...`, `../types/...` -> `../../types/...`, sibling imports) and `client/src/App.tsx`.
- [ ] **Step 3:** Run `cd client; npx tsc --noEmit; npm run lint; npm run build` and verify `0 errors`.
- [ ] **Step 4:** Commit `refactor(client): organize portal components by domain features`.

---

### Task 3: Split `client/src/lib/api.ts` (766 lines) into `client/src/services/`

**Files:**
- Create: `client/src/services/client.ts` (`getApiBaseUrl`, `isRemoteStaticHost`, `fastFetch`, `loginUser`)
- Create: `client/src/services/techniciansApi.ts` (`fetchTechnicians`, `saveTechnicianApi`, `updateTechnicianApi`, `deleteTechnicianApi`)
- Create: `client/src/services/routesApi.ts` (`fetchRoutes`, `createRouteApi`, `updateRouteApi`, `addStopToRouteApi`, `optimizeRouteOrderApi`, `updateStopStatusApi`, `uploadStopPhotoApi`)
- Create: `client/src/services/poolsApi.ts` (`fetchPools`, `createPoolApi`, `updatePoolApi`, `deletePoolApi`, `fetchPoolTests`, `saveWaterTest`, `fetchPoolVisits`, `recordServiceVisit`, `getInitialPoolsSync`, `getInitialRoutesSync`, `sendHermesChatMessage`)
- Move: `client/src/lib/seedData.ts` -> `client/src/services/seedData.ts`
- Create: `client/src/services/index.ts` (barrel re-exporting all service functions)
- Modify: `client/src/lib/api.ts` (temporary re-export or remove after updating imports across `App.tsx` and `features/`)

- [ ] **Step 1:** Extract `client.ts`, `techniciansApi.ts`, `routesApi.ts`, `poolsApi.ts`, and `index.ts`.
- [ ] **Step 2:** Update imports from `../lib/api` / `../../lib/api` to `../../services` (or `../services`), then remove legacy `client/src/lib/api.ts`.
- [ ] **Step 3:** Run `cd client; npx tsc --noEmit; npm run lint; npm run build` and verify `0 errors`.
- [ ] **Step 4:** Commit `refactor(client): split monolithic api.ts into domain services`.

---

### Task 4: Modularize `server/db.py` (855 lines) into `server/storage/`

**Files:**
- Create: `server/storage/__init__.py`
- Create: `server/storage/connection.py` (SQLite connection & schema initialization)
- Create: `server/storage/seed.py` (DFW demo seed data)
- Modify: `server/db.py` (keep public function signatures re-exported so `server/main.py` and `tests/test_api.py` continue working without breaking changes)

- [ ] **Step 1:** Extract connection/schema and seed data from `server/db.py` into `server/storage/`.
- [ ] **Step 2:** Keep `server/db.py` importing from `server.storage` for full backward compatibility.
- [ ] **Step 3:** Run backend tests (`pytest tests/test_chemistry.py tests/test_lead_guard.py tests/test_security_remediation.py -v`) to verify all pass.
- [ ] **Step 4:** Commit `refactor(server): extract connection and seed modules from db.py`.
