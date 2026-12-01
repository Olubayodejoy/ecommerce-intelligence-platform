# Survey Exploratory Data Analysis (EDA) Report
**Project Name:** Ecommerce Intelligence  
**Document ID:** DOC-01-EDA  
**Author:** Joy Olubayode  
**Status:** Baseline Completed  
**Datasets Analyzed:**  
1. `Students  - Form Responses 1.csv` (Elizade University Cohort)  
2. `Online survey non elizade student (Responses) - Form Responses 1.csv` (External / Mixed Public Cohort)  

---

## 1. Executive Summary & Objective

This report documents the empirical foundation for **Ecommerce Intelligence**—an automated auditing platform that crawls e-commerce homepages and evaluates their design against real consumer expectations.

Rather than guessing what an online store needs on its front page, the crawler’s scoring rules are directly derived from survey data gathered across 276 respondents.

---

## 2. Sample Structure & Demographic Distribution

The combined dataset contains 276 total responses with no synthetic data or imputations:

| Dimension | Elizade Students | External Cohort (Mixed Ages) | Combined Total | Percentage |
| :--- | :--- | :--- | :--- | :--- |
| **Total Respondents** | 140 | 136 | **276** | 100.0% |
| **Male** | 94 | 55 | **149** | 53.99% |
| **Female** | 46 | 81 | **127** | 46.01% |
| **Active Shoppers (Yes)** | 128 | 106 | **234** | **84.78%** |
| **Non-Shoppers (No)** | 12 | 30 | **42** | **15.22%** |

* **Student Shopping Rate:** 91.43% (128 of 140) actively shop online.
* **External Cohort Shopping Rate:** 77.94% (106 of 136) actively shop online.

---

## 3. Top Favorite Platforms (Active Shoppers: N = 234)

When active shoppers named their absolute favorite platform, market preference concentrated heavily around two major retailers:

| Rank | Platform Name | Cleaned Mentions | Share of Shoppers |
| :---: | :--- | :---: | :---: |
| 1 | **Jumia** | 80 | 34.19% |
| 2 | **Temu** | 79 | 33.76% |
| 3 | **Shein** | 11 | 4.70% |
| 4 | **WhatsApp Business** | 6 | 2.56% |
| 5 | **Amazon** | 5 | 2.14% |

**Key Takeaway:** Jumia and Temu represent **67.95%** of preferred platforms. Both platforms heavily optimize their front page with prominent search bars, immediate discount banners above the fold, and explicit delivery badges.

---

## 4. Why Shoppers Pick Their Favorite Store (Conversion Drivers)

Shoppers stated what made them choose their favorite store. The responses grouped into four main factors:

| Rank | Conversion Factor | Mentions | Share of Total Factors |
| :---: | :--- | :---: | :---: |
| 1 (tie) | **Fast Shipping / Delivery Speed** | 88 | 28.39% |
| 1 (tie) | **Affordability / Cheap Prices** | 88 | 28.39% |
| 3 | **Trust / Reliability** | 64 | 20.65% |
| 4 | **Product Variety / Wide Selection** | 37 | 11.94% |
| 5 | Other / Uncategorized | 21 | 6.77% |

---

## 5. What Products Users Buy the Most

Understanding category volume ensures the crawler checks whether relevant item types are prominently showcased:

| Rank | Category | Mentions | Share of Mentions |
| :---: | :--- | :---: | :---: |
| 1 | **Gadgets & Electronics** | 123 | 37.85% |
| 2 | **Fashion & Clothing** | 107 | 32.92% |
| 3 | **Footwear / Shoes** | 59 | 18.15% |
| 4 | **Accessories & Bags** | 15 | 4.62% |
| 5 | Other / Niche Goods | 9 | 2.77% |

---

## 6. Why Non-Shoppers Avoid Online Stores (Friction Analysis: N = 42)

The 42 respondents who refuse to shop online cited the following primary reasons:
1. **Fear of Scams & Lack of Trust (28.57%):** Uncertainty about whether vendor is legitimate.
2. **Product Quality & Discrepancy Risk (26.19%):** Fear of "what I ordered versus what I got" and lack of physical inspection.
3. **Preference for In-Person Shopping (30.95%):** Preferring physical interaction before payment.
4. **Economic Factors (9.52%):** Budget constraints.

**Key Takeaway:** Over 54% of non-shopper hesitation relates directly to **trust and product authenticity**. If a store's homepage fails to clearly display refund policies, real reviews, and contact channels, hesitant shoppers leave immediately.

---

## 7. Deriving the Homepage Crawler Scoring Rules

Each audit rule in the crawler corresponds to a verified finding from this survey:

| Survey Finding | Homepage Requirement | Crawler Check | Weight |
| :--- | :--- | :--- | :---: |
| **Trust Deficit** (Scam fears & "what I ordered vs what I got") | Explicit refund policies, verified contact info, customer reviews | Inspect header/footer for return policy, contact number/email, and review widgets | **35 pts** |
| **Price & Deal Demand** (Tied #1 preference driver: 88 mentions) | Clear promotional offers and pricing above the fold | Inspect hero banner ($Y \le 900\text{px}$) for price tags, discount badges, or "Sale" cues | **25 pts** |
| **Fast Shipping Expectation** (Tied #1 preference driver: 88 mentions) | Explicit delivery estimates and logistics reassurance | Scan front page text for shipping timelines (e.g., "delivery within 2-5 days", "nationwide shipping") | **20 pts** |
| **Product Variety & Search** (Variety driver + 55% search failure) | Prominent search bar and multi-category navigation | Detect `<input type="search">` or text input, and category navigation links | **20 pts** |
| **Total Score** | | | **100 pts** |

---

## 8. Artifacts Generated

* Python Script: `survey_eda.py`
* Visual Charts: `survey_eda_charts.png`