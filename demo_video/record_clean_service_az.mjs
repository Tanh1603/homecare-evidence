import { chromium } from 'file:///c:/Projects/homecare/homecare-web/node_modules/@playwright/test/index.mjs';
import fs from 'node:fs';
import path from 'node:path';

const BASE = 'https://homecare-uit.vercel.app';
const DIR = 'c:/Projects/homecare/docs/QA/thesis-figures/demo_video/scenes/02_service_az';
const SERVICE_ID = '2259058b-11fe-42fa-b35b-431bcf630985';
const PASSWORD = process.env.DEMO_PASSWORD || 'Homecare@2026';

async function getState(email) {
  const b = await chromium.launch({ headless: true });
  const c = await b.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
  const p = await c.newPage();
  await p.goto(`${BASE}/login`, { waitUntil: 'domcontentloaded' });
  await p.locator('input[type="email"]').first().waitFor({ state: 'visible', timeout: 20000 });
  await p.locator('input[type="email"]').first().fill(email);
  await p.locator('input[type="password"]').first().fill(PASSWORD);
  await p.locator('button[type="submit"]').first().click();
  await p.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 25000 }).catch(() => {});
  await p.waitForTimeout(1800);
  const st = await c.storageState();
  await b.close();
  return st;
}

fs.mkdirSync(DIR, { recursive: true });
const custSt = await getState('demo-customer-04@homecare.test');
const orgSt = await getState('demo-owner-orgsgac@homecare.test');
let createdBooking = null;

// Part 1: Customer Web clean natural booking ("Máy lạnh phòng khách chạy yếu, cần vệ sinh định kỳ.")
{
  const b = await chromium.launch({ headless: true });
  const c = await b.newContext({
    viewport: { width: 1920, height: 1080 },
    storageState: custSt,
    recordVideo: { dir: DIR, size: { width: 1920, height: 1080 } },
    locale: 'vi-VN',
  });
  const p = await c.newPage();
  p.setDefaultTimeout(25000);
  p.on('response', async (resp) => {
    if (resp.request().method() === 'POST' && resp.url().includes('/bookings') && resp.status() < 300) {
      try {
        const j = await resp.json();
        if (j?.data?.id) createdBooking = j.data;
      } catch {}
    }
  });

  await p.goto(`${BASE}/services/${SERVICE_ID}`, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2800);
  await p.goto(`${BASE}/bookings?serviceId=${SERVICE_ID}`, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(3200);

  // Fill clean natural customer description FIRST
  const noteBox = p.locator('textarea').first();
  if (await noteBox.isVisible().catch(() => false)) {
    await noteBox.scrollIntoViewIfNeeded().catch(() => {});
    await noteBox.fill('Máy lạnh phòng khách chạy yếu, cần vệ sinh định kỳ và kiểm tra gas.');
    await p.waitForTimeout(800);
  }

  // Open custom date/time picker -> pick an available working day & time
  const customBtn = p.locator('button').filter({ hasText: /Chọn ngày & giờ khác|Chọn ngày khác/i }).first();
  if (await customBtn.isVisible().catch(() => false)) {
    await customBtn.click();
    await p.waitForTimeout(1000);
  }
  const dayChips = p.locator('button').filter({ hasText: /05\/01|06\/01|07\/01|08\/01|04\/01/ });
  if (await dayChips.count()) {
    await dayChips.first().click();
    await p.waitForTimeout(900);
  }
  const timeChip = p.locator('button').filter({ hasText: /^14:00|^15:00|^10:00|^09:00/ }).first();
  if (await timeChip.count()) {
    await timeChip.click();
    await p.waitForTimeout(1200);
  }

  const submitBtn = p.locator('button[type="submit"], button').filter({ hasText: /Xác nhận đặt lịch/i }).last();
  await submitBtn.scrollIntoViewIfNeeded().catch(() => {});
  await submitBtn.click();
  await p.waitForTimeout(6500);

  if (createdBooking?.id) {
    await p.goto(`${BASE}/bookings/${createdBooking.id}`, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(3500);
  }

  const v = p.video();
  await c.close();
  await b.close();
  if (v) {
    const raw = await v.path();
    const target = path.join(DIR, 'part1_cust_book.webm');
    if (fs.existsSync(target)) fs.unlinkSync(target);
    fs.renameSync(raw, target);
  }
}

// Part 2: Partner Portal sees the newly auto-dispatched clean booking!
{
  const b = await chromium.launch({ headless: true });
  const c = await b.newContext({
    viewport: { width: 1920, height: 1080 },
    storageState: orgSt,
    recordVideo: { dir: DIR, size: { width: 1920, height: 1080 } },
    locale: 'vi-VN',
  });
  const p = await c.newPage();
  await p.goto(`${BASE}/org/operations`, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(4500);
  await p.goto(`${BASE}/org/dispatch`, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(4000);

  const v = p.video();
  await c.close();
  await b.close();
  if (v) {
    const raw = await v.path();
    const target = path.join(DIR, 'part2_partner_dispatch.webm');
    if (fs.existsSync(target)) fs.unlinkSync(target);
    fs.renameSync(raw, target);
  }
}

fs.writeFileSync(path.join(DIR, 'clean_book_meta.json'), JSON.stringify({
  id: createdBooking?.id,
  status: createdBooking?.status,
  assignmentStatus: createdBooking?.assignmentStatus,
  assignedTech: createdBooking?.assignedTechnicianName,
}, null, 2));
console.log('[CLEAN SERVICE PART 1-2]', JSON.stringify({ id: createdBooking?.id, status: createdBooking?.status, tech: createdBooking?.assignedTechnicianName }));
