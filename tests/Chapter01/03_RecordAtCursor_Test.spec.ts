import {test, expect} from '@playwright/test';

test('Record at cursor test', async ({page}) => {
    await page.goto('https://www.google.com/');
    
    await page.getByRole('combobox', { name: 'Search' }).fill('Playwright by testers talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');

    await page.getByRole('link', { name: 'Playwright by Testers Talk☑️' }).first().click();

    await expect(page).toHaveTitle('Playwright by Testers Talk ✅ - YouTube');
    

    await expect(page.getByRole('link', { name: '#1 Playwright Tutorial Full' })).toBeVisible();
    await expect(page.getByRole('link', { name: '#2 Playwright API Testing' })).toBeVisible();
    await expect(page.getByLabel('#1 Playwright Tutorial Full Course 2024 | Playwright Testing Tutorial').locator('#video-title')).toContainText('#1 Playwright Tutorial Full Course 2024 | Playwright Testing Tutorial');
    await expect(page.getByLabel('#2 Playwright API Testing Tutorial Crash Course 2024').locator('#video-title')).toContainText('#2 Playwright API Testing Tutorial Crash Course 2024');
});

