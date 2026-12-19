import { test, expect } from '@playwright/test';

test('rodapé leva à política de privacidade, que fala do Google Analytics, do Clarity e dos cookies', async ({ page }) => {
  await page.goto('/');
  await page.locator('footer.rodape a[href="/privacidade"]').click();
  await expect(page).toHaveURL(/\/privacidade$/);
  await expect(page.locator('h1')).toHaveText('Política de privacidade');
  await expect(page.locator('main, body').first()).toContainText('Google Analytics');
  await expect(page.locator('body')).toContainText('Microsoft Clarity');
  await expect(page.locator('body')).toContainText('cookies');
  await expect(page.locator('body')).toContainText('LGPD');
});
