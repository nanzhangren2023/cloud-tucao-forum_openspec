import * as http from 'http';

interface TestResult {
  endpoint: string;
  method: string;
  totalRequests: number;
  successCount: number;
  failCount: number;
  avgResponseTime: number;
  minResponseTime: number;
  maxResponseTime: number;
  p95ResponseTime: number;
  requestsPerSecond: number;
}

class PerformanceTester {
  private baseUrl: string;
  private results: TestResult[] = [];

  constructor(baseUrl: string = 'http://localhost:3000') {
    this.baseUrl = baseUrl;
  }

  private makeRequest(endpoint: string, method: string = 'GET', body?: any): Promise<{ time: number; status: number }> {
    return new Promise((resolve) => {
      const url = new URL(endpoint, this.baseUrl);
      const startTime = Date.now();

      const options: http.RequestOptions = {
        hostname: url.hostname,
        port: url.port || 3000,
        path: url.pathname,
        method,
        headers: {
          'Content-Type': 'application/json',
        },
      };

      const req = http.request(options, (res) => {
        res.on('data', () => {}); // Consume response
        res.on('end', () => {
          resolve({ time: Date.now() - startTime, status: res.statusCode || 0 });
        });
      });

      req.on('error', () => {
        resolve({ time: Date.now() - startTime, status: 0 });
      });

      if (body) {
        req.write(JSON.stringify(body));
      }

      req.end();
    });
  }

  async runLoadTest(
    endpoint: string,
    method: string = 'GET',
    body?: any,
    concurrentUsers: number = 10,
    requestsPerUser: number = 10
  ): Promise<TestResult> {
    console.log(`\n🔄 负载测试: ${method} ${endpoint}`);
    console.log(`   并发用户: ${concurrentUsers}, 每用户请求: ${requestsPerUser}`);

    const responseTimes: number[] = [];
    let successCount = 0;
    let failCount = 0;

    // 创建并发用户
    const users: Promise<void>[] = [];
    for (let i = 0; i < concurrentUsers; i++) {
      users.push(
        (async (userId: number) => {
          for (let j = 0; j < requestsPerUser; j++) {
            const result = await this.makeRequest(endpoint, method, body);
            responseTimes.push(result.time);

            if (result.status >= 200 && result.status < 400) {
              successCount++;
            } else {
              failCount++;
            }

            // 模拟用户思考时间
            await new Promise((r) => setTimeout(r, Math.random() * 100));
          }
        })(i)
      );
    }

    await Promise.all(users);

    // 计算统计信息
    const sorted = responseTimes.sort((a, b) => a - b);
    const avgTime = sorted.reduce((a, b) => a + b, 0) / sorted.length;
    const p95Index = Math.floor(sorted.length * 0.95);
    const totalTime = sorted.reduce((a, b) => a + b, 0);

    const result: TestResult = {
      endpoint,
      method,
      totalRequests: sorted.length,
      successCount,
      failCount,
      avgResponseTime: Math.round(avgTime),
      minResponseTime: sorted[0],
      maxResponseTime: sorted[sorted.length - 1],
      p95ResponseTime: sorted[p95Index],
      requestsPerSecond: Math.round((sorted.length / (totalTime / 1000)) * 100) / 100,
    };

    this.results.push(result);
    return result;
  }

  printResults() {
    console.log('\n' + '='.repeat(60));
    console.log('📊 性能测试结果');
    console.log('='.repeat(60));

    for (const r of this.results) {
      console.log(`\n接口: ${r.method} ${r.endpoint}`);
      console.log(`  总请求数: ${r.totalRequests}`);
      console.log(`  成功/失败: ${r.successCount}/${r.failCount}`);
      console.log(`  平均响应时间: ${r.avgResponseTime}ms`);
      console.log(`  最小响应时间: ${r.minResponseTime}ms`);
      console.log(`  最大响应时间: ${r.maxResponseTime}ms`);
      console.log(`  P95响应时间: ${r.p95ResponseTime}ms`);
      console.log(`  吞吐量: ${r.requestsPerSecond} req/s`);
    }

    console.log('\n' + '='.repeat(60));
  }
}

// 执行性能测试
async function main() {
  const tester = new PerformanceTester();
  const testPostId = '1';
  const testCommentId = '1';

  console.log('🚀 开始 API 性能测试...\n');

  // 1. GET /api/posts - 获取帖子列表
  await tester.runLoadTest('/api/posts', 'GET', undefined, 20, 50);

  // 2. POST /api/posts - 创建帖子
  const newPostBody = {
    title: '性能测试帖子',
    content: '这是性能测试的内容，用于验证 API 的响应能力。',
    authorName: '性能测试用户',
  };
  await tester.runLoadTest('/api/posts', 'POST', newPostBody, 10, 20);

  // 3. GET /api/posts/:id - 获取单个帖子
  await tester.runLoadTest(`/api/posts/${testPostId}`, 'GET', undefined, 20, 50);

  // 4. PATCH /api/posts/:id - 更新帖子
  const updateBody = {
    title: '更新后的标题',
    content: '更新后的内容',
  };
  await tester.runLoadTest(`/api/posts/${testPostId}`, 'PATCH', updateBody, 10, 20);

  // 5. GET /api/posts/:postId/comments - 获取评论
  await tester.runLoadTest(`/api/posts/${testPostId}/comments`, 'GET', undefined, 15, 30);

  // 6. POST /api/comments - 创建评论
  const newCommentBody = {
    content: '性能测试评论',
    postId: testPostId,
    authorName: '测试用户',
  };
  await tester.runLoadTest('/api/comments', 'POST', newCommentBody, 10, 20);

  // 7. POST /api/likes - 点赞
  const likeBody = {
    targetId: testPostId,
    targetType: 'post',
  };
  await tester.runLoadTest('/api/likes', 'POST', likeBody, 10, 20);

  // 8. DELETE /api/likes/:id - 取消点赞
  await tester.runLoadTest(`/api/likes/${testCommentId}`, 'DELETE', undefined, 10, 20);

  // 打印结果
  tester.printResults();

  console.log('\n✅ 性能测试完成！');
}

main().catch(console.error);
