"""
Project: Ecommerce Intelligence
File: crawler.py
Author: Joy Olubayode
Description: Autonomous homepage crawler that visits an e-commerce website
             and extracts critical conversion elements:
             - Header & Search bar
             - Above-the-fold content & CTA buttons
             - Trust signals (policies, reviews, contact)
             - Shipping & delivery notices
"""

import asyncio
from playwright.async_api import async_playwright
import re


async def crawl_homepage(url: str) -> dict:
    """
    Visits the target URL, extracts DOM elements and text cues,
    and returns a structured dictionary of page features.
    """
    print(f"\n[1/3] Launching headless browser to inspect: {url}...")
    
    extracted_data = {
        "url": url,
        "title": "",
        "has_search_bar": False,
        "has_return_policy": False,
        "return_policy_evidence": [],
        "return_policy_links": [],
        "has_contact_channel": False,
        "contact_evidence": [],
        "contact_links": [],
        "email_addresses": [],
        "phone_numbers": [],
        "whatsapp_links": [],
        "has_social_proof": False,
        "social_proof_evidence": [],
        "product_ratings": [],
        "has_shipping_promise": False,
        "has_discount_or_deal": False,
        "cta_buttons_above_fold": [],
        "detected_cues": []
    }

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        # Standard Desktop viewport: 1440x900 (Fold height is 900px)
        context = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await context.new_page()

        try:
            # Navigate to URL with 30-second timeout
            await page.goto(url, wait_until="domcontentloaded", timeout=30000)
            await page.wait_for_timeout(3000)  # Allow dynamic elements to load
            
            extracted_data["title"] = await page.title()
            print(f"[2/3] Page successfully loaded: '{extracted_data['title']}'")

            # -------------------------------------------------------------
            # 1. Search Bar Detection
            # -------------------------------------------------------------
            search_inputs = await page.query_selector_all(
                "input[type='search'], input[name*='search'], input[placeholder*='search' i], input[placeholder*='find' i]"
            )
            if len(search_inputs) > 0:
                extracted_data["has_search_bar"] = True
                extracted_data["detected_cues"].append("Search bar located in header or page body")

            # -------------------------------------------------------------
            # 2. Extract Visible Text & Link Hrefs
            # -------------------------------------------------------------
            page_text = (await page.inner_text("body")).lower()
            all_links = await page.query_selector_all("a")
            link_texts = []

            return_keywords = ["return", "refund", "exchange", "money back"]

            contact_keywords = [
                    "contact us",
                    "customer support",
                    "customer service",
                    "help center",
                    "call us",
                    "chat with us",
                    "whatsapp"
            ]


            for link in all_links:
                txt = (await link.inner_text()).strip().lower()
                href = await link.get_attribute("href")

                if txt:
                    link_texts.append(txt)

                if href and any(k in txt for k in return_keywords):
                    extracted_data["return_policy_links"].append({
                        "text": txt,
                        "url": href
                    })

                if href and any(k in txt for k in contact_keywords):
                    contact_link = {
                        "text": txt,
                        "url": href
                    }

                    if contact_link not in extracted_data["contact_links"]:
                        extracted_data["contact_links"].append(contact_link)

                    if href and href.startswith("mailto:"):
                        email = href.removeprefix("mailto:").split("?")[0]

                        if email and email not in extracted_data["email_addresses"]:
                            extracted_data["email_addresses"].append(email)

                    if href and href.startswith("tel:"):
                        number = href.removeprefix("tel:").split("?")[0]

                        if number and number not in extracted_data["phone_numbers"]:
                            extracted_data["phone_numbers"].append(number)

                    if href and "whatsapp" in txt:
                        if href not in extracted_data["whatsapp_links"]:
                            extracted_data["whatsapp_links"].append(href)

            all_text_combined = page_text + " " + " ".join(link_texts)

            # -------------------------------------------------------------
            # 3. Trust & Guarantees Detection (Survey #1 friction barrier)
            # -------------------------------------------------------------

            text_lines = page_text.splitlines() + link_texts

            for line in text_lines:
                line = line.strip()

                if any(k in line for k in return_keywords):
                    if line not in extracted_data["return_policy_evidence"]:
                        extracted_data["return_policy_evidence"].append(line)
            
            if extracted_data["return_policy_evidence"]:
                extracted_data["has_return_policy"] = True
                extracted_data["detected_cues"].append("Return / Refund policy detected")



            for line in text_lines:
                line = line.strip()

                if any(k in line for k in contact_keywords):
                    if line not in extracted_data["contact_evidence"]:
                        extracted_data["contact_evidence"].append(line)

            if extracted_data["contact_evidence"]:
                extracted_data["has_contact_channel"] = True
                extracted_data["detected_cues"].append(
                     "Customer support information detected"
                )


            proof_keywords = [
                "review", "reviews", "testimonial",
                "rating", "verified buyers", "customers love"
            ]

            for line in text_lines:
                line = line.strip()

                if any(k in line for k in proof_keywords):
                    if line not in extracted_data["social_proof_evidence"]:
                        extracted_data["social_proof_evidence"].append(line)


            rating_pattern = r"(?<![\w.])([0-4](?:\.\d)?|5(?:\.0)?)\s*\((\d+)\)"

            for product_text in link_texts:

                ratings = re.findall(rating_pattern, product_text)

                for rating, count in ratings:
                    rating_data = {
                        "rating": float(rating),
                        "rating_count": int(count),
                        "evidence": product_text
                    }

                    if rating_data not in extracted_data["product_ratings"]:
                        extracted_data["product_ratings"].append(rating_data)
            
            print("Rating records:", len(extracted_data["product_ratings"]))
            print("Textual evidence:", len(extracted_data["social_proof_evidence"]))
            
            if extracted_data["social_proof_evidence"] or extracted_data["product_ratings"]:
                extracted_data["has_social_proof"] = True
                extracted_data["detected_cues"].append(
                    "Customer review or product rating signals detected"
                )

            # -------------------------------------------------------------
            # 4. Shipping & Delivery Clarity (Survey #1 preference factor)
            # -------------------------------------------------------------
            shipping_keywords = ["delivery", "shipping", "deliver within", "dispatch", "free shipping", "nationwide delivery", "days delivery"]
            if any(k in all_text_combined for k in shipping_keywords):
                extracted_data["has_shipping_promise"] = True
                extracted_data["detected_cues"].append("Shipping / Delivery timeline notices detected")

            # -------------------------------------------------------------
            # 5. Pricing & Deals (Survey #1 preference factor)
            # -------------------------------------------------------------
            deal_keywords = ["off", "discount", "sale", "deal", "promo", "save", "₦", "$", "price"]
            if any(k in all_text_combined for k in deal_keywords):
                extracted_data["has_discount_or_deal"] = True
                extracted_data["detected_cues"].append("Promotional discounts, sales, or pricing markers detected")

            # -------------------------------------------------------------
            # 6. Above-The-Fold CTA Buttons (First screen: Y <= 900px)
            # -------------------------------------------------------------
            buttons = await page.query_selector_all("button, a.button, a.btn, a[role='button']")
            for btn in buttons:
                box = await btn.bounding_box()
                if box and box["y"] < 900:  # Inside viewport height
                    btn_text = (await btn.inner_text()).strip()
                    if btn_text and len(btn_text) < 40:
                        extracted_data["cta_buttons_above_fold"].append(btn_text)

        except Exception as e:
            print(f"Error during crawl: {e}")
        finally:
            await browser.close()

    print("[3/3] Crawl complete! Extracted features successfully.")
    return extracted_data


# Execution Test
if __name__ == "__main__":
    # Test on Jumia (the #1 platform from our survey)
    test_url = "https://www.jumia.com.ng"
    results = asyncio.run(crawl_homepage(test_url))
    
    print("\n" + "="*50)
    print("--- RAW EXTRACTION RESULT ---")
    print("="*50)
    for key, value in results.items():
        print(f"{key}: {value}")
         