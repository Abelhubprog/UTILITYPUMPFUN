# Utilitypump.fun – MVP Build Blueprint

A compact, implementation‑ready plan that turns the baseline note into tasks, specs, and acceptance criteria.

---

## 0) Scope & Principles
- **Goal:** Ship a working MVP that differentiates on *utility proofs* while reusing **auto.fun** program + backend where possible.
- **Non‑Goals (MVP):** AI trading execution, contributor rewards distribution, complex presales, L2 support.
- **Guardrails:** No mandatory premint; creator allocation optional, max **20%**. Anti‑rug: first **10 buyers** can sell ≤ **50%** of holdings for first **6h**.

---

## 1) UX / UI: Token‑Creation Wizard (4 steps)

### Step 1 – Token Details
**Fields**
- Name, Symbol, Image URL, Socials (X, Telegram, Website, Discord)
- **Media input (new):**
  - Upload (image/audio/video)
  - Link (YouTube, X/Twitter, IPFS)
  - Preview fetcher + validation (content-type, duration, size)

**UI Components**
- `MediaPicker` (upload + link)
- `SocialLinksGroup`
- `PreviewCard` (live render)

**Validation**
- Name 3–32 chars, Symbol 2–6 upper‑case; upload ≤ 25MB; links must resolve; IPFS CID v0/v1.

**Acceptance**
- When a valid link or file is provided, a preview renders within 1s; otherwise actionable error.

---

### Step 2 – Utility Proof (required)
**Utility Types:** AI Agent | GitHub Repo | Content | Brand/Domain | x402 Endpoint

**Per‑type Forms**
- **AI Agent:** endpoint URL, optional x402 details. Button: *Test Agent* → backend verifies health + records metadata.
- **GitHub:** OAuth connect → repo picker → contributors table with weighting (loc, commits, merged PRs). Note about future fee splits.
- **Brand/Domain:** input domain → show TXT record → polling status (as per sRFC‑35) until verified.
- **Content:** shows Step‑1 media preview + optional description.
- **x402 endpoint:** HTTP endpoint → *Send test 402* → green check on valid paywall handshake.

**Shared UX**
- `VerificationStatusBadge` with states: `pending | verifying | verified | failed`.
- Cannot proceed unless at least one utility proof reaches `verified`.

**Acceptance**
- Each verification round‑trip < 5s; failure messages contain server error code + hint.

---

### Step 3 – Launch Configuration
- **Total supply:** fixed 1,000,000,000 (display only)
- **Initial market cap:** display value computed from bonding‑curve virtual reserves (explain tooltip: *“non‑zero due to virtual reserves”*).
- **Creator allocation (optional):** numeric % input 0–20 (server‑validated); info text about buying remaining on curve.
- **Early‑buyer protections:** toggle shown (read‑only ON for MVP) + explainer modal.

**Acceptance**
- Input bounds enforced client + server; value > 20 rejected gracefully.

---

### Step 4 – Review & Launch
- Summary: name, symbol, media, utility status, initial MC, creator allocation, anti‑rug rules.
- Token Card preview (as on token page).
- Disclaimer: *“Launch is final and irreversible.”* Confirm checkbox.

**Acceptance**
- Clicking **Launch** calls `/token/create` and surfaces mint address + curve state on success.

---

## 2) Token Page

**Hero Section**
- Embedded media (image/video/YouTube/X/IPFS) with safe fallbacks.
- Utility badges: DNS / GitHub / x402 (link to proof views).

**Stats Bar**
- Price, Market Cap (price × 1B), Progress to $69k (Raydium/Jupiter migration).
- Creator Allocation badge (0–20%) + First‑10 buyers lock status.

**Tabs**
- **Overview:** recent trades, mini chart, description, links.
- **Holders:** bubble map for distribution.
- **AI Trading (stub):** UI to set automation rules; disabled until backend flag is true.

**Acceptance**
- Proof badges link to their verification detail views; market data updates ≤ 3s latency.

---

## 3) Backend (Hono/Express) – Endpoints & Contracts

> **Base:** Use existing **auto.fun** backend + Solana program. Adjust program config to: optional creator allocation, cap 20%, allow init without mandatory deposit.

### New/Updated REST

1. `POST /utility/verify/domain`
   - **Body:** `{ domain: string }`
   - **Response:** `{ status: 'pending'|'verified'|'failed', txt: string, checkedAt: string }`
   - **Notes:** Generate TXT value, store challenge, poll DNS; follow sRFC‑35 semantics.

2. `POST /utility/verify/github`
   - **Body:** `{ installationId: string, repoFullName: string }`
   - **Response:** `{ status, contributors: [{login, weight, commits, additions, deletions}] }`
   - **Notes:** GitHub App/OAuth; cache for 10m; store repo + snapshot.

3. `POST /utility/verify/x402`
   - **Body:** `{ endpoint: string }`
   - **Response:** `{ status, method: 'GET'|'POST', accepts: ['SOL','USDC'], meta?: object }`
   - **Notes:** Send request, expect 402 with payment hints; record schema.

4. `POST /upload`
   - **Body:** multipart/form‑data; accepts image/audio/video.
   - **Response:** `{ url: string, mediaType: string, size: number, previewUrl?: string }`
   - **Notes:** Virus scan; object storage + signed URLs; max 25MB.

5. `POST /token/create`
   - **Body:** `{ name, symbol, mediaUrl?, utility: {type, data}, creatorAllocationPct?: number }`
   - **Response:** `{ mint: string, curve: { address, price, virtualReserves }, txSig: string }`
   - **Notes:** Server calls on‑chain program; persists token + proofs.

