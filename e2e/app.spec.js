import { test, expect } from '@playwright/test';

test.describe('Landing page', () => {
  test('shows the app title', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'AI 面相大师' })).toBeVisible();
  });

  test('shows the subtitle', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('上传照片，AI 为你解读面相')).toBeVisible();
  });

  test('shows three steps', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('拍照', { exact: true })).toBeVisible();
    await expect(page.getByText('AI 分析')).toBeVisible();
    await expect(page.getByText('查看结果')).toBeVisible();
  });

  test('shows the CTA button', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('button', { name: '开始拍照' });
    await expect(btn).toBeVisible();
  });

  test('shows disclaimer', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText(/本结果仅供娱乐/)).toBeVisible();
  });

  test('navigates to capture page on CTA click', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: '开始拍照' }).click();
    await expect(page.getByRole('heading', { name: '拍照页面' })).toBeVisible({ timeout: 5000 });
  });
});

test.describe('Capture page without camera', () => {
  test('shows camera error when getUserMedia is unavailable', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: '开始拍照' }).click();
    await expect(page.getByRole('heading', { name: '拍照页面' })).toBeVisible({ timeout: 5000 });
    await expect(page.getByText(/无法启动摄像头|未检测到摄像头|摄像头权限/)).toBeVisible({
      timeout: 5000,
    });
  });

  test('shows retry button on camera error', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: '开始拍照' }).click();
    await expect(page.getByRole('button', { name: '重试' })).toBeVisible({ timeout: 5000 });
  });

  test('shows face guide tip text', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: '开始拍照' }).click();
    await expect(page.getByText('请保持正面，光线充足')).toBeVisible({ timeout: 5000 });
  });
});

test.describe('Capture page with mocked camera', () => {
  test.beforeEach(async ({ page }) => {
    // Mock getUserMedia for browsers that support it
    await page.addInitScript(() => {
      if (navigator.mediaDevices) {
        navigator.mediaDevices.getUserMedia = async () => {
          const canvas = document.createElement('canvas');
          canvas.width = 320;
          canvas.height = 240;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#333';
          ctx.fillRect(0, 0, 320, 240);

          const mockTrack = {
            stop: () => {},
            kind: 'video',
            enabled: true,
            readyState: 'live',
            addEventListener: () => {},
            removeEventListener: () => {},
          };
          return {
            getTracks: () => [mockTrack],
            getVideoTracks: () => [mockTrack],
            addEventListener: () => {},
            removeEventListener: () => {},
          };
        };
      }
    });
  });

  test('shows capture page heading', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: '开始拍照' }).click();
    await expect(page.getByRole('heading', { name: '拍照页面' })).toBeVisible({ timeout: 5000 });
  });

  test('shows instruction text on capture page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: '开始拍照' }).click();
    await expect(page.getByText('点击下方按钮拍照')).toBeVisible({ timeout: 5000 });
  });
});
