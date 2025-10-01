import {test, expect} from '@playwright/test';

test('Caprure screenshots in Playwright', async ({page}) => {
    await page.goto('https://www.youtube.com/@testerstalk');
    
    //Element screenshot
    await page.locator('#page-header-container').screenshot({path: './screenshots/Element_screenshot.png'});

    //Page screenshot
    await page.screenshot({path: './screenshots/Page_screenshot.png'});

    //Full page screenshot
    await page.screenshot({path: './screenshots/Full_page_screenshot.png', fullPage: true});
});

