import {test, expect} from '@playwright/test';

test('Handling Drpwdown list in playwright', async ({page}) => {
    await page.goto('https://www.facebook.com/');
    await page.getByRole('button', { name: 'Create new account' }).click();

    //Select droopdown using value
    await page.getByLabel('Month').selectOption('6');

    //Select dropdown using visible text
    await page.getByLabel('Month').selectOption('Aug');

    //Validate all options 
    await expect(page.locator('#month > option')).toHaveText(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']);
});