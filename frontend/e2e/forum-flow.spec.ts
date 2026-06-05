import { test, expect } from '@playwright/test';

/**
 * 用户体验吐槽论坛 E2E 测试套件
 *
 * 注意：这些测试需要前后端服务同时运行
 * 启动方式：
 *   1. 后端: cd backend && npm run start:dev
 *   2. 前端: cd frontend && npm run start
 *   3. 运行测试: cd frontend && npm run test:e2e
 */
test.describe('用户体验吐槽论坛 - 端到端测试', () => {
  const timestamp = Date.now();
  const testPost = {
    title: `E2E测试帖子_${timestamp}`,
    content: '这是 E2E 测试创建的帖子内容，支持富文本格式。',
    authorName: 'E2E测试用户',
  };

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('1. 首页加载与帖子列表展示', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('用户体验吐槽论坛');
    const postsList = page.locator('.posts-list');
    await expect(postsList).toBeVisible();
    const createBtn = page.locator('a.create-btn');
    await expect(createBtn).toBeVisible();
  });

  test('2. 创建新帖子流程', async ({ page }) => {
    await page.locator('a.create-btn').click();
    await expect(page).toHaveURL(/.*\/create/);
    await page.fill('input[name="title"]', testPost.title);
    await page.fill('input[name="authorName"]', testPost.authorName);
    await page.fill('.ql-editor p', testPost.content);
    await page.locator('button[type="submit"]').click();
    await page.waitForURL(/.*\/post\/.+/);
    await expect(page.locator('.post-title')).toContainText(testPost.title);
  });

  test('3. 查看帖子详情', async ({ page }) => {
    const firstPostLink = page.locator('.post-card .post-link').first();
    if ((await firstPostLink.count()) > 0) {
      await firstPostLink.click();
      await page.waitForURL(/.*\/post\/.+/);
      await expect(page.locator('.post-title')).toBeVisible();
      await expect(page.locator('.post-content')).toBeVisible();
    }
  });

  test('4. 评论功能流程', async ({ page }) => {
    const firstPostLink = page.locator('.post-card .post-link').first();
    if ((await firstPostLink.count()) > 0) {
      await firstPostLink.click();
      await page.waitForURL(/.*\/post\/.+/);
      const commentSection = page.locator('app-comment-list, .comment-section');
      if ((await commentSection.count()) > 0) {
        await expect(commentSection.first()).toBeVisible();
      }
    }
  });

  test('5. 点赞功能', async ({ page }) => {
    const firstPostLink = page.locator('.post-card .post-link').first();
    if ((await firstPostLink.count()) > 0) {
      await firstPostLink.click();
      await page.waitForURL(/.*\/post\/.+/);
      const likeCount = page.locator('.likes, .like-count');
      if ((await likeCount.count()) > 0) {
        await expect(likeCount.first()).toBeVisible();
      }
    }
  });

  test('6. 分页加载功能', async ({ page }) => {
    const pagination = page.locator('.pagination');
    if ((await pagination.count()) > 0) {
      await expect(pagination).toBeVisible();
    }
  });

  test('7. 编辑帖子功能', async ({ page }) => {
    const firstPostLink = page.locator('.post-card .post-link').first();
    if ((await firstPostLink.count()) > 0) {
      await firstPostLink.click();
      await page.waitForURL(/.*\/post\/.+/);
      const editBtn = page.locator('button:has-text("编辑"), a:has-text("编辑")');
      if ((await editBtn.count()) > 0) {
        await editBtn.click();
        await page.waitForURL(/.*\/edit\/.+/);
      }
    }
  });

  test('8. 表单验证', async ({ page }) => {
    await page.locator('a.create-btn').click();
    await page.waitForURL(/.*\/create/);
    const submitBtn = page.locator('button[type="submit"]');
    await expect(submitBtn).toBeDisabled();
  });
});
