import { mkdir } from 'node:fs/promises'
import { expect, test, type Page } from '@playwright/test'

const screenshotDir = process.env.SCREENSHOT_DIR || '/tmp/li-zambia-check'

function watchErrors(page: Page, scope: string, errors: string[]) {
  page.on('pageerror', (error) => errors.push(`${scope}: ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`${scope}: ${message.text()}`)
  })
}

async function expectSliderLevel(page: Page, level: number) {
  await expect(page.locator('#coronation-slider')).toHaveValue(String(level), { timeout: 10_000 })
}

test.beforeAll(async () => {
  await mkdir(screenshotDir, { recursive: true })
})

test('prerenders complete HTML without empty root', async ({ request }) => {
  const response = await request.get('/')
  expect(response.ok()).toBe(true)
  const html = await response.text()
  expect(html).toContain('<html lang="zh-CN">')
  expect(html).toContain('data-server-rendered="true"')
  expect(html).toContain('<h1 class="name')
  expect(html).toContain('李酋长')
})

test('desktop coronation, mode persistence, seals, and 20s burst', async ({ page }) => {
  const errors: string[] = []
  watchErrors(page, 'desktop', errors)
  await page.setViewportSize({ width: 1440, height: 1000 })

  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.locator('h1.name').waitFor()

  await expect(page).toHaveTitle(/李酋长/)
  await expect(page.locator('main section')).toHaveCount(7)
  await expect(page.locator('#page')).toHaveAttribute('data-mode', 'chief')
  await page.waitForFunction(() => {
    const image = document.querySelector('.portrait img')
    return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0
  })
  await page.screenshot({ path: `${screenshotDir}/desktop-top.png` })

  await page.getByRole('button', { name: '部长模式', exact: true }).click()
  await expect(page.locator('#page')).toHaveAttribute('data-mode', 'minister')
  await expect(page).toHaveTitle(/李部长/)
  await expectSliderLevel(page, 0)

  await page.getByRole('button', { name: '酋长模式', exact: true }).click()
  await expectSliderLevel(page, 100)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('#page')).toHaveAttribute('data-mode', 'chief')

  await page.getByRole('button', { name: '42% 授杖', exact: true }).click()
  await expectSliderLevel(page, 42)
  await expect(page.locator('#coronation-status')).toContainText(/授杖/)

  const slider = page.locator('#coronation-slider')
  await slider.focus()
  await slider.press('Home')
  await expect(slider).toHaveValue('0')
  await slider.press('End')
  await expect(slider).toHaveValue('100')

  await page.getByRole('button', { name: '0% 部长', exact: true }).click()
  await expectSliderLevel(page, 0)
  await page.getByRole('button', { name: '▶ 播放大典', exact: true }).click()
  await expectSliderLevel(page, 100)
  await expect(page.locator('#coronation-status')).toContainText(/礼成 100%/)
  await page.locator('#coronation').scrollIntoViewIfNeeded()
  await page.locator('.poster').screenshot({ path: `${screenshotDir}/desktop-coronation.png` })

  await page.locator('.deed-head .seal').click()
  await expect(page.locator('.stamp-note')).toContainText(/御印 1 次/)
  await page.locator('.sign .seal').click()
  await expect(page.locator('.stamp-note')).toContainText(/御印 2 次/)

  await page.getByRole('button', { name: '⚡ 触发 20 秒爆发演练', exact: true }).click()
  await expect(page.locator('.wow .cd')).toContainText('爆发完成', { timeout: 10_000 })
  await expect(page.locator('.rot-step.is-lit')).toHaveCount(7)

  expect(errors).toEqual([])
})

test.describe('mobile viewport', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  })

  test('renders without horizontal overflow and switches mode', async ({ page }) => {
    const errors: string[] = []
    watchErrors(page, 'mobile', errors)

    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await page.locator('h1.name').waitFor()
    const topFits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)
    expect(topFits).toBe(true)
    await page.screenshot({ path: `${screenshotDir}/mobile-top.png` })

    await page.getByRole('button', { name: '部长模式', exact: true }).click()
    await expect(page.locator('#page')).toHaveAttribute('data-mode', 'minister')
    await expectSliderLevel(page, 0)

    await page.locator('#coronation').scrollIntoViewIfNeeded()
    await page.locator('.poster').screenshot({ path: `${screenshotDir}/mobile-coronation.png` })
    const coronationFits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)
    expect(coronationFits).toBe(true)

    expect(errors).toEqual([])
  })
})
