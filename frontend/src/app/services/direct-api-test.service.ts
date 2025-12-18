import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DirectApiTestService {
  
  async testApiDirectly(): Promise<any> {
    console.log('Testing API directly with fetch...');
    
    try {
      // Test 1: Test endpoint
      const testResponse = await fetch('http://localhost:8082/api/events/test');
      console.log('Test endpoint status:', testResponse.status);
      console.log('Test endpoint response:', await testResponse.text());
      
      // Test 2: Events data
      const eventsResponse = await fetch('http://localhost:8082/api/events');
      console.log('Events endpoint status:', eventsResponse.status);
      const eventsData = await eventsResponse.json();
      console.log('Events data:', eventsData);
      
      return {
        testEndpoint: { status: testResponse.status, ok: testResponse.ok },
        eventsEndpoint: { status: eventsResponse.status, ok: eventsResponse.ok, data: eventsData }
      };
    } catch (error: any) {
      console.error('Direct API test failed:', error);
      return { error: error.message };
    }
  }
}
