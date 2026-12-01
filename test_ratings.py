import asyncio
import re
from pathlib import Path
from playwright.async_api import async_playwright

async def test_ratings():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()

        file_path = Path(__file__).with_name("test_ratings.html")

        await page.goto(file_path.resolve().as_uri())

        rating_pattern = r"(?<![\w.])([0-4](?:\.\d)?|5(?:\.0)?)\s*\((\d+)\)"

        product_cards = await page.locator(".product-card").all()

        for card in product_cards:
            product_name = await card.locator("h3").inner_text()
            rating_text = await card.locator(".rating").inner_text()

            ratings = re.findall(rating_pattern, rating_text)

            for rating, count in ratings:
                print({
                    "product": product_name,
                    "rating": float(rating),
                    "rating_count": int(count)
                })
                
        await browser.close()


asyncio.run(test_ratings())