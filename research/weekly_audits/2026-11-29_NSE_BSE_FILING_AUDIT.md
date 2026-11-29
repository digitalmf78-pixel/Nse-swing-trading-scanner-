# Weekly NSE/BSE Financial Filing Audit — 2026-11-29

**Project:** Google AI Studio NSE Swing Trading Scanner  
**Branch:** `research/free-fundamental-sources`  
**Scope:** The 20-company fundamental pilot only. This is not the ECMS project.  
**Latest period reviewed:** FY 2026-27 Q2 (quarter ended 2026-09-30) and H1 (2026-04-01 to 2026-09-30).  
**Pilot status:** **NOT COMPLETE.** This report is a source-discovery and document-level validation checkpoint, not a completed 20-company XBRL pilot.

## 1. Executive result

- Current-period official NSE iXBRL filing pages were located for **18 of the 20 target issuers**.
- For **Maruti Suzuki**, the current Q2/H1 standalone and consolidated results PDF was retrieved from the issuer's official website; a current-period NSE Integrated Filing–Financial iXBRL page/raw XBRL archive was not located in this run.
- For **Tata Motors**, the historical Tata Motors issuer is now **Tata Motors Passenger Vehicles Limited (TMPV)**. Its current Q2/H1 results, standalone audit report and consolidated limited-review report were retrieved from an NSE-hosted outcome PDF. The current **TMCV** issuer is a separate commercial-vehicle company and was not substituted for TMPV.
- Current period, basis, audit status and statement units are visible in the retrieved documents. The relevant consolidated statements are preferred; standalone results are used only where the consolidated equivalent was unavailable and are labelled.
- The NSE symbol-filtered filing-list metadata needed to confirm each row's **Original/Revision** type and exact **broadcast timestamp** was not retrievable through this audit interface. Archive filename tokens are recorded as document identifiers only; they are **not** treated as verified broadcast timestamps.
- Raw XBRL archive bytes were not retrieved. Therefore no SHA-256 document hashes, XBRL QName mappings or contextRef mappings are claimed.
- BSE's official financial-results entry point was checked, but no company-specific BSE results attachment could be retrieved through this access path. Consequently, no BSE/NSE mismatch can be ruled in or out.

### Metric status totals (20 companies × 7 metrics = 140 cells)

| Status | Count |
|---|---:|
| VERIFIED | 7 |
| PARTIAL | 94 |
| MISSING | 14 |
| NOT_APPLICABLE | 25 |
| STALE | 0 |
| MISMATCH | 0 |

**Interpretation:** VERIFIED means the metric value or calculation was checked against a complete official statement with a traceable period, basis, unit and (where calculated) formula inputs. For Maruti and TMPV this is document/PDF-level verification, not XBRL-QName verification. PARTIAL means an official filing or statement row exists, but at least one required item—raw XBRL QName/context, revision lineage, comparable prior period, formula policy, or exchange cross-check—remains unverified. MISSING means the current filing's relevant reported ratio field was blank or no suitable current metric evidence was located. NOT_APPLICABLE means the generic industrial metric is deliberately not applied to a bank, NBFC or insurer pending an approved sector-specific definition.

## 2. Current filing register

All 18 NSE iXBRL pages below identify the reporting quarter as Q2 FY 2026-27. The financial-results table uses **01-07-2026 to 30-09-2026** for the quarter and **01-04-2026 to 30-09-2026** for YTD/H1. Their financial-results tables are in **INR Lakhs** unless otherwise stated. The archive ID and filename suffix are retained as document identity; the suffix is not independently confirmed as broadcast time.

