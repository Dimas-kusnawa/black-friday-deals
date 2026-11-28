# Site concepts — drafted before building, 28 Nov 2026

Three concepts, judged head-to-head the way the bounty judge would
(most important first: working finder visible in screenshots; real checked
deals; usefulness; look; speed/structure).

## Concept A — "Price-first dense grid" (CHOSEN)
- 3-column card grid, each card: product, store, big sale price, struck-through
  usual price, % badge, verdict pill + one-line evidence, store link, check
  time + source.
- Top bar: search box + category chips + store select + min-discount select
  + sort select (Best deals first / Biggest % / Lowest price).
- Default sort puts NEW LOW verdicts first, so the best deals are on screen
  without scrolling. Result count line ("Showing 22 of 23 deals").
- Verdict colours: green NEW LOW, blue STRONG PRICE, grey ROUTINE, red
  INFLATED (none in this set — no invented inflated deal; ROUTINE is the
  honest floor here).
- Judge view: cover screenshot is dense with prices, discounts and verdicts;
  filter bar visibly working; phone layout single column. Small first load:
  4 tiny files, no framework.

## Concept B — "Verdict leaderboard"
- Deals grouped under tier headings (NEW LOW first, then STRONG, then
  ROUTINE), each deal a compact table row.
- Strength: sorting by verdict is the story; a shopper sees the best first.
- Weakness vs A: rows are text-heavy and thin, so a shrunk screenshot shows
  fewer readable prices per pixel; the filter bar sits below the fold on
  phones; grouping duplicates the sort control. Loses criterion 1 (density
  in screenshots) and criterion 4 (look) to A.

## Concept C — "Store-by-store tabs + sortable table"
- One tab per store (Amazon / Best Buy / Walmart / Target), deals in a
  sortable table inside the active tab.
- Strength: comparing the same product across stores is natural.
- Weakness vs A: only one store's deals are visible at a time, so the cover
  screenshot shows ~6 deals instead of ~20; tables crush badly at phone
  width and when the judge's contact sheet shrinks them; filters live inside
  tabs and are not visibly working in one shot. Loses criterion 1 badly.

## Verdict
Build A. It wins on the criterion that decides first (a working finder shown
in screenshots), keeps every deal's price/verdict/evidence on one card, and
stays the smallest and fastest (criterion 5). B's tier idea survives inside
A as the default "Best deals first" sort.
