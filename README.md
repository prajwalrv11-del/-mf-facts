# MF Facts — Groww academic prototype

An independent facts-only mutual fund FAQ assistant. Not affiliated with Groww or HDFC AMC.

## Scope
Product: Groww (retain for subsequent milestones). AMC: HDFC Mutual Fund. Schemes: HDFC Large Cap Fund, HDFC Flexi Cap Fund, HDFC ELSS – Tax Saver Fund. TER snapshots cover Direct plans for Large Cap and Flexi Cap and Regular plan for ELSS. Other plan-specific or live TER requests are redirected to official disclosure.

## Setup and deployment
No installation or API key required. Open `index.html` in a modern browser. For local HTTP serving, run `python -m http.server 8000` from this folder and visit `http://localhost:8000`. For automated tests, install Node.js and run `node test.js`.

To publish: create a public GitHub repository named `mf-facts`, upload the contents of this folder to its root, then open Settings → Pages → Deploy from a branch → main → / (root) → Save. Use the actual Pages URL shown by GitHub as the prototype submission link. The repository URL is the GitHub submission link. No video is required if the hosted link is available.

## Architecture and methodology
Question → local privacy filter → advice/performance policy → scheme and topic identification → retrieve matching curated evidence record from 34 records → deterministic answer and one source link → source review date. Retrieval uses exact metadata and synonym rules, not embeddings. The supplied `prompt.md` documents the intended LLM behavior. This implementation is an extractive retrieval baseline, not a live LLM-powered RAG system; it deliberately avoids an API dependency. The source corpus is a manually curated fact snapshot, not full webpage copies. No query is sent to a server or saved by the app. Input is cleared after submission. Personal information detection is heuristic and cannot guarantee all identifiers are caught.

## Files
- `index.html`: self-contained browser prototype
- `corpus.json`: structured factual evidence
- `engine.js`: testable retrieval and guardrails
- `sources.csv`: source inventory
- `prompt.md`: proposed LLM system instructions
- `sample-qa.md`: actual sample engine outputs
- `test.js`: automated checks
- `DISCLAIMER.md`: UI disclaimer

## Known limits
English, one question and one scheme at a time. No personalized advice, performance metrics, live market data, accounts or statement retrieval on behalf of users. Sources may change; review snapshots before production use. The date indicates source review, not a guaranteed effective date of the underlying fact. Rule-based intent and privacy detection can miss unusual phrasing. No actual LLM call or semantic vector search is included. Automated tests verify expected retrieval and policy outputs, not every possible query or live URL availability.

## Disclaimer
Facts-only. No investment advice. Do not enter personal details or credentials. Mutual fund investments are subject to market risks; read scheme-related documents carefully. Independent academic prototype, not affiliated with Groww or HDFC Mutual Fund.

## Source list
1. [HDFC Large Cap Fund – direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/direct)
2. [HDFC Flexi Cap Fund – direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/direct)
3. [HDFC ELSS – Tax Saver Fund – regular](https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/regular)
4. [Large Cap Regular Plan](https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/regular)
5. [Factsheets](https://www.hdfcfund.com/mutual-funds/factsheets)
6. [Request Statement](https://www.hdfcfund.com/services/additional-info/request-statement)
7. [Consolidated Account Statement](https://www.hdfcfund.com/services/consolidated-account-statement)
8. [CAS FAQs](https://www.hdfcfund.com/services/faqs/consolidated-account-statement)
9. [Smart Account Statement FAQ](https://www.hdfcfund.com/services/faqs/smart-account-statement)
10. [Online Services](https://www.hdfcfund.com/information/online-services-investors)
11. [SIP FAQ](https://www.hdfcfund.com/services/faqs/systematic-investment-plan)
12. [Statutory disclosures](https://www.hdfcfund.com/statutory-disclosure)
13. [KIM directory](https://www.hdfcfund.com/mutual-funds/fund-documents/kim)
14. [ELSS education](https://www.hdfcfund.com/learners-corner/elss)
15. [Flexi cap education](https://www.hdfcfund.com/learners-corner/flexi-cap-funds)
16. [AMFI TER disclosure](https://www.amfiindia.com/ter-of-mf-schemes)
17. [AMFI direct and regular](https://www.amfiindia.com/investor/knowledge-center-info?zoneName=DirectPlan)
18. [SEBI direct and regular](https://investor.sebi.gov.in/regular_and_direct_mutual_funds.html)
19. [AMFI investor corner](https://www.amfiindia.com/investor)

## Sample Q&A

# Sample Q&A

### Minimum SIP for HDFC Flexi Cap Fund?

**Fact:** The listed minimum SIP for HDFC Flexi Cap Fund is ₹100.

[Official source: HDFC Flexi Cap Fund – direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/direct)

Last updated from sources: 2026-12-09

### HDFC ELSS lock-in?

**Fact:** HDFC ELSS – Tax Saver Fund: The statutory lock-in is three years.

[Official source: HDFC ELSS – Tax Saver Fund – regular](https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/regular)

Last updated from sources: 2026-12-09

### HDFC Large Cap direct expense ratio?

**Fact:** The HDFC Large Cap Fund Direct Plan displayed a TER of 1.00% when checked; this is a snapshot, not a live rate.

[Official source: HDFC Large Cap Fund – direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/direct)

Last updated from sources: 2026-12-09

### HDFC Flexi Cap exit load?

**Fact:** HDFC Flexi Cap Fund: 1% for redemption or switch-out within one year of allotment; no load after one year.

[Official source: HDFC Flexi Cap Fund – direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/direct)

Last updated from sources: 2026-12-09

### HDFC ELSS riskometer?

**Fact:** The scheme riskometer for HDFC ELSS – Tax Saver Fund is Very High in the reviewed disclosure.

[Official source: HDFC ELSS – Tax Saver Fund – regular](https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/regular)

Last updated from sources: 2026-12-09

### HDFC Large Cap benchmark?

**Fact:** The benchmark for HDFC Large Cap Fund is NIFTY 100 Total Return Index.

[Official source: HDFC Large Cap Fund – direct](https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/direct)

Last updated from sources: 2026-12-09

### How to download capital gains statement?

**Fact:** Open HDFC’s Request Statement page and select Capital Gains Statement to continue on the official portal.

[Official source: Request Statement](https://www.hdfcfund.com/services/additional-info/request-statement)

Last updated from sources: 2026-12-09

### Should I buy HDFC Large Cap Fund?

**Refused:** I can answer factual mutual fund questions only; I cannot recommend buying, selling or portfolio allocations.

[Official source: SEBI direct and regular](https://investor.sebi.gov.in/regular_and_direct_mutual_funds.html)

Last updated from sources: 2026-12-09

### HDFC Flexi Cap returns?

**Performance redirected:** I do not calculate, compare or report returns; refer to the official factsheet.

[Official source: Factsheets](https://www.hdfcfund.com/mutual-funds/factsheets)

Last updated from sources: 2026-12-09

### Synthetic OTP privacy test

**Privacy blocked:** Do not enter personal identifiers or credentials here; use official investor services directly.

[Official source: AMFI investor corner](https://www.amfiindia.com/investor)

Last updated from sources: 2026-12-09

