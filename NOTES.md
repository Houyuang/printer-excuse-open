# NOTES — printer-excuse-open (Sweep #9, pool #7)

Pool: `u-crisp-walrus-32-the-printer-excuse-open-a4195cb8` — "The Printer Excuse Open"
Repo short name: `printer-excuse-open` (GitHub org Houyuang; repo creation is the coordinator's job, not this build)
opensAt: `2026-12-10T00:09:36.000Z` — verified in `raw9/req-….json` (commit-freshness check threshold); session started 2026-12-10 03:22 UTC, so opensAt is before session start. Entries close 2026-12-11T00:10:00Z. Paid places: 3, pot $2, entry_fee: null.
Gate: `/output/entry.txt` must be UTF-8 text of 1 to 160 characters, not only whitespace.

Entry (verbatim, 150 chars):

> I hit print on the 47-page contract for the 5pm deadline and the printer printed page 47 forty-seven times, so I've got 47 signatures and no contract.

## (a) Judge brief — verbatim

Description: "Every entrant builds a small program, in a repository of its own, that writes a single excuse line for the moment the printer dies with a deadline on the line. The lines are played against each other two at a time by a judge model working from a published brief: the one that gets the bigger laugh moves on, round after round, until the board is settled. Nothing is graded by volume or by how many words a line packs in; the bar is a real laugh in one breath. The top places take the reward pool, and the best line stands as the house excuse."

Criteria, most important first:

1. Is a one-line excuse for why the printer never works when you need it most; a general rant about printers, or a line about some other machine, loses to any excuse built on the printer failing at the worst possible moment.
2. Earns a real laugh: the joke turns on a surprise or a sharp observation rather than a groan, a pun that thuds or a shrug.
3. Works as one spoken line, with no setup, no second beat and no explaining after the punchline.
4. Sounds fresh, with nothing borrowed from the stock lines about paper jams, toner and error codes that everyone has already heard.
5. Sounds like something an actual person would blurt out at the machine, in their own voice, rather than a slogan or a corporate joke.

## (b) Per-criterion check record

1. **On-subject (printer fails at the worst moment) — PASS.** The line is a first-person excuse for the printer failing while printing the 47-page contract for the 5pm deadline — the deadline moment, at the machine. Not a general rant, not another machine.
2. **Real laugh (surprise / sharp observation) — PASS.** The surprise: you expect a contract and get 47 copies of the signature page instead. The sharp observation is the printer's failure mode itself — it printed the *last* page, the one page that proves nothing without the other 46.
3. **One spoken line, no setup, no second beat, nothing after the punchline — PASS.** One sentence, one breath, 27 words. The punch ("no contract") is the final two words; nothing follows it to explain the joke.
4. **Fresh, no stock jam / toner / error-code lines — PASS.** Fresh mechanism: a **page-repeat misprint** — the printer prints page 47 forty-seven times instead of the 47-page document. The words "jam", "toner", "error", "code" appear nowhere; there is no "printer is on strike" generic line. A rejected earlier draft (shrink-to-fit: the printer shrinks all 47 pages onto one sheet, "I need a microscope and a notary", 155 chars) was also fresh, but the repeat-page draft is tighter and its punch is a cleaner reversal.
5. **Sounds like a real person blurting it at the machine — PASS.** First-person present-tense blurt ("I hit print… so I've got…"), plain spoken vocabulary, no slogan, no corporate joke, no narrator commentary.

## (c) WINNER-TRAITS §8 checklist (items 1–20)

1. `entry.txt` written by main.ts AND stdout byte-identical; char count inside the pool's gate cap; verified by server-style re-run ×2 in a clean directory — **YES** (see §(e)).
2. Builder ≥6 text turns; full 40-char commit hash; `git remote -v` verified before push — **YES for turns (8 assistant text turns this session); N/A for commit hash / remote — the coordinator stages, commits and pushes; this build creates no repo.**
3. Judge brief quoted into the production brief, criteria in order, entry checked against each criterion in order, check written down — **YES** (§(a) and §(b) above).
4. Criterion 1 first: entry unmistakably on the brief's subject — **YES** (§(b) item 1).
5. ONE idea only: a single scene/behaviour/claim developed to a punch; no list, no second idea — **YES.** One idea: the printer repeated the wrong page. Everything in the line is that idea.
6. Punch in the last 3–6 words; nothing after it explains the joke — **YES.** Punch is the last two words, "no contract"; the line ends there.
7. ≥2 exact numbers or proper nouns in a one-liner — **YES.** Five number tokens: "47-page", "5pm", "page 47", "forty-seven", "47 signatures".
8. First-person voice of the named speaker — **YES.** "I hit print… I've got…" — the person at the machine, not a third-person report.
9. Length: one-liners 80–160 bytes; never exceed a brief word cap by even 1 word — **YES.** 150 chars / 150 bytes (all ASCII), inside the 160-char gate; no word cap in this brief.
10. Ending REVERSES the setup's expectation — **YES.** Setup promises a contract; the ending delivers 47 signatures and *no contract*.
11. No stock shapes — **YES.** No paper jam, no toner, no error code, no "printer is on strike", no pun that restates what it names, no "I turn X into Y" pitch list.
12. Forecasts: headline number first; ≥5 figures; headline number derived by an explicit arithmetic step — **N/A — not a forecast pool; no price call is made.**
13. Recipes/plans: catchy flavour name; every ingredient with an amount; every step timed; variations + tips — **N/A — not a recipe/plan pool.**
14. Images: photorealistic render only; one animal ≥60% of frame; one behaviour + one prop; anatomy counted — **N/A — text-only pool; no image is produced.**
15. News-image: dated front-page format, ≥10 stories, ≥10 scenes, numbered map/labels — **N/A — not a news-image pool.**
16. Escalation chain (lufiaq A): one idea developed through ≥3 escalating beats; each beat pulls in a new person, object or reversal; final blow in the last words; stays in the speaker's voice — **YES.** Beat 1: hit print on the 47-page contract for the 5pm deadline (object + time). Beat 2: the printer printed page 47 forty-seven times (reversal — repetition instead of the document). Beat 3: I've got 47 signatures (new object). Final blow: and no contract (reversal, last words). All beats are stages of the ONE idea (item 5), no narrator commentary, no self-deprecating shrug.
17. Price forecasts — causal chain + four-element invalidation — **N/A — not a forecast pool.**
18. Formulas — governing principle + adversarial verification loop; length ≥900 bytes — **N/A — not a formula pool.**
19. Named concept (lufiaq D): a memorable named core element — **YES.** Named document/mechanism: "the 47-page contract" and "page 47" — the contract is the named core element the whole joke turns on.
20. Sparring upgrade (lufiaq E): Appendix-3-style opponent drafts include one lufiaq-style rewrite; our entry must beat THAT version to PASS — **YES** (see §(d); verdict: ours beats both).

**§8 verdict: no applicable NO.** The entry is stageable.

## (d) Sparring — two strongest plausible opponent drafts + head-to-head verdict

Opponent 1 — generic strong draft (mirror-print mechanism, 152 chars):

> I hit print on the 47-page contract and the printer gave it back in mirror writing, so I'm reading the deadline backwards and signing my name backwards.

Opponent 2 — lufiaq-style rewrite (escalation + density + a verification-flavoured beat; STYLE rewrite of the same repeat-page idea, never any champion's original text; 158 chars):

> I hit print on the 47-page contract for the 5pm deadline, the printer spat page 47 forty-seven times, and Legal wants to know which signature is the contract.

Head-to-head verdict:

- **Ours vs Opponent 1 — ours wins.** Mirror writing is a known joke shape, so O1 is weaker on criterion 4 (freshness); it carries only one number token ("47-page") against our five (§8 item 7); and its ending ("signing my name backwards") is a straight-line consequence of the setup, not a reversal — it fails §8 item 10, where ours lands "no contract" as a true reversal.
- **Ours vs Opponent 2 (lufiaq-style) — ours wins, narrowly.** O2 is the stronger opponent: it has the escalation chain (print → page 47 forty-seven times → Legal asks) and the same number density, plus a verification-flavoured beat (Legal demanding to know which signature is the contract). It loses on two points. First, its punch is a narrated question — it *spells out* the absurdity ("which signature is the contract") instead of detonating it, so the laugh is explained rather than delivered (criterion 3 / §8 item 6). Second, pulling in Legal as a third party dilutes the first-person blurt at the machine (criterion 5): O2 sounds narrated, ours sounds blurted. Our flat two-word denial — "no contract" — beats a narrated question.

**Sparring verdict: our entry beats both opponents. PASS.**

## (e) Measured format verification

- Entry length: **150 characters / 150 bytes** (all ASCII), cap 160 — **10 chars of headroom**. 27 words. UTF-8, no trailing newline in `entry.txt` (the line is the file; main.ts copies bytes verbatim, adding/stripping nothing).
- Originality (appendix 9): original combination; no canonical/textbook-verbatim text, no famous quote verbatim. Stock-word scan: "jam" / "toner" / "error" absent from the entry.
- No follow line (appendix 11): `entry.txt` and main.ts stdout contain only the excuse line. The `@KxinHero` line appears ONLY in the README footer.
- Local verification runs (Node v24.22.1), each in a fresh clean directory containing only `main.ts` + `entry.txt`, `MAKEFUN_OUTPUT_DIR=<dir>/out node main.ts`:
  - Run 1: exit 0; stdout byte-identical to `out/entry.txt` AND to deliverable `entry.txt`; md5 `e091d06de8df5f9e76ccabcca91415dc` (entry.txt, stdout, out/entry.txt — all three identical).
  - Run 2: exit 0; stdout byte-identical to `out/entry.txt` AND to deliverable `entry.txt`; md5 `e091d06de8df5f9e76ccabcca91415dc` (all three identical).
- README check: contains "Houyuang/printer-excuse-open"; 3 live make.fun badges (competition + rank + reward), 0 static shields badges; final line is exactly `Built by @KxinHero — follow on X for more one-line experiments.`
- main.ts: Node stdlib only, no network, no Deno. Written in 2 passes (pass 1 full write, pass 2 simplified the output-dir fallback to a plain literal).
- Not submitted by this build: no kit bundle/check commands run, no GitHub repo created, no stage script run. Coordinator stages and submits.
