# Cold Start Retrospective — IDA

*Forensic reconstruction of the IDA cold start, 19 Jun – 13 Aug 2026. Built from session logs, git history and file metadata — not from memory. Written 13 Aug 2026.*

---

## Why this exists

Naman's question: *"It cost me three weeks. To what extent is that normal? Can I make this faster?"*

The three weeks was a felt estimate. The record says something different, and the difference is the finding.

---

## 1. The timeline, from evidence

| Date | Evidence | What happened |
|---|---|---|
| 19 Jun | Session `Ecosystem Mapper -> Skill + Edu` | Education/ecosystem thinking begins |
| 23 Jun | Session `StratCon's Perspective of Ecosystem Consulting` | Ecosystem framing |
| **29 Jun** | Sessions `Reservation Price Calculator`, `Don Draper` | **IDA work starts.** Pricing floor, positioning |
| 30 Jun | Session `JD creator` | Team structure |
| 2 Jul | Session `Systems thinking coach` | AI Thinking Folder established |
| 7–8 Jul | 2 sessions, `Ecosystem Thinking` (Desktop) | India-AI-2040 zoom-out |
| 8 Jul | Session `Purple Fabric market sizing strategy` | Market sizing |
| 9 Jul | Session `Ethnography Planner` | Research design |
| **9 Jul → 11 Aug** | **Zero sessions in any IDA directory** | **33-day gap** |
| *(in the gap)* | 9 sessions in Content Planning / Obsidian / Lead Gen | Attention elsewhere |
| 6 Aug | `01 IDA context.md` "last updated" | Hitesh meeting, mandate confirmed |
| 11 Aug | Session `McKinsey strategy framework (fork)` | Work resumes |
| 12 Aug 12:41 | `git` initial commit | Docs 01–04, ecosystem folder, revenue map |
| 12 Aug 12:56–14:46 | Matrix **v1** docProps (35 ideas, unscored) | **1h50m** |
| 13 Aug 10:49–16:59 | Matrix **v2** docProps, `03 - Working Docs` (68 ideas, scored, bundled) | **6h10m** |
| 13 Aug 13:19 | Session `Ultrathink planning framework` | **Father's email drafted. Pramath first named** |
| 13 Aug 17:00 | `Executive Summary.pptx`, `Revised GTM.pdf`, `Working Doc.pptx` | Deck built |
| 13 Aug 17:57 | `05 Pramath Call - Rehearsal Guide.md` | Rehearsal guide |

**Caveats.** Session records show *last activity*, not start or duration — "distinct working days" is a lower bound and hours cannot be derived from them. The two matrix files carry real internal timestamps, so those durations are solid. Work outside Claude (calls, reading, Notion) is invisible; the 6 Aug Hitesh meeting appears in no log. The 33-day gap is robust regardless: zero sessions in *any* IDA directory while nine ran elsewhere.

---

## 2. The three baseline numbers

### Days-to-first-external-correction: **46+, still running**
29 Jun → 13 Aug. The father's email was drafted on day 46. No person outside his own head has yet corrected a specific claim.

Everything that email needed — that he runs the education vertical, a countable number of bets, his father's relationship — **existed by 8 July.**

### Decision-changing day ratio: **~6 of 9 ≈ 67%** — strong
Pricing floor, team structure, market sizing, research design, bundles, outreach + rehearsal each changed a subsequent decision. The 7–8 Jul India-2040 zoom-out and the 2 Jul framing session changed how he *talks*, not what he *does*. Real assets, wrong week.

### Check rate: **0 of 4** — the actual failure
1. "London Business School" vs "London School of Business" — flagged unresolved in his own `CLAUDE.md`
2. LBS status: "hasn't begun yet" (`01:24`) vs "tenant created, training underway" (`01:74`)
3. ₹2,000/user/month → ₹4.8cr/yr from one institution
4. Admissions-cycle dates — absent from all eight documents

---

## 3. The deletion test — run, and it falsified the hypothesis

**The hypothesis under test:** that bundle structure stabilises around 25 ideas, and ideas 26–68 bought confidence rather than structure.

**Result: false, decisively.**

| | |
|---|---|
| Bundles surviving if only ideas 1–25 are kept | **14 of 23** |
| Pack ANCHORS lost | **9**, including 7 of the 13 ranked packs |
| Anchor of the **#1-ranked pack** (Admissions) — *AI Offer-to-Joining Converter* | **idea #63 of 68** |

Other anchors lost: Centre of Excellence (#57), Global Pack (#58), CSR Pack (#68), Cost & Risk (#47), Entry Wedge (#46), Integrity Governor (#40), Student Success (#35).

**The single most valuable output of the entire exercise is idea number 63.** It is the one thing carried into the Pramath opener — *"the largest countable loss I can find happens between the offer letter and the first day of class"* — and the one named product at a named price: *"under a lakh a month, live in thirty days."* Stopping at 25 loses it.

**Why the anchors came late.** The first ~25 ideas are the consensus set — the obvious ones, largely identical to the 35-row v1. The anchors emerged *after* the taxonomy existed, when the question shifted from "what could AI do" to "what is the anchor for this pack." v2 also added a fourth L1 category (Cost & Risk) and a fifth capability pillar (Create). **In generative work the marginal value of idea N is not monotonically decreasing.** The tail is where the non-obvious lives, because the obvious crowds out the search early.

**What this costs the original diagnosis.** "Build to 25, not 84" was wrong and would have destroyed the best asset here. The over-build critique is withdrawn. So is the framework-addiction read: the matrix states its ranking criteria before applying them, records why one criterion replaced another (*"WHY BLEED REPLACED DEADLINE"*), carries three Y/N buyer tests and a VERDICT column, and has a Cheque Test sheet. That is disciplined selection, not collection.

---

## 4. What the record overturns

**He is much faster than he thinks.** Both matrix versions together cost **~8 hours across two days**. The full corpus — eight documents, four ecosystem papers, a React revenue map, a 68-idea scored and bundled matrix, a research design, a deck and a call script — was built in **three working days** (11–13 Aug).

**And slower than he thinks.** Elapsed is 46 days, not three weeks. Both his numbers were wrong, in opposite directions.

**"Two months" in the rehearsal guide is accurate — leave it.** From the 19 Jun education work, 13 Aug is eight weeks. *(Supersedes an earlier note recommending "three weeks"; that was based on the felt estimate.)*

**Contact was not gated on the matrix.** The email was drafted at 13:19 while v2 was still being built (10:49–16:59). On the day he worked on outreach, he interleaved it correctly. **The gate was the 33-day gap, not the analysis.**

---

## 5. The diagnosis

> Thinking quality **high** (67%). Output rate **high** (8 hours for the matrix). Verification rate **zero** (0/4). Contact latency **46 days**.

The bottleneck was never depth, idea count, or frameworks. Compressing the analysis from three days to two saves one day. **Removing the gap saves thirty-three.**

The correct instruction is not *think less*. It is: **generate wide, contact narrow, and never let the wide artifact gate the narrow one.** The 68-idea matrix is the internal asset and it earned its keep. The 13 bets are the contact artifact. Both were right. What was wrong was that 46 days passed before the second one moved.

---

## 6. What this predicts about the next cold start

Outbound fired inside the first working day. Load-bearing claims checked before the map is drawn. No 30-day gap between the analysis and the conversation it was built for.

**The falsification:** if days-to-first-external-correction does not drop well below 46 on the next run, the protocol is decoration. Say so and stop.

---

## 7. Still open

- [ ] Was the father's email actually sent, and on what date? Closes the 46-day number.
- [ ] The four unverified claims in §2. Roughly 30 minutes for all four.
