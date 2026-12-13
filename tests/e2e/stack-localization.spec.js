import { expect, test } from '@playwright/test';

async function changeLanguage(page, code) {
  const menu = page.locator('.mobile-menu-button');
  if (await menu.isVisible()) await menu.click();
  await page.getByRole('button', { name: code, exact: true }).click();
  const close = page.locator('.sidebar .close-mobile');
  if (await close.isVisible()) await close.click();
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dsa-intro-seen', 'true'));
});

test('Stack keeps the current example and translates its status on a language change', async ({ page }) => {
  await page.goto('/pila');
  const status = page.locator('.operation-message p');
  await page.locator('.clear-demo-button').click();
  await changeLanguage(page, 'EN');
  await expect(status).toContainText('Data cleared.');
  await expect(page.locator('.empty-visual')).toContainText('Empty structure');
  await changeLanguage(page, 'ES');
  await expect(status).toContainText('Datos vaciados.');
  await page.getByRole('button', { name: 'Nuevo ejemplo' }).click();
  const values = page.locator('.stack-visual .data-cell span');
  await expect(values.first()).toBeVisible();
  const original = await values.allTextContents();
  await changeLanguage(page, 'EN');
  await expect(status).toHaveText('A new example was generated for Stack.');
  await expect(values).toHaveText(original);
  await expect(page.locator('.stack-visual small')).toHaveText('TOP');
  await expect(page.locator('.code-panel .note')).toContainText('Push increments top');
});

test('Stack explains C++ reference parameters and does not describe failures as Java null', async ({ page }) => {
  await page.goto('/en/pila');
  await page.getByRole('button', { name: 'C++', exact: true }).click();
  const status = page.locator('.operation-message p');
  await page.locator('.player select').selectOption('2');
  const top = await page.locator('.stack-visual .data-cell span').first().textContent();
  await page.getByRole('button', { name: 'Pop', exact: true }).click();
  await expect(status).toContainText(`pop returns true and passes ${top} back`, { timeout: 12_000 });
  await page.locator('.clear-demo-button').click();
  for (const action of ['Pop', 'Peek']) {
    await page.getByRole('button', { name: action, exact: true }).click();
    await expect(status).toContainText(`${action.toLowerCase()} returns false because the stack is empty`, { timeout: 8_000 });
  }
  await changeLanguage(page, 'ES');
  await expect(status).toContainText('peek devuelve false porque la pila está vacía');
});

test('copying a report localizes the headings and draft category but leaves the user’s input intact', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async text => { window.copiedReport = text; } },
    });
  });
  await page.route('https://api.dsalab.dev/**', route => route.abort());
  await page.route('https://challenges.cloudflare.com/**', route => route.abort());
  await page.goto('/pila');
  await page.locator('.bug-fab').click();
  const dialog = page.locator('.bug-modal');
  await dialog.getByRole('combobox').selectOption('Contenido difícil de entender');
  await dialog.getByRole('button', { name: 'Cerrar formulario' }).click();
  await changeLanguage(page, 'EN');
  await page.locator('.bug-fab').click();
  await expect(dialog.getByRole('combobox')).toHaveValue('Content is difficult to understand');
  await dialog.getByRole('textbox', { name: /^Your name/ }).fill('student');
  await dialog.getByRole('textbox', { name: /^Short summary/ }).fill('Question');
  await dialog.getByRole('textbox', { name: /^Tell us/ }).fill('Mi descripción original');
  await dialog.getByRole('button', { name: 'Copy', exact: true }).click();
  await expect(dialog.getByRole('status').filter({ hasText: 'Report copied.' })).toBeVisible();
  const copied = await page.evaluate(() => window.copiedReport);
  expect(copied).toContain('## Affected section\nStack');
  expect(copied).toContain('## Description\nMi descripción original');
  expect(copied).toContain('## Steps to reproduce\nNot specified.');
  expect(copied).not.toMatch(/## (Nombre|Correo|Sección)|No proporcionado/);
});