| Target issuer | NSE symbol / ISIN | Board approval date | Basis and audit status in selected document | Official document / identity |
|---|---|---|---|---|
| Reliance Industries | RELIANCE / INE002A01018 | 2026-10-30 | Consolidated; unaudited Q2 and H1 | [NSE iXBRL — ID 207709, token 30102026213255](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_207709_30102026213255_iXBRL_WEB.html) |
| Tata Consultancy Services | TCS / INE467B01029 | 2026-10-08 | Consolidated; audited Q2 and H1 | [NSE iXBRL — ID 200121, token 08102026220810](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_200121_08102026220810_iXBRL_WEB.html) |
| Infosys | INFY / INE009A01021 | 2026-10-23 | Consolidated; audited Q2 and H1 | [NSE iXBRL — ID 203729, token 23102026202117](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_203729_23102026202117_iXBRL_WEB.html) |
| HDFC Bank | HDFCBANK / INE040A01034 | 2026-10-17 (11:00 board start shown) | Consolidated banking filing; unaudited Q2 and H1 | [NSE Banking iXBRL — ID 202132, token 17102026174812](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_BANKING_202132_17102026174812_iXBRL_WEB.html) |
| ICICI Bank | ICICIBANK / INE090A01021 | 2026-10-17 (09:40 board start shown) | Consolidated banking filing; unaudited Q2 and H1 | [NSE Banking iXBRL — ID 202124, token 17102026172843](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_BANKING_202124_17102026172843_iXBRL_WEB.html) |
| State Bank of India | SBIN / INE062A01020 | 2026-11-03 (10:00 board start shown) | Consolidated banking filing; unaudited Q2 and H1 | [NSE Banking iXBRL — ID 208686, token 03112026152317](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_BANKING_208686_03112026152317_iXBRL_WEB.html) |
| ITC | ITC / INE154A01025 | 2026-11-02 (14:45 board start shown) | Consolidated; unaudited Q2 and H1 | [NSE iXBRL — ID 208371, token 02112026185559](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_208371_02112026185559_iXBRL_WEB.html) |
| Hindustan Unilever | HINDUNILVR / INE030A01027 | 2026-10-28 | Consolidated; unaudited Q2 and H1 | [NSE iXBRL — ID 205798, token 28102026192449](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_205798_28102026192449_iXBRL_WEB.html) |
| Larsen & Toubro | LT / INE018A01030 | 2026-10-27 (14:00 board start shown) | Consolidated; unaudited Q2 and H1 | [NSE iXBRL — ID 205120, token 27102026201332](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_205120_27102026201332_iXBRL_WEB.html) |
| Tata Motors (legacy issuer) | TMPV / INE155A01022 | 2026-11-13 (board 10:30–15:45) | Consolidated; unaudited with limited review. Standalone results in the same document are audited and are not mixed into consolidated metrics. | [NSE-hosted outcome + full results PDF — ID TATAMOTORSSJS_13112026161123](https://nsearchives.nseindia.com/corporate/TATAMOTORSSJS_13112026161123_NSEBSEOutcome.pdf); [NSE prior-intimation identity](https://nsearchives.nseindia.com/corporate/ixbrl/PRIOR_INTIMATION_211_20261023_201444406_WEB.html) |
| Maruti Suzuki | MARUTI / INE585B01010 | 2026-10-27 | Consolidated and standalone; unaudited Q2 and H1, with limited-review report | [Official issuer results PDF](https://www.marutisuzuki.com/content/dam/arena-eds/corporate/pdf/company-reports/2026-2027/unaudited-financial-results-for-the-quarter-ended-30th-september-2026.pdf). Current Q2 NSE Integrated Filing iXBRL/raw XBRL row not located in this run. |
| Sun Pharmaceutical | SUNPHARMA / INE044A01036 | 2026-10-30 | Consolidated; unaudited Q2 and H1 | [NSE iXBRL — ID 207587, token 30102026193426](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_207587_30102026193426_iXBRL_WEB.html) |
| Dr. Reddy's Laboratories | DRREDDY / INE089A01031 | 2026-10-23 | Consolidated; unaudited Q2 and H1 | [NSE iXBRL — ID 203655, token 23102026184928](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_203655_23102026184928_iXBRL_WEB.html) |
| NTPC | NTPC / INE733E01010 | 2026-10-31 (12:10 board start shown) | Consolidated; unaudited Q2 and H1 | [NSE iXBRL — ID 207855, token 31102026162616](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_207855_31102026162616_iXBRL_WEB.html) |
| Power Grid Corporation | POWERGRID / INE752E01010 | 2026-11-01 | Consolidated; unaudited Q2 and H1 | [NSE iXBRL — ID 208052, token 01112026210929](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_208052_01112026210929_iXBRL_WEB.html) |
| Tata Steel | TATASTEEL / INE081A01020 | 2026-11-07 (09:00–12:00 board meeting shown) | Consolidated; unaudited Q2 and H1 | [NSE consolidated iXBRL — ID 211791, token 07112026173333](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_211791_07112026173333_iXBRL_WEB.html). A separate standalone filing, ID 211856 (token 08112026034050), is [here](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_211856_08112026034050_iXBRL_WEB.html); it is a different basis/audit-status record, not evidence of a revision. |
| JSW Steel | JSWSTEEL / INE019A01038 | 2026-10-23 | Consolidated; unaudited Q2 and H1 | [NSE iXBRL — ID 203608, token 23102026181031](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_203608_23102026181031_iXBRL_WEB.html) |
| Bharti Airtel | BHARTIARTL / INE397D01024 | 2026-11-05 | Consolidated; audited Q2 and H1 as stated in the retrieved iXBRL page | [NSE iXBRL — ID 210669, token 05112026193328](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_210669_05112026193328_iXBRL_WEB.html) |
| Bajaj Finance | BAJFINANCE / INE296A01032 | 2026-10-19 (16:15 board start shown) | Consolidated NBFC filing; unaudited Q2 and H1 | [NSE NBFC iXBRL — ID 202442, token 19102026195918](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_NBFC_INDAS_202442_19102026195918_iXBRL_WEB.html) |
| HDFC Life | HDFCLIFE / INE795G01014 | 2026-10-15 | Consolidated life-insurance filing; unaudited Q2 and H1 | [NSE LI iXBRL — ID 201567, token 15102026192721](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_LI_201567_15102026192721_iXBRL_WEB.html) |

### Issuer identity caution — Tata Motors

The 2026-11-13 NSE-hosted outcome identifies **Tata Motors Passenger Vehicles Limited (formerly Tata Motors Limited)**. The current NSE symbol/ISIN for that continuing historical issuer is **TMPV / INE155A01022**. A separate NSE page identifies **Tata Motors Limited, TMCV / INE1TAE01010**, with a Commercial Vehicle segment. That TMCV page is [here](https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_203495_23102026161239_iXBRL_WEB.html) and is **not** substituted for the requested legacy Tata Motors issuer.

## 3. Verified document-level calculations

### Maruti Suzuki — consolidated, INR million

The official issuer PDF provides current Q2, prior-year Q2, current H1 and prior-year H1 columns on the same consolidated basis.

- **Q2 Revenue Growth:** (533,555 − 423,442) / 423,442 × 100 = **+26.00%**.
- **Q2 Profit Growth (profit for period):** (24,661 − 33,490) / 33,490 × 100 = **−26.36%**.
- **H1 Revenue Growth:** (1,058,253 − 809,494) / 809,494 × 100 = **+30.73%**.
- **H1 Profit Growth:** (59,130 − 71,414) / 71,414 × 100 = **−17.20%**.
- **H1 Operating Cash Flow:** direct reported “Net cash generated from operating activities” = **55,190** (INR million), versus **49,709** (INR million) for H1 FY 2025-26. No FCF substitution was made.

The PDF is dated 2026-10-27 and includes both consolidated and standalone statements. The standalone comparative figures are stated to have been restated for the Suzuki Motor Gujarat amalgamation; the note says the scheme had no impact on consolidated results. The above calculations use consolidated figures only.

### Tata Motors Passenger Vehicles — consolidated, ₹ crore

The 2026-11-13 NSE-hosted outcome PDF contains the full consolidated unaudited results, limited-review report, balance sheet, cash-flow statement and Regulation 52(4) ratios.

- **Q2 Revenue Growth:** (96,920 − 72,349) / 72,349 × 100 = **+33.96%**.
- **H1 Revenue Growth:** (192,719 − 160,026) / 160,026 × 100 = **+20.43%**.
- **Profit Growth:** current continuing-operations profit after tax is **−5,451** versus **−6,368** (₹ crore) in Q2 FY 2025-26. The prior base is negative and the group also has discontinued-operation comparatives; a conventional percentage growth rate is therefore **not** published by this audit. Keep the metric PARTIAL until the profit definition and negative-base treatment are approved.
- **Consolidated Debt/Equity:** **0.76x** for Q2 and H1, with formula Total Debt / Equity stated in the results.
- **Consolidated Interest Service Coverage:** **1.30x** for Q2 and **1.81x** for H1; the statement supplies the numerator/denominator definition.
- **H1 Operating Cash Flow:** direct reported “Net cash from/(used in) operating activities” = **₹5,135 crore**, versus **−₹1,826 crore** in H1 FY 2025-26.

The same PDF contains standalone figures and ratios that differ materially from consolidated values (for example, standalone D/E 0.10x versus consolidated 0.76x). Only consolidated figures above are used for the preferred basis.

## 4. Reported D/E and Interest Service Coverage values found in NSE consolidated iXBRL pages

These are **directly reported ratios**, not calculations performed by this audit. Ratios are unitless (times). Q2 and H1 values are kept in their respective columns.

| Company | Debt/Equity | Interest Service Coverage | Evidence status |
|---|---:|---:|---|
| Reliance Industries | 0.4100x (Q2 and H1) | 5.5500x Q2; 5.1200x H1 | PARTIAL |
| Larsen & Toubro | 1.0200x (Q2 and H1) | 14.3700x Q2; 12.8000x H1 | PARTIAL |
| NTPC | 1.2900x (Q2 and H1) | 4.1000x Q2; 4.3200x H1 | PARTIAL |
| Power Grid | 1.4200x (Q2 and H1) | 4.2500x Q2; 4.2900x H1 | PARTIAL |
| Tata Steel | 0.8600x Q2; 0.8700x H1 | 4.6000x Q2; 4.5700x H1 | PARTIAL |
| JSW Steel | 0.5800x (Q2 and H1) | 8.8900x Q2; 7.9100x H1 | PARTIAL |
| Bharti Airtel | 0.5400x (Q2 and H1) | 8.0300x Q2; 7.5100x H1 | PARTIAL |

**Important XBRL extraction finding:** Reliance's iXBRL remarks explicitly state that several ratios are reproduced in textual notes because the XBRL format has no designated rows for them. The same note defines Debt/Equity as Total Debt / Total Equity and Interest Service Coverage as EBIT / Interest Expense. A raw-fact-only XBRL mapper will miss those note-embedded ratios unless the full official result/document notes are also parsed and provenance is retained.

## 5. Per-company / per-metric status matrix

Column order: Revenue Growth, Profit Growth, ROE, ROCE, Debt/Equity, Interest Coverage, Operating Cash Flow.

| Company | Rev Growth | Profit Growth | ROE | ROCE | Debt/Equity | Interest Coverage | OCF |
|---|---|---|---|---|---|---|---|
| Reliance Industries | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL |
| TCS | PARTIAL | PARTIAL | PARTIAL | PARTIAL | MISSING | MISSING | PARTIAL |
| Infosys | PARTIAL | PARTIAL | PARTIAL | PARTIAL | MISSING | MISSING | PARTIAL |
| HDFC Bank | NOT_APPLICABLE | PARTIAL | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | PARTIAL |
| ICICI Bank | NOT_APPLICABLE | PARTIAL | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | PARTIAL |
| State Bank of India | NOT_APPLICABLE | PARTIAL | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | PARTIAL |
| ITC | PARTIAL | PARTIAL | PARTIAL | PARTIAL | MISSING | MISSING | PARTIAL |
| Hindustan Unilever | PARTIAL | PARTIAL | PARTIAL | PARTIAL | MISSING | MISSING | PARTIAL |
| Larsen & Toubro | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL |
| Tata Motors (TMPV) | VERIFIED | PARTIAL | PARTIAL | PARTIAL | VERIFIED | VERIFIED | VERIFIED |
| Maruti Suzuki | VERIFIED | VERIFIED | PARTIAL | PARTIAL | MISSING | MISSING | VERIFIED |
| Sun Pharmaceutical | PARTIAL | PARTIAL | PARTIAL | PARTIAL | MISSING | MISSING | PARTIAL |
| Dr. Reddy's Laboratories | PARTIAL | PARTIAL | PARTIAL | PARTIAL | MISSING | MISSING | PARTIAL |
| NTPC | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL |
| Power Grid Corporation | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL |
| Tata Steel | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL |
| JSW Steel | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL |
| Bharti Airtel | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL |
| Bajaj Finance | NOT_APPLICABLE | PARTIAL | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | PARTIAL |
| HDFC Life | NOT_APPLICABLE | PARTIAL | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | PARTIAL |

### Why the non-verified cells remain open

- **Revenue Growth / Profit Growth:** current Q2/H1 filing pages exist, but comparable prior-year values have not yet been extracted and reconciled for the other issuers on the same consolidated basis and exact duration.
- **ROE / ROCE:** no calculation is promoted. Average equity, attributable-profit treatment, EBIT bridge, capital-employed perimeter and interim annualisation policy remain to be approved and validated.
- **Debt/Equity / Interest Coverage MISSING:** the corresponding fields were blank in the retrieved current NSE filing page for TCS, Infosys, ITC, HUL, Sun Pharma and Dr. Reddy's. No zero was substituted.
- **Financial-sector NOT_APPLICABLE:** generic industrial Revenue Growth, ROE, ROCE, Debt/Equity and Interest Coverage are not applied to the three banks, Bajaj Finance (NBFC) or HDFC Life (insurer). Profit Growth remains PARTIAL pending exact comparable PAT extraction. Operating cash-flow statement rows may exist, but their interpretation must not be used as an industrial-company OCF screen without a sector policy.
- **OCF PARTIAL:** official cash-flow statements/rows are present in the retrieved filings, but raw XBRL contexts and QName mappings were not validated for these issuers in this run. Do not substitute FCF, profit, cash-equivalent movement or net change in cash.

## 6. Filing lineage, XBRL and BSE exceptions

1. **Original/Revision:** not established per issuer. The current NSE Integrated Filing listing exposes filing-type metadata, but the symbol-filtered listing response with Original/Revision, broadcast date/time, revision remarks and exact sequence history could not be retrieved in this run. No statement that “no revisions exist” is made.
2. **Broadcast timestamp:** not captured. Board approval dates/times shown in the documents are not exchange broadcast timestamps. Archive filename tokens are retained as identifiers only.
3. **Raw XBRL:** iXBRL web documents are linked above, but the separate raw XBRL archive URL/bytes were not obtained. No raw XML/ZIP parser run or taxonomy mapping is claimed.
4. **QName / contextRef / unit scale:** not validated for the seven metrics. The displayed INR Lakhs, INR million and ₹ crore units are retained at document level; no cross-document unit mixing was performed.
5. **Document hashes:** unavailable because raw bytes were not retrieved. No hash is fabricated.
6. **BSE:** the official [BSE Financial Results portal](https://www.bseindia.com/corporates/Comp_Resultsnew.aspx) and [BSE XBRL details page](https://www.bseindia.com/corporates/xbrldetails.aspx) were checked, but this run did not obtain a usable company-specific BSE results attachment. Therefore BSE comparison status remains open for all 20; no MISMATCH is inferred from the lack of access.
7. **No revision or mismatch conclusion:** no revised filing lineage or BSE-side mismatch was verified. Absence of accessible evidence is not proof that no revision or BSE filing exists.

## 7. Next audit actions

1. Retry the official NSE Integrated Filing symbol-filtered listing to obtain every page, exact sequence IDs, Original/Revision type, broadcast/creation/revision timestamps and revision remarks for each exact period and basis.
2. Retrieve raw official NSE XBRL archives for all 18 iXBRL records; calculate SHA-256; parse contexts, units, dimensions, nil facts, standard/issuer-extension concepts and text-block notes.
3. Locate Maruti's current Q2 FY27 NSE Integrated Filing row/raw XBRL; retain the issuer PDF as a cross-check, not as a substitute for missing exchange lineage.
4. Locate TMPV's current Q2 FY27 Integrated Filing raw XBRL if available; keep TMCV separate.
5. Obtain BSE company-specific financial-results attachments for all 20 where available and compare exact statement facts and ratios. Record mismatches without overwriting either source.
6. Validate prior-year Q2/H1 filings on identical basis for the remaining 18 issuers; preserve revised comparative lineage.
7. Approve and test sector-specific metric policies for banks, NBFCs and insurers, and formula versions for ROE/ROCE before calculating them.
8. Keep every unresolved value null/statused; do not write any of this research into the production cache or scanner ranking inputs.

## 8. Safety boundary

This audit added a research note only on `research/free-fundamental-sources`. It did not edit `main`, production/runtime code, scanner filters/scoring/ranking/UI/APIs, application caches, pull requests, or the running Google AI Studio app. The 20-company pilot remains open.
