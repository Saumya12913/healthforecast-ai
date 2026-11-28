import http from 'http';
import app, { startServer } from '../server.js';
import { connectDB } from '../database/db.js';
import { seedDatabase } from '../seeds/seedData.js';

const TEST_PORT = 5055;

function makeRequest(path, method = 'GET', body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const reqHeaders = {
      ...headers,
      ...(payload ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) } : {})
    };

    const req = http.request({
      hostname: '127.0.0.1',
      port: TEST_PORT,
      path,
      method,
      headers: reqHeaders
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch { json = data; }
        resolve({ status: res.statusCode, body: json });
      });
    });

    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function runTests() {
  console.log('\n======================================================');
  console.log('   HealthForecast AI – Backend Test Suite Execution   ');
  console.log('======================================================\n');

  const server = await startServer(TEST_PORT);

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`[PASS] ${message}`);
      passed++;
    } else {
      console.error(`[FAIL] ${message}`);
      failed++;
    }
  }

  try {
    // 1. Health check
    const health = await makeRequest('/health');
    assert(health.status === 200 && health.body.status === 'HEALTHY', 'Health check endpoint returns 200 HEALTHY');

    // 2. Login all 4 roles
    const roles = [
      ['doctor@healthforecast.ai', 'Doctor@123', 'DOCTOR'],
      ['admin@hospital.org', 'Admin@123', 'HOSPITAL_ADMIN'],
      ['researcher@healthforecast.ai', 'Research@123', 'RESEARCHER'],
      ['sysadmin@healthforecast.ai', 'Sysadmin@123', 'SYSTEM_ADMIN']
    ];

    const tokens = {};
    for (const [email, pwd, expectedRole] of roles) {
      const res = await makeRequest('/api/auth/login', 'POST', { email, password: pwd });
      assert(res.status === 200 && res.body.user.role === expectedRole, `Login successful for ${expectedRole} (${email})`);
      tokens[expectedRole] = res.body.access_token;
    }

    // 3. RBAC: Doctor cannot access User Management (/api/users)
    const doctorUsersAttempt = await makeRequest('/api/users', 'GET', null, {
      Authorization: `Bearer ${tokens['DOCTOR']}`
    });
    assert(doctorUsersAttempt.status === 403, 'RBAC: Doctor restricted from /api/users (HTTP 403 Forbidden)');

    // 4. RBAC: System Admin CAN access User Management
    const adminUsersAttempt = await makeRequest('/api/users', 'GET', null, {
      Authorization: `Bearer ${tokens['SYSTEM_ADMIN']}`
    });
    assert(adminUsersAttempt.status === 200 && Array.isArray(adminUsersAttempt.body), 'RBAC: System Admin allowed access to /api/users');

    // 5. RBAC: Healthcare Researcher receives de-identified / anonymized records
    const researcherPatients = await makeRequest('/api/patients', 'GET', null, {
      Authorization: `Bearer ${tokens['RESEARCHER']}`
    });
    assert(researcherPatients.status === 200 && researcherPatients.body.length > 0, 'Researcher receives patient records');
    const firstPt = researcherPatients.body[0];
    assert(firstPt.isAnonymized === true && firstPt.firstName === 'De-identified', 'RBAC: Researcher patient records are strictly de-identified (HIPAA/IRB compliant)');

    // 6. ML Prediction Endpoint
    const predResp = await makeRequest('/api/predictions/predict', 'POST', {
      timeInHospital: 7,
      numLabProcedures: 60,
      numMedications: 24,
      numberEmergency: 2,
      numberInpatient: 2,
      numberDiagnoses: 9,
      a1cResult: '>8',
      insulin: 'Up',
      change: 'Ch'
    }, {
      Authorization: `Bearer ${tokens['DOCTOR']}`
    });
    assert(predResp.status === 200, 'ML Prediction API returns HTTP 200');
    assert(predResp.body.riskTier === 'HIGH', 'ML Prediction correctly identifies high-risk multimorbid profile');
    assert(predResp.body.topContributingFeatures.length > 0, 'Explainable AI calculates feature contributions');
    assert(predResp.body.clinicalRecommendations.length > 0, 'Clinical decision support recommendations generated');

    // 7. What-If Risk Simulator
    const baseline = {
      timeInHospital: 7,
      numMedications: 22,
      numberEmergency: 2,
      a1cResult: '>8',
      insulin: 'Up'
    };
    const modified = {
      ...baseline,
      timeInHospital: 3,
      numMedications: 12,
      a1cResult: 'Norm',
      insulin: 'Steady'
    };
    const whatIfResp = await makeRequest('/api/predictions/what-if', 'POST', { baseline, modified }, {
      Authorization: `Bearer ${tokens['DOCTOR']}`
    });
    assert(whatIfResp.status === 200, 'What-If Risk Simulator API returns HTTP 200');
    assert(whatIfResp.body.riskDelta < 0, 'What-If Simulator shows negative risk delta (risk reduction) for therapeutic optimization');

    // 8. Analytics Overview & Trajectory
    const analyticsResp = await makeRequest('/api/analytics/overview', 'GET', null, {
      Authorization: `Bearer ${tokens['HOSPITAL_ADMIN']}`
    });
    assert(analyticsResp.status === 200 && analyticsResp.body.totalPatients > 0, 'Analytics Overview API functional');

    // 9. Smart Discharge Readiness Checklist
    const allPatients = await makeRequest('/api/patients', 'GET', null, {
      Authorization: `Bearer ${tokens['SYSTEM_ADMIN']}`
    });
    const ptDossier = await makeRequest(`/api/patients/${allPatients.body[0].id}`, 'GET', null, {
      Authorization: `Bearer ${tokens['SYSTEM_ADMIN']}`
    });
    if (ptDossier.body.admissions && ptDossier.body.admissions.length > 0) {
      const admId = ptDossier.body.admissions[0]._id;
      const chkUpdate = await makeRequest(`/api/discharge/${admId}`, 'PUT', {
        documentationDone: true,
        medReconciliationDone: true,
        followUpBooked: true,
        patientEducationDone: true,
        pendingTestsCleared: true
      }, {
        Authorization: `Bearer ${tokens['DOCTOR']}`
      });
      assert(chkUpdate.status === 200 && chkUpdate.body.readinessStatus === 'READY', 'Smart Discharge Readiness Checklist updates to READY on completion');
    }

    console.log(`\n======================================================`);
    console.log(` Test Summary: ${passed} Passed, ${failed} Failed`);
    console.log(`======================================================\n`);

    server.close(() => {
      process.exit(failed > 0 ? 1 : 0);
    });
  } catch (err) {
    console.error('Test execution exception:', err);
    if (server) server.close();
    process.exit(1);
  }
}

runTests();
