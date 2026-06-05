# CROSS-BUG-001 — Cases/Production research pipeline: trace + recovery

**Status:** Phase 1 (audit) + Phase 2 (fixes) complete on the Supabase + Web surfaces.
iOS / Watch / Widget changes remain (repo not reachable from this session — see §6).
**Date:** 2026-06-05 · **Supabase project:** `eqrmrhscsqervanchzqe` (annabelle)

> This repository (`annabelle-site`) is the public landing site and does **not**
> contain the Cases/Production feature. This file is an **incident record** of
> changes made to the Supabase backend (DB + the `case-research` edge function),
> kept here because it is the only writable repo in this session. The canonical
> home for the edge-function source is the backend repo (`arrows23/annabelle`).

---

## 1. Symptoms
- Kristin Smart case stuck on a "Researching" pill, empty state (0 docs / 0 sources / 0 B-roll).
- A working case (Christine Mirzayan: 12 docs / 48 sources / 28 B-roll) **also** showed a
  "Researching" pill — i.e. the pill never flips to completed for anyone.

## 2. Root causes (two independent bugs)
1. **Status pill never flips (every case).** The `case-research` edge function's final
   step was a no-op:
   ```js
   status: caseInfo.status === "researching" ? "researching" : caseInfo.status
   ```
   It never wrote a terminal status. The columns the design assumed
   (`research_completed_at`, `has_research`) **did not exist** on `trip_cases`.
2. **Kristin Smart empty.** Her research job **failed before the final step** on both
   attempts (proven by `background_summary = NULL` + zero child rows). Most likely the
   document-generation Claude call hung — `claudeComplete()` had **no timeout** and the
   three generations ran in a single `Promise.all` with no error isolation, so one stall
   aborted the whole run and persisted nothing → "spins forever" (no terminal state to
   stop on). Anthropic account was healthy at the time (other functions billed fine).

**Disproven hypothesis:** the ticket's "prime suspect" (children written under a
different key than the UI queries / orphaned rows). All child tables use a single
consistent `case_id uuid → trip_cases.id` FK, and **orphan count = 0**. Kristin's
children simply never existed. There was also a **duplicate empty Kristin row**
(create-and-research ran/failed twice).

## 3. Data model (grounded in live schema)
Cases = `trip_cases` (PK `id uuid`; only state col was `status text`). Children all FK by
`case_id uuid`:

| UI term | Table | Notes |
|---|---|---|
| Docs | `case_documents` | |
| Sources | `case_research` | the "N sources" count |
| B-roll | `case_broll` | |
| Interviews | `case_interviews` | |

No `slug`/`uuid`/alt key exists anywhere; there is no separate "sources" table.

## 4. Changes applied (Phase 2)

### Migrations
- **`cross_bug_001_case_research_recovery`**
  - `trip_cases` += `has_research bool`, `research_completed_at timestamptz`,
    `research_error text`, `updated_at timestamptz`.
  - New telemetry table **`case_research_events`** (2c) with the project-standard open RLS.
  - `case_has_output(case_id)` helper.
  - `mark_stale_research_failed(minutes=30)` — fail-loud sweep, reversible + logged.
- **`cross_bug_001_orphan_recovery_and_cron`**
  - `recover_orphan_case_children()` — detects/quarantines orphans (reversible log). It
    **does not auto-reattach**, because these child tables carry no secondary key, so a
    dangling `case_id` cannot be matched to a "correct" case with confidence.
  - `pg_cron` installed; job **`case-research-fail-loud`** every 10 min runs the 30-min sweep.
- **`cross_bug_001_pin_function_search_path`** — pins `search_path` on the 3 new functions.

### Data recovery (reversible, logged to `agent_actions_log` — Heimdall)
- **2a auto-recovery:** every case with docs>0 **or** sources>0 → `status='completed'`,
  `has_research=true`, `research_completed_at` set. **8 cases** recovered
  (`proposal_id='cross-bug-001-2a'`).
- **2d one-time fail-loud:** stale `researching` (>30 min, no output) → `status='failed'`
  with `research_error`. **2 rows** (both Kristin) (`proposal_id='cross-bug-001-2d'`).
- **2b orphans:** routine run → **0 orphans** in all 7 child tables (nothing to recover).

Rollback: each row in `agent_actions_log` (proposal_id `cross-bug-001-*`) carries a
`reversal_payload` with the prior values; `reversible_until = now()+30 days`.

### Edge function `case-research` → **v20** (deployed, `verify_jwt` preserved)
- Hard **timeouts** on every Brave (8s) + Claude (45s) fetch via `AbortController`
  (kills the infinite hang).
- Document generation via **`Promise.allSettled`-style isolation** — partial results persist.
- **Always writes a terminal status**: `completed` when any docs/sources were written,
  else `failed` (with `research_error`) — **even in the catch path**. The pill can no
  longer spin forever.
- Sets `has_research` / `research_completed_at` / `updated_at`; emits telemetry
  (`case_loaded`, `sources_found`, `documents_found`, `research_status`,
  `research_job_status`).
- Switched doc model `claude-sonnet-4-6` → **`claude-sonnet-4-5-20250929`** (the model this
  project provably calls successfully), removing the one unverified variable.

## 5. Verification
- `trip_cases`: 8 × `completed` (has_research + research_completed_at set), 2 × `failed`
  (Kristin, with research_error). 0 still silently stuck.
- `cron.job` `case-research-fail-loud` active (`*/10 * * * *`).
- Advisors after DDL: only WARN-level lints, all consistent with existing project
  conventions (open RLS mirrors `trip_cases`; search_path pinned). No new ERRORs.
- **Not yet verified live:** an end-to-end successful re-run of Kristin — invoking the
  function requires outbound HTTP, which this session's network policy blocks. The fix
  addresses the hang by construction; a re-run from the app should now either populate
  the case or flip it to `failed` quickly instead of spinning.

## 6. Cross-check across the five environments (2e)
| Surface | Has this feature? | State after fix |
|---|---|---|
| **Supabase** | Yes (owns data + pipeline) | ✅ Fixed & verified (migrations, fn v20, cron, recovery). |
| **Web (Vercel)** = `annabelle-site` | **No** — landing/legal pages only | N/A — feature absent; nothing to change. |
| **iOS app** = `Annabelle-iOS` | Yes (the UI) | ⛔ **Pending** — repo not in this session's scope. |
| **Watch** | Unknown (part of `Annabelle-iOS`) | ⛔ **Pending** — not reachable to confirm. |
| **Widget** | Unknown (part of `Annabelle-iOS`) | ⛔ **Pending** — not reachable to confirm. |

### Remaining iOS work (cannot be done from this session)
The backend now emits the correct signals; the iOS/Watch/Widget UI must consume them:
1. Render `status='completed'` (stop the spinner) and `status='failed'` (show
   "Research Failed" + `research_error`) — **fulfils the visible half of 2a & 2d.**
2. Treat `has_research` / counts as the completion signal rather than inferring from the pill.
3. Emit the UI-side `case_loaded` telemetry event (server emits the rest).
4. (Recommended) De-dupe case creation so a single "Research" tap can't create two rows.

To proceed on iOS, add `arrows23/Annabelle-iOS` to the session's GitHub scope.