6. `GET /token/:mint`
   - **Response:** `{ token, price, marketCap, progressTo69k, creatorAllocationPct, locks: { first10Enabled: true, until: ISODate } }`

7. **Market/State** (update existing):
   - `GET /token/:mint/holders`
   - `GET /token/:mint/trades`
   - `GET /token/:mint/proofs`

**Security**
- Auth: wallet signature for creator actions.
- Rate‑limit verification endpoints.
- Upload allow‑list MIME types.

---

## 4) Solana Program (auto.fun fork) – Changes

**Parameters**
- `TOTAL_SUPPLY = 1_000_000_000`
- `CREATOR_CAP = 20%`
- `EARLY_BUYERS = 10`
- `LOCK_WINDOW = 6h`
- Virtual reserves unchanged; migration threshold `$69k`.

**Logic**
1. **Init**: allow curve init without deposit. Record optional `creator_cap_pct` (≤ 20).
2. **Buy**: track creator purchases; reject if aggregate purchased_by_creator > cap.
3. **First‑10 Buyers Lock**:
   - Keep set of first `N` distinct buyer pubkeys with quantities + timestamps.
   - During `sell`, compute allowed amount = max(0, 50% of purchased amount within 6h window – already_sold_within_window).
   - Reject excess.
4. **Events**: emit `BuyerRegistered`, `BuyerSellLocked`, `CreatorCapExceeded`.

**State Additions**
- `creator_purchased: u64`
- `first10: [BuyerLock; 10]` where `BuyerLock { key: Pubkey, purchased: u64, sold_within_window: u64, first_buy_ts: i64 }`

**Tests**
- Unit: cap enforcement, lock math, migration unaffected.
- E2E: creator tries 21%; early buyer attempts >50% within 6h; unlock after 6h.

---

## 5) Data Model (DB)

```sql
-- tokens
(id uuid pk, mint text uniq, name text, symbol text, media_url text, creator_allocation_pct numeric, created_at timestamptz)

-- proofs
(id uuid pk, token_id fk, type text check in('ai_agent','github','content','domain','x402'),
 status text, data jsonb, verified_at timestamptz)

-- github_contributors (snapshot)
(id uuid pk, token_id fk, login text, weight numeric, commits int, additions int, deletions int)

-- locks
(id uuid pk, token_id fk, buyer text, purchased numeric, sold_within_window numeric, first_buy_ts timestamptz)
```

---

## 6) Frontend Integration (Next.js/React)

**Pages/Routes**
- `/create` → 4‑step wizard
- `/token/[mint]` → token page with tabs

**Component Map**
- Wizard: `DetailsStep` • `UtilityStep` • `ConfigStep` • `ReviewStep`
- Shared: `MediaPicker` • `ProofBadge` • `ProgressTo69k` • `CreatorAllocationInput` • `ExplainTooltip`
- Token: `MediaEmbed`, `StatsBar`, `BubbleHolders`, `TradesList`, `ProofsPanel`

**State**
- Zustand/Redux slice: `createFlow` (form data + proof statuses)
- SWR hooks for `/token/*` endpoints with revalidateInterval 3s

**Edge Cases**
- Broken media → fallback poster; CORS for YouTube/X embeds.
- Wallet disconnect during create → resumable draft in localStorage.

---

## 7) Copy & Explainers (MVP‑ready)
- **Virtual Reserves:** “Initial market cap is non‑zero because the curve starts with *virtual* liquidity to reduce volatility.”
- **Anti‑rug:** “First 10 buyers can only sell up to 50% of their holdings for the first 6 hours.”
- **Creator Allocation:** “Optional, capped at 20% of supply. Anything else must be bought on the curve.”

---

## 8) Delivery Plan (2–3 sprints)

**Sprint 1 – Wizard + Proofs**
- Build Steps 1–3 UI + validations.
- Implement `/upload`, `/utility/verify/*` endpoints.
- Connect GitHub OAuth/App + repo picker.
- Domain TXT issuance + polling.

**Sprint 2 – Token Create + Program Changes**
- Implement `/token/create` and hook to Solana program.
- Modify program: cap + first‑10 sell locks + init without deposit.
- Token page: media embed, stats bar, progress to $69k.

**Hardening & QA**
- E2E tests, program unit tests, load test verification endpoints, security review.

---

## 9) Acceptance Checklist
- [ ] Wizard prevents launch without *verified* utility.
- [ ] Creator allocation is optional, server‑enforced ≤ 20%.
- [ ] First‑10 buyer lock enforced on‑chain; UI displays status.
- [ ] Token page embeds media and shows all badges.
- [ ] Market cap shown as `price × 1B` with virtual reserves explainer.
- [ ] Migration progress bar shows distance to $69k.

---

## 10) Risks & Mitigations
- **GitHub rate limits** → caching + app installation flow.
- **DNS propagation delays** → surface pending state + retry.
- **x402 variance** → permissive validator; capture schema for iterations.
- **Front‑run on creator cap** → enforce on‑chain, not just server.
- **Media abuse** → MIME/type allowlist, AV scan, thumbnailing.

---

## 11) Dev Notes for `auto.fun-develop.zip`
- Reuse: bonding‑curve, virtual reserves, 1B supply, $69k migration.
- Change: remove mandatory creator buy; add cap enforcement + buyer lock structs; expose curve state for UI (price, virtual reserves, progress).
- Keep existing GraphQL/REST shapes where possible; add new fields rather than breaking.

---

### Ready‑to‑Build: what to implement first
1) `MediaPicker` + `/upload`
2) Proof flows + badges
3) `/token/create` → on‑chain call
4) Program changes (cap + locks)
5) Token page stats + embeds

