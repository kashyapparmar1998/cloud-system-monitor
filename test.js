const { getSystemMetrics } = require('./app');

console.log('Running System Monitor Unit Tests...');

const metrics = getSystemMetrics();

if (!metrics.status || metrics.status !== 'ONLINE') {
  throw new Error('Test Failed: Status should be ONLINE');
}

if (!metrics.totalMemoryGB || isNaN(metrics.totalMemoryGB)) {
  throw new Error('Test Failed: Total Memory is invalid');
}

if (!metrics.platform) {
  throw new Error('Test Failed: Platform info is missing');
}

console.log('✅ All Unit Tests Passed Successfully!');
