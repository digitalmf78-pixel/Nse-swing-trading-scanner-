# Weekly NSE/BSE Fundamental Filing Audit — 2026-12-06

**Project:** Google AI Studio NSE Swing Trading Scanner (`digitalmf78-pixel/Nse-swing-trading-scanner-`)  
**Branch:** `research/free-fundamental-sources`  
**Scope:** Research only; no runtime or app changes.  
**Pilot:** 20-company proposal; **NOT COMPLETE**.

## Run summary

This run checked the official NSE Integrated Filing–Financials interface and underlying NSE iXBRL pages available through current source retrieval. Official BSE financial-results entry point was identified, but issuer-by-issuer BSE document comparison and raw-file download/hash validation were not completed in this run. No revision or cross-exchange mismatch is asserted absent direct side-by-side evidence.

NSE Integrated Filing page presents fields for symbol, company, quarter end, submission type (Original/Revised), audited status, consolidated/standalone basis, details/XBRL attachments, broadcast date/time, revised date/time and revision remarks. Source: https://www.nseindia.in/companies-listing/corporate-integrated-filing

BSE official financial results entry point: https://www.bseindia.com/corporates/Comp_Resultsnew.aspx (also linked by SEBI corporate filings guidance: https://www.sebi.gov.in/curation/corporate_filings.html).

## Directly surfaced official records

- **TCS — ISIN INE467B01029, symbol TCS:** NSE iXBRL records for Q2 FY2026–27, period FY start 2026-04-01 through FY end 2027-03-31, board approval 2026-10-08 11:00; standalone and consolidated records separately surfaced. Presentation currency INR, rounding Lakhs, quarterly reporting, audited status reported for quarter and YTD. URLs: https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_200120_08102026220751_iXBRL_WEB.html (standalone); https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_200121_08102026220810_iXBRL_WEB.html (consolidated). Broadcast timestamp, revision lineage/remarks, raw XBRL hash, concept/context mapping and seven metric values were not independently validated from downloadable bytes in this run.
- **HDFC Bank — ISIN not captured in surfaced excerpt, symbol HDFCBANK:** NSE listing page exposes Q2 period end 2026-09-30, original, unaudited, consolidated, broadcast 2026-10-17 17:47:13; details attachment 62.00 KB, XBRL 78.86 KB. Source: https://www.nseindia.in/companies-listing/corporate-integrated-filing?integratedType=Integrated+Filing-+Financials&symbol=HDFCBANK&tabIndex=equity . Attachment bytes, ISIN, concepts/contexts, revision comparison and metrics remain unverified.
- **NSE Limited (not part of 20-company pilot):** official issuer investor-relations pages show results for Q2/H1 ended 2026-09-30 and board outcome dated 2026-11-03; excluded from pilot tally. https://www.nseindia.in/static/investor-relations/financials and https://www.nseindia.in/static/investor-relations/announcements

## Pilot status matrix

Statuses apply to evidence gathered in this run only, not a definitive assertion that filings do not exist. **PARTIAL** means a current exchange source page/record was surfaced but full seven-metric evidence chain (document bytes, period/basis/unit, contexts/concepts, formulas and lineage) was not validated. **MISSING** means this run did not retrieve a traceable company-specific filing record; it does not mean no filing exists. Generic ratios for financial entities are N/A pending sector-specific defensible formulas.

| Company | Revenue Growth | Profit Growth | ROE | ROCE | Debt/Equity | Interest Coverage | Operating Cash Flow |
|---|---|---|---|---|---|---|---|
| Reliance Industries | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL |
| TCS | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL | PARTIAL |
| Infosys | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| HDFC Bank | PARTIAL | PARTIAL | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | PARTIAL |
| ICICI Bank | MISSING | MISSING | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | MISSING |
| State Bank of India | MISSING | MISSING | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | MISSING |
| ITC | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| Hindustan Unilever | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| Larsen & Toubro | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| Tata Motors | PARTIAL* | PARTIAL* | PARTIAL* | PARTIAL* | PARTIAL* | PARTIAL* | PARTIAL* |
| Maruti Suzuki | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| Sun Pharmaceutical | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| Dr. Reddy's Laboratories | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| NTPC | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| Power Grid Corporation | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| Tata Steel | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| JSW Steel | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| Bharti Airtel | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING | MISSING |
| Bajaj Finance | MISSING | MISSING | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | MISSING |
| HDFC Life | MISSING | MISSING | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | NOT_APPLICABLE | MISSING |

*For Tata Motors: prior pilot report had source evidence related to TMPV (Tata Motors Passenger Vehicles) and explicitly distinguished TMCV. Those records are not accepted as consolidated Tata Motors issuer evidence in this run; issuer identity/reorganization mapping requires direct validation. Thus status remains partial, not verified.*

## Seven-metric validation requirements

No metric in this weekly run is marked VERIFIED because we have not established, for each record, the complete chain of downloaded official document bytes, document identity/hash, ISIN, reporting duration, filing/broadcast time, original/revised lineage, audit status, consolidated/standalone basis, units, XBRL contexts and taxonomy concept, and (for calculated ratios) formula with same-period/same-basis inputs. OCF must be sourced from the cash-flow statement. Banks/NBFCs/insurers require sector-specific treatment; generic industrial ratios are NOT_APPLICABLE unless validated methodology is documented. Missing observations are not zero.

## Changes, revisions, mismatches

- New directly surfaced record evidence: TCS Q2 FY27 standalone and consolidated NSE iXBRL pages; HDFC Bank Q2 FY27 consolidated original listing record.
- No original-to-revised lineage was validated; revision remarks remain unconfirmed.
- No BSE-vs-NSE metric mismatch was directly checked/confirmed. **MISMATCH: none confirmed** (not equivalent to proof of agreement).
- Hashes/document identities: not collected from raw downloadable payloads.

## Blockers / next work

1. Download actual NSE XBRL/details attachments and official BSE results files for each issuer, record SHA-256 and metadata.
2. Enumerate revised submissions and remarks, preserving originals.
3. Validate taxonomy concepts/context refs, dimensions, units and period alignment for each of seven metrics; distinguish direct facts from formula-derived ratios.
4. Run direct BSE comparison issuer by issuer where corresponding filing is available.
5. Expand verified pilot coverage; continue issuer and sector-specific checks. Search results and absence of access are not proof of absence.

## Change boundary

Report-only research artifact on `research/free-fundamental-sources`. No main branch, production/runtime code, scanner filters/scoring/ranking/UI/API, app cache, PR merge, or Google AI Studio app modification.