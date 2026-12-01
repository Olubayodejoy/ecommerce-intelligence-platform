# Product Requirements Document (Simplified PRD)
**Project Name:** Ecommerce Intelligence  
**Document ID:** DOC-02-PRD  
**Author:** Joy Olubayode  
**Version:** 1.0 (MVP)  

---

## 1. Project Goal

**Ecommerce Intelligence** is an automated auditing tool designed to help online store owners improve their front page. 

Online shoppers decide whether to stay on a website or leave within seconds. Store owners often struggle to know why visitors leave without buying. This platform allows a seller to enter their store's link, automatically inspects their homepage using a web crawler, and provides an immediate score (0–100) alongside clear recommendations on what to fix.

---

## 2. Who is this For?

* **Independent E-commerce Sellers:** Small and medium store owners (Shopify, WooCommerce, custom sites) who want more sales but cannot afford expensive consultants.
* **E-commerce Analysts & Marketers:** Individuals evaluating store landing pages to improve ad conversions and reduce bounce rates.

---

## 3. How the System Works (Input & Output)

### Input:
* A single website URL entered by the user (e.g., `https://example-store.com`).

### Processing:
1. **Crawler Engine:** A headless browser visits the URL, looks at what appears above the fold (the first screen), checks for buttons, banners, search inputs, and footer policies.
2. **Intelligence Scoring Engine:** Compares the extracted site features against the benchmarks determined from our 276-person consumer survey.

### Output:
* **Overall Store Score:** A number between 0 and 100.
* **4 Category Breakdown Scores:**
  1. Trust & Guarantees (35 pts max)
  2. Deals & Pricing Visibility (25 pts max)
  3. Shipping & Delivery Clarity (20 pts max)
  4. Search & Navigation (20 pts max)
* **Actionable Recommendations:** A clear checklist of what the seller needs to add or change on their homepage to improve conversions.

---

## 4. Scoring Criteria (Derived from Survey Data)

Our scoring system directly reflects the empirical priorities discovered in our survey analysis:

### Category 1: Trust & Guarantees (Weight: 35%)
*Why:* Over 54% of non-shoppers in our survey avoid buying online due to fear of scams or fear of "what I ordered versus what I got".
* **What the crawler looks for:**
  * Presence of clear return/refund policy links (+15 pts).
  * Direct contact channels: WhatsApp link, phone number, or support email (+10 pts).
  * Customer reviews or star ratings visible on the homepage (+10 pts).

### Category 2: Deals & Pricing Prominence (Weight: 25%)
*Why:* Affordability and cheap prices tied for the #1 reason respondents love their favorite store.
* **What the crawler looks for:**
  * Clear prices or discount/deal banners placed above the fold (visible without scrolling) (+15 pts).
  * Clear call-to-action button (e.g., "Shop Now", "Claim Offer") with prominent placement (+10 pts).

### Category 3: Shipping & Delivery Information (Weight: 20%)
*Why:* Fast shipping tied for the #1 store preference factor in the survey (88 mentions).
* **What the crawler looks for:**
  * Visible mentions of delivery timelines (e.g., "24-48 hrs delivery", "nationwide delivery") (+10 pts).
  * Free shipping or shipping cost notices on the homepage (+10 pts).

### Category 4: Search & Navigation (Weight: 20%)
*Why:* 55.9% of active shoppers failed to find domestic products online when looking, and variety was a top driver.
* **What the crawler looks for:**
  * Prominent search bar in the header area (+10 pts).
  * Structured category navigation menu (e.g., Men, Women, Electronics, Sale) (+10 pts).

---

## 5. Technology Stack

* **Language:** Python
* **Data Processing:** Pandas (for survey evaluation & rubric calibration)
* **Web Crawler:** Playwright (for automated browser inspection of DOM elements and layouts)
* **Backend API:** FastAPI (to handle audit requests and return JSON reports)
* **Testing Sites:** Sample live retail sites across general e-commerce and fashion

---

## 6. MVP Scope (Minimum Viable Product)

* **Phase 1 (In Scope):**
  * Crawling homepage (`/`) only.
  * Extracting text, links, inputs, and layout coordinates.
  * Computing the 100-point score.
  * Generating a structured JSON diagnostic report.
* **Phase 2 (Future Enhancements):**
  * Crawling individual product pages (PDP).
  * Visual screenshot analysis.
  * Mobile vs. Desktop comparative scores.
  