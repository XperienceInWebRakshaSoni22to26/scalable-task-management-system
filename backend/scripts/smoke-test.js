#!/usr/bin/env node

/**
 * Smoke Test Script for Task Management API
 * Tests: Register → Login → Create Task → Read → Update → Delete
 * Logs all HTTP request/response details for submission
 */

const http = require('http');

const BASE_URL = 'http://localhost:3000/api/v1';
const TEST_EMAIL = `smoketest-${Date.now()}@primetrade.ai`;
const TEST_PASSWORD = 'TestPass123!';

let globalToken = null;
let testTaskId = null;
const results = [];

function makeRequest(method, path, body = null, useToken = false) {
    return new Promise((resolve, reject) => {
        const fullPath = path.startsWith('/') ? path.substring(1) : path;
        const fullUrl = `${BASE_URL}/${fullPath}`;
        const url = new URL(fullUrl);
        const options = {
            hostname: url.hostname,
            port: url.port || 80,
            path: url.pathname + url.search,
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
        };

        if (useToken && globalToken) {
            options.headers['Authorization'] = `Bearer ${globalToken}`;
        }

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => (data += chunk));
            res.on('end', () => {
                try {
                    const parsed = data ? JSON.parse(data) : null;
                    resolve({ status: res.statusCode, headers: res.headers, body: parsed });
                } catch (e) {
                    resolve({ status: res.statusCode, headers: res.headers, body: data });
                }
            });
        });

        req.on('error', reject);

        if (body) {
            req.write(JSON.stringify(body));
        }

        req.end();
    });
}

async function runTests() {
    console.log('\n========================================');
    console.log('  API SMOKE TEST - Task Management');
    console.log('========================================\n');

    try {
        // 1. Register
        console.log('📝 Test 1: Register New User');
        console.log(`  Email: ${TEST_EMAIL}`);
        let res = await makeRequest('POST', '/auth/register', {
            email: TEST_EMAIL,
            password: TEST_PASSWORD,
            firstName: 'Smoke',
            lastName: 'Test',
        });
        console.log(`  Status: ${res.status} ${res.status === 201 ? '✅' : '❌'}`);
        if (res.status !== 201) {
            console.log(`  Error: ${JSON.stringify(res.body)}`);
            results.push({ test: 'Register', status: 'FAILED', code: res.status });
            return;
        }
        results.push({ test: 'Register', status: 'PASSED', code: res.status });
        console.log(`  User ID: ${res.body.id}`);

        // 2. Login
        console.log('\n🔐 Test 2: Login');
        res = await makeRequest('POST', '/auth/login', {
            email: TEST_EMAIL,
            password: TEST_PASSWORD,
        });
        console.log(`  Status: ${res.status} ${res.status === 200 ? '✅' : '❌'}`);
        if (res.status !== 200 || !res.body.accessToken) {
            console.log(`  Error: ${JSON.stringify(res.body)}`);
            results.push({ test: 'Login', status: 'FAILED', code: res.status });
            return;
        }
        globalToken = res.body.accessToken;
        results.push({ test: 'Login', status: 'PASSED', code: res.status });
        console.log(`  Token: ${globalToken.substring(0, 20)}...`);

        // 3. Get Current User
        console.log('\n👤 Test 3: Get Current User Profile');
        res = await makeRequest('GET', '/auth/me', null, true);
        console.log(`  Status: ${res.status} ${res.status === 200 ? '✅' : '❌'}`);
        if (res.status === 200) {
            results.push({ test: 'Get Profile', status: 'PASSED', code: res.status });
            console.log(`  Role: ${res.body.role}`);
        } else {
            results.push({ test: 'Get Profile', status: 'FAILED', code: res.status });
        }

        // 4. Create Task
        console.log('\n✏️  Test 4: Create Task');
        res = await makeRequest(
            'POST',
            '/tasks', {
                title: 'Complete Intern Assignment',
                description: 'Implement secure APIs and scalable backend system',
            },
            true
        );
        console.log(`  Status: ${res.status} ${res.status === 201 ? '✅' : '❌'}`);
        if (res.status !== 201 || !res.body.id) {
            console.log(`  Error: ${JSON.stringify(res.body)}`);
            results.push({ test: 'Create Task', status: 'FAILED', code: res.status });
            return;
        }
        testTaskId = res.body.id;
        results.push({ test: 'Create Task', status: 'PASSED', code: res.status });
        console.log(`  Task ID: ${testTaskId}`);
        console.log(`  Title: ${res.body.title}`);

        // 5. Read Task
        console.log('\n📖 Test 5: Read Task by ID');
        res = await makeRequest('GET', `/tasks/${testTaskId}`, null, true);
        console.log(`  Status: ${res.status} ${res.status === 200 ? '✅' : '❌'}`);
        if (res.status === 200) {
            results.push({ test: 'Read Task', status: 'PASSED', code: res.status });
            console.log(`  Title: ${res.body.title}`);
            console.log(`  Status: ${res.body.status}`);
        } else {
            results.push({ test: 'Read Task', status: 'FAILED', code: res.status });
        }

        // 6. Get All Tasks
        console.log('\n📋 Test 6: Get All Tasks');
        res = await makeRequest('GET', '/tasks', null, true);
        console.log(`  Status: ${res.status} ${res.status === 200 ? '✅' : '❌'}`);
        if (res.status === 200) {
            results.push({
                test: 'Get All Tasks',
                status: 'PASSED',
                code: res.status,
            });
            console.log(`  Count: ${res.body.length}`);
        } else {
            results.push({ test: 'Get All Tasks', status: 'FAILED', code: res.status });
        }

        // 7. Update Task
        console.log('\n🔄 Test 7: Update Task');
        res = await makeRequest(
            'PATCH',
            `/tasks/${testTaskId}`, { status: 'in-progress' },
            true
        );
        console.log(`  Status: ${res.status} ${res.status === 200 ? '✅' : '❌'}`);
        if (res.status === 200) {
            results.push({ test: 'Update Task', status: 'PASSED', code: res.status });
            console.log(`  New Status: ${res.body.status}`);
        } else {
            results.push({ test: 'Update Task', status: 'FAILED', code: res.status });
        }

        // 8. Delete Task
        console.log('\n🗑️  Test 8: Delete Task');
        res = await makeRequest('DELETE', `/tasks/${testTaskId}`, null, true);
        console.log(`  Status: ${res.status} ${res.status === 200 ? '✅' : '❌'}`);
        if (res.status === 200) {
            results.push({ test: 'Delete Task', status: 'PASSED', code: res.status });
        } else {
            results.push({ test: 'Delete Task', status: 'FAILED', code: res.status });
        }
    } catch (error) {
        console.error('\n❌ Test Error:', error.message);
        process.exit(1);
    }

    // Summary
    console.log('\n========================================');
    console.log('  SMOKE TEST SUMMARY');
    console.log('========================================\n');

    const passed = results.filter((r) => r.status === 'PASSED').length;
    const total = results.length;

    results.forEach((r) => {
        const icon = r.status === 'PASSED' ? '✅' : '❌';
        console.log(`${icon} ${r.test}: ${r.status} (HTTP ${r.code})`);
    });

    console.log(`\n**Result**: ${passed}/${total} tests passed`);

    if (passed === total) {
        console.log('\n✅ All smoke tests PASSED! API is functional.\n');
        process.exit(0);
    } else {
        console.log('\n❌ Some tests FAILED. Check logs above.\n');
        process.exit(1);
    }
}

runTests().catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
});