import { expect, test } from '@playwright/test';

const endpoint = '**/api/quote';
// Never send real leads or other external requests from this test suite.
test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => {
    if (new URL(route.request().url()).hostname === '127.0.0.1') return route.continue();
    return route.abort();
  });
});

test('home quote form checks name and phone before sending', async ({ page }) => {
  let requests = 0;
  await page.route(endpoint, route => { requests++; return route.abort(); });
  await page.goto('/');
  const form = page.locator('#quote');
  await form.getByRole('button', { name: 'Claim 15% off' }).click();
  await expect(form.getByRole('alert')).toContainText('Enter your name.');
  await form.getByLabel('Name').fill('Test Owner');
  await form.getByLabel('Phone').fill('555-01');
  await form.getByRole('button', { name: 'Claim 15% off' }).click();
  await expect(form.getByRole('alert')).toContainText('Enter a valid phone number');
  await expect(form.getByLabel('Phone')).toBeFocused();
  expect(requests).toBe(0);
});

test('a service tile picks the service and the form sends one complete lead', async ({ page }) => {
  const bodies: Record<string, unknown>[] = [];
  await page.route(endpoint, route => {
    bodies.push(route.request().postDataJSON());
    return route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await page.goto('/');
  await page.locator('#services').getByRole('link', { name: /Fences/ }).click();
  const form = page.locator('#quote');
  await expect(form.getByRole('checkbox', { name: 'Fence' })).toBeChecked();
  await expect(form.getByLabel('Name')).toBeFocused();
  await form.getByLabel('Name').fill('Test Owner');
  await form.getByLabel('Phone').fill('(202) 555-0100');
  await form.getByRole('checkbox', { name: 'Driveway' }).check();
  await form.getByLabel('ZIP code').fill('33572');
  await form.getByRole('button', { name: 'Claim 15% off' }).click();
  await expect(form.getByRole('status')).toContainText('Thank you');
  expect(bodies).toHaveLength(1);
  expect(bodies[0]).toMatchObject({
    name: 'Test Owner', phone: '(202) 555-0100', services: 'Fence, Driveway', zipCode: '33572', promoCode: 'SUNRINSE15', _gotcha: '',
  });
});

test('home form shows the server error and keeps what was typed', async ({ page }) => {
  await page.route(endpoint, route => route.fulfill({ status: 502, contentType: 'application/json', body: '{"ok":false,"error":"We couldn\'t send your request."}' }));
  await page.goto('/');
  const form = page.locator('#quote');
  await form.getByLabel('Name').fill('Test Owner');
  await form.getByLabel('Phone').fill('(202) 555-0100');
  await form.getByRole('button', { name: 'Claim 15% off' }).click();
  await expect(form.getByRole('alert')).toContainText('call (813) 304-7815');
  await expect(form.getByLabel('Name')).toHaveValue('Test Owner');
});

test('Spanish page is reachable from the visible switch and sends the language with the lead', async ({ page }) => {
  const bodies: Record<string, unknown>[] = [];
  await page.route(endpoint, route => {
    bodies.push(route.request().postDataJSON());
    return route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await page.goto('/');
  await page.locator('header').getByRole('link', { name: 'Ver en español' }).click();
  await expect(page).toHaveURL(/\/es$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('¿Driveway sucio?');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  const form = page.locator('#quote');
  await form.getByLabel('Nombre').fill('Cliente Prueba');
  await form.getByLabel('Teléfono').fill('(202) 555-0100');
  await form.getByRole('checkbox', { name: 'Cerca' }).check();
  await form.getByRole('button', { name: 'Quiero mi 15%' }).click();
  await expect(form.getByRole('status')).toContainText('gracias');
  expect(bodies).toHaveLength(1);
  expect(bodies[0]).toMatchObject({ name: 'Cliente Prueba', services: 'Fence', promoCode: 'SUNRINSE15', language: 'Spanish' });
  await page.locator('header').getByRole('link', { name: 'View in English' }).click();
  await expect(page).toHaveURL(/127\.0\.0\.1:5173\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Dirty driveway?');
});

test('the language switch is visible on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Ver en español' }).first()).toBeVisible();
  await page.goto('/es');
  await expect(page.getByRole('link', { name: 'View in English' }).first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});
