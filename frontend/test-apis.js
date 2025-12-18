// Tester les endpoints
const endpoints = [
  'http://localhost:8081/api/auth/test',
  'http://localhost:8082/api/events/test',
  'http://localhost:8083/api/registrations/test',
  'http://localhost:8082/api/events'
];

async function testEndpoints() {
  console.log('Testing API endpoints...');
  
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint);
      const data = await response.text();
      console.log(`✅ ${endpoint}: ${data.substring(0, 50)}...`);
    } catch (error) {
      console.log(`❌ ${endpoint}: ${error.message}`);
    }
  }
}

testEndpoints();
