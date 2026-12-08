# HAC — Sample Redesigned Homepage (Connect LLC design preview)

Built 8 Dec 2026 for the Housing Assistance Council's website redesign RFP (proposals due Dec 15 2026, 11:59 PM ET; official budget $50,000–$75,000 per the RFP FAQ).
Live demo: https://c0nn3ct-llc.github.io/hac-redesign-preview/ (GitHub Pages, repo C0nn3ct-LLC/hac-redesign-preview).
Password gate: **Rural2026** (soft client-side gate; password is in script.js by design — see "Password gate" below).
Mobile-optimized from the start (Lund mobile lessons applied): compact hero + art, Find Funding button stays visible in the header, single-column stats on phones, full-width stacked hero buttons on small phones, no horizontal overflow. Verified by 390px screenshots before pushing.

## ⚠️ ELIGIBILITY FLAG — read before sending anything

The HAC RFP FAQ states: **"Will international vendors be considered? No. The vendor must be registered in the United States."** Connect LLC's US registration status is UNVERIFIED in our records (Pulkit is in India; Jeff's location unknown). Confirm US registration before submitting a formal proposal — and before emailing the sample, since the email is the first step toward a proposal that may be ineligible. The RFP also requires disclosing any use of AI tools in design, content, or development, and forbids entering HAC confidential data into third-party tools without written approval.

## What it is

A single-page static preview of what ruralhome.org's homepage could look like after a redesign.
It is NOT the full rebuild — it is the demo Connect LLC shows HAC's team
(LT Martin, Communications Specialist, lt@ruralhome.org) to make the case for the full proposal.

## Files

- `index.html` — homepage markup (semantic, accessible)
- `styles.css` — single stylesheet, mobile-first, no framework
- `script.js` — password gate, mobile nav, working on-page search, contact-form preview

## Sections

1. Utility bar — "Building homes and communities in rural America · Since 1971" + phone
2. Sticky header — HAC wordmark, nav, working search, Find Funding button
3. Hero — "Building homes and communities in rural America." + stat strip
4. "Who are you?" — audience pathways (developer, training participant, researcher/policymaker, individual seeking help)
5. Mission — rural Americans should have access to quality homes
6. What we do — three pillars (Lending, Training & TA, Research & Information)
7. Programs & resources — six cards (Lending, Training & TA, Research, Policy, Consulting, Data Central)
8. Explore our data — Rural Data Central, Veterans Data Central, Heirs Central + 2,500 files
9. Why this work matters — rural disadvantage + training / TA / policy / partner cards
10. Contact — 1828 L Street NW, Suite 505, Washington DC + phone/email + preview contact form
11. Footer — address, phone, email, preview credit line

## RFP requirements demonstrated in the sample

- Findability (the RFP's #1 pain point): audience pathways + a WORKING site search that
  indexes the page's programs and resources; navigation organized by user need, not
  internal structure.
- Research findability: the ~2,500 media files (about half PDFs) are presented as
  searchable, filterable resources — the RFP's core complaint about the current site.
- Data sites featured: Rural Data Central, Veterans Data Central, Heirs Central are
  linked in, not redesigned — exactly as the RFP specifies.
- WCAG 2.2 AA intent: semantic landmarks, skip link, focus-visible styles, aria labels,
  contrast-checked palette, reduced-motion support.
- Responsive + mobile-first: mobile nav, stacked grids, readable on a phone (the RFP
  calls out mobile experience and Core Web Vitals explicitly).
- SEO + analytics ready: clean semantic markup, real headings, descriptive links.
- No vendor lock-in: plain HTML/CSS/JS — any firm can maintain it; the full build would
  use a staff-friendly CMS (currently WordPress) so HAC staff can publish unassisted.

## Password gate

- The preview is behind a simple password screen: **Rural2026**.
- It is a soft client-side gate (the password is visible in script.js) — it keeps casual
  visitors out and lets the client in with the emailed password. It is NOT real security
  and must not be used for anything sensitive.
- Once entered, the session remembers it (sessionStorage) so the client isn't asked again
  on the same visit.

## Facts used — all verified from ruralhome.org or the RFP (8 Dec 2026)

- Full name: Housing Assistance Council (HAC). Tagline: "Building Homes and Communities
  in Rural America."
- National nonprofit supporting affordable housing throughout rural America.
- Since 1971: below-market financing for affordable housing and community development,
  technical assistance and training, research and information, and policy formulation.
- "Rural Americans should have access to quality homes, neighborhoods, and opportunities
  like anyone in the United States."
- Four core areas: Lending; Training and Technical Assistance; Research and Information;
  Rural Policy.
- "The nation's leading source of information on rural housing and poverty."
- Data sites: Rural Data Central, Veterans Data Central, Heirs Central (featured in the
  redesign; the sites themselves are NOT in scope).
- Approximately 2,500 total media files on the site, about half PDFs (RFP FAQ).
- RFP: website redesign for ruralhome.org; proposals due Dec 15 2026, 11:59 PM ET;
  project kick-off Feb 1 2027; website launch Sep 30 2027; submit to LT Martin,
  Communications Specialist, lt@ruralhome.org; subject "RFP Submission: Ruralhome.org
  Website Redesign"; current platform WordPress.
- Official budget: $50,000–$75,000 (RFP FAQ — use this, not the older 3rd-party estimate
  of $45,000–$55,000 that appears in the RFP sheet).
- Requirements: WCAG 2.2 Level AA, responsive design, SEO, analytics, staff training and
  documentation, CMS of vendor's choosing, multimedia integration, central hub for
  consulting products.
- Address: 1828 L Street, N.W., Suite 505, Washington, D.C. 20036.
- Phones: (202) 842-8600; fax (202) 347-3441; email hac@ruralhome.org.
- Proposals must remain valid 90 days; AI-tool use in design/content/development must
  be disclosed; HAC confidential data must not go into third-party tools without written
  approval.
- Evaluation: experience/portfolio, mission alignment, approach/timeline,
  cost-effectiveness, accessibility compliance.

## Deliberately NOT invented

- No invented stats, testimonials, awards, loan volumes, or impact numbers.
- The one-line descriptions of Veterans Data Central and Heirs Central are inferred from
  their names and HAC's mission (the RFP names the sites but doesn't describe them).
  Confirm the wording in discovery.
- No photos: all visuals are CSS/SVG (no copyrighted or stock imagery).
- Brand colours: HAC's exact brand palette was not published in the RFP, so the preview
  uses a deep slate blue + harvest gold + cream palette that fits a national housing
  nonprofit. Confirm against HAC's brand guide in discovery and swap the CSS variables.
- The contact form is a front-end preview only and says so on the page.

## Before this sample goes to HAC

- Pulkit: review the live link and approve the look + the "Design preview prepared by
  Connect LLC" footer credit line.
- **Confirm US registration first** (see eligibility flag above) — the RFP bars
  international vendors.
- The sample is a homepage only. The formal RFP proposal PDF is still required by
  Dec 15 2026 (11:59 PM ET) and needs Pulkit's price + 2 references + portfolio
  (nonprofit/housing preferred) + detailed budget + CMS/hosting recommendation.
