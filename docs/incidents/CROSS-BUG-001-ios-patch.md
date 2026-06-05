# CROSS-BUG-001 — iOS / Watch / Widget patch spec

Companion to `CROSS-BUG-001.md`. The Supabase backend is fixed and deployed; this
is the client-side work to make the Production/Cases UI honor the new signals.

> **Authoritative (must match exactly):** snake_case JSON keys, the `status` string
> values (`"researching"` | `"completed"` | `"failed"`), the edge-function name
> `case-research`, and the `case_research_events` telemetry shape.
> **Illustrative (rename to your codebase):** Swift type names (`ProductionCase`,
> `CasesViewModel`), SwiftUI view names, styling helpers.

---

## 1. Model — add the new columns

`trip_cases` gained: `status` now takes `completed`/`failed`, plus `has_research`,
`research_completed_at`, `research_error`, `updated_at`.

```swift
struct ProductionCase: Codable, Identifiable, Equatable {
    let id: UUID
    let caseName: String
    let victimName: String
    let crimeLocation: String
    var status: String                  // "researching" | "completed" | "failed"
    var hasResearch: Bool               // NEW
    var researchCompletedAt: Date?      // NEW
    var researchError: String?          // NEW
    var backgroundSummary: String?
    var updatedAt: Date?                // NEW
    let createdAt: Date

    enum CodingKeys: String, CodingKey {
        case id, status
        case caseName            = "case_name"
        case victimName          = "victim_name"
        case crimeLocation       = "crime_location"
        case hasResearch         = "has_research"
        case researchCompletedAt = "research_completed_at"
        case researchError       = "research_error"
        case backgroundSummary   = "background_summary"
        case updatedAt           = "updated_at"
        case createdAt           = "created_at"
    }

    // `has_research` is NOT NULL DEFAULT false server-side, but decode defensively
    // in case an older cached payload omits it.
    init(from decoder: Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        id                   = try c.decode(UUID.self, forKey: .id)
        caseName             = try c.decode(String.self, forKey: .caseName)
        victimName           = try c.decode(String.self, forKey: .victimName)
        crimeLocation        = try c.decode(String.self, forKey: .crimeLocation)
        status               = try c.decode(String.self, forKey: .status)
        hasResearch          = try c.decodeIfPresent(Bool.self, forKey: .hasResearch) ?? false
        researchCompletedAt  = try c.decodeIfPresent(Date.self, forKey: .researchCompletedAt)
        researchError        = try c.decodeIfPresent(String.self, forKey: .researchError)
        backgroundSummary    = try c.decodeIfPresent(String.self, forKey: .backgroundSummary)
        updatedAt            = try c.decodeIfPresent(Date.self, forKey: .updatedAt)
        createdAt            = try c.decode(Date.self, forKey: .createdAt)
    }
}
```

Make sure your select includes the new columns (`select("*")` already does).

---

## 2. Single source of truth for display state

Replace any "if status == researching show spinner" logic with this derived state, so
`completed` and `failed` are honored everywhere (list, detail, Watch, Widget).

```swift
enum CaseResearchDisplayState: Equatable {
    case empty          // never researched, idle
    case researching    // in progress, spinner
    case stale          // researching > 30 min with no output → treat as failed
    case completed      // show docs/sources/broll
    case failed(String?) // show "Research Failed" + message
}

extension ProductionCase {
    /// Client-side fail-loud window; backend pg_cron also flips stale rows after 30m.
    static let staleAfter: TimeInterval = 30 * 60

    var researchDisplayState: CaseResearchDisplayState {
        switch status {
        case "completed": return .completed
        case "failed":    return .failed(researchError)
        case "researching":
            return Date().timeIntervalSince(createdAt) > Self.staleAfter ? .stale : .researching
        default:
            return hasResearch ? .completed : .empty
        }
    }

    /// Prefer the explicit signal over inferring from the pill.
    var isResearchComplete: Bool { status == "completed" || hasResearch }
}
```

---

## 3. The status pill (was permanently "Researching")

```swift
@ViewBuilder
func researchPill(_ c: ProductionCase) -> some View {
    switch c.researchDisplayState {
    case .researching:
        Label("Researching", systemImage: "magnifyingglass").caseTag(.blue)
    case .stale, .failed:
        Label("Research Failed", systemImage: "exclamationmark.triangle.fill").caseTag(.red)
    case .completed:
        Label("Ready", systemImage: "checkmark.seal.fill").caseTag(.green)
    case .empty:
        Label("Not Researched", systemImage: "doc.text.magnifyingglass").caseTag(.gray)
    }
}
```

---

## 4. The case body (was always the empty "Research the case…" state)

