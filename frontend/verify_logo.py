import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto('http://localhost:5173')
        # Wait for network idle
        await page.wait_for_load_state('networkidle')
        await page.screenshot(path='landing-new-logo.png', full_page=False)
        await browser.close()

asyncio.run(main())