```swift
switch productionCase.researchDisplayState {
case .completed:
    CaseResearchContent(productionCase)          // docs / sources / B-roll

case .researching:
    VStack(spacing: 12) {
        ProgressView()
        Text("Researching the case…").foregroundStyle(.secondary)
        Text("This usually takes under a minute.").font(.caption).foregroundStyle(.tertiary)
    }

case .stale, .failed:
    ResearchFailedView(
        message: productionCase.researchError
            ?? "Research didn't complete. Tap to try again.",
        onRetry: { Task { await viewModel.startResearch(productionCase) } }
    )

case .empty:
    EmptyResearchPrompt(
        onStart: { Task { await viewModel.startResearch(productionCase) } }
    )
}
```

`ResearchFailedView` is the key new UI: red icon, the `research_error` text, and a
**Retry** button. This is what turns "stuck forever" into an actionable failure.

---

## 5. Start/retry research — with dedupe (fixes the duplicate Kristin rows)

The duplicate empty cases came from the create+research path firing twice. Guard it.

```swift
@MainActor
final class CasesViewModel: ObservableObject {
    @Published var cases: [ProductionCase] = []
    private var inFlight: Set<UUID> = []          // case_id dedupe
    private var creating = false                   // creation dedupe

    /// Research an EXISTING case (case_id path — never creates a new row).
    func startResearch(_ c: ProductionCase) async {
        guard inFlight.insert(c.id).inserted else { return }   // ignore double-taps
        defer { inFlight.remove(c.id) }
        optimisticallyMark(c.id, status: "researching")
        do {
            _ = try await supabase.functions.invoke(
                "case-research",
                options: FunctionInvokeOptions(body: ["case_id": c.id.uuidString])
            )
        } catch {
            // Backend now writes a terminal `failed` status even on error/timeout,
            // so just reload to pick up the real outcome.
        }
        await reload(caseID: c.id)
    }

    /// Create a NEW case then research it — guard against duplicates.
    func createAndResearch(victim: String, location: String, type: String?, date: String?) async {
        guard !creating else { return }
        creating = true; defer { creating = false }

        // If an identical case is already researching, reuse it instead of inserting.
        if let existing = cases.first(where: {
            $0.victimName == victim && $0.crimeLocation == location && $0.status == "researching"
        }) {
            await startResearch(existing); return
        }

        do {
            _ = try await supabase.functions.invoke(
                "case-research",
                options: FunctionInvokeOptions(body: [
                    "victim_name": victim, "crime_location": location,
                    "crime_type": type ?? "", "crime_date": date ?? ""
                ])
            )
        } catch { /* terminal status still written server-side */ }
        await reloadAll()
    }
}
```

Also: **disable the Research/Create button while `inFlight`/`creating`** so the UI
itself can't double-fire.

---

## 6. Poll while researching (so the pill updates without a manual refresh)

The function runs server-side; poll `status` until terminal, with a hard cap.

```swift
func pollUntilSettled(_ id: UUID) async {
    let deadline = Date().addingTimeInterval(ProductionCase.staleAfter)
    while Date() < deadline {
        await reload(caseID: id)
        if let c = cases.first(where: { $0.id == id }),
           c.status == "completed" || c.status == "failed" { return }
        try? await Task.sleep(for: .seconds(4))
    }
    await reload(caseID: id)   // fall through → .stale renders as failed
}
```

If the app uses Supabase Realtime, subscribe to `trip_cases` row changes instead of
polling.

---

## 7. Telemetry — emit the UI-side `case_loaded` event (2c)

The backend emits `sources_found` / `documents_found` / `research_status` /
`research_job_status`. The client owns `case_loaded`:

```swift
func onCaseOpened(_ c: ProductionCase) async {
    _ = try? await supabase.from("case_research_events").insert([
        "case_id": c.id.uuidString,
        "event_type": "case_loaded",
        "detail": ["surface": "ios", "case_name": c.caseName]
    ]).execute()
}
```

`case_research_events` columns: `case_id (uuid)`, `user_id (text)`, `event_type (text)`,
`status (text, nullable)`, `detail (jsonb)`, `created_at`.

---

## 8. Watch / Widget

Use the same `researchDisplayState` mapping (§2) wherever case status is shown:
- **Pill/glyph:** green check = `completed`, red ! = `failed`/`stale`, spinner = `researching`.
- Widgets are read-only — they just need the new states; no invoke logic.
- If Watch/Widget currently don't surface case status at all, no change is needed —
  confirm by searching the targets for `trip_cases` / `status` usage and note the result.

---

## Acceptance checklist (client side)
- [ ] `completed` cases stop spinning and show docs/sources/B-roll.
- [ ] `failed`/`stale` cases show "Research Failed" + `research_error` + Retry.
- [ ] Completion read from `has_research`/`status`, not inferred from the pill.
- [ ] Research/Create buttons can't double-fire (no new duplicate rows).
- [ ] `case_loaded` telemetry emitted on open.
- [ ] Watch/Widget use the same state mapping (or confirmed N/A).
