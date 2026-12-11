export const baseUrl = (process.env.BASE_URL || 'https://automationexercise.com').replace(/\/$/, '');

export function createTestUser() {
  const uniqueId = `${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  return {
    title: 'Mr.', // or 'Mrs.'
    name: `QA User ${uniqueId}`,
    email: `qa_user_${uniqueId}@example.com`,
    password: 'TestPassword123!',
    dob: {
      day: '15',
      month: '6',
      year: '1998',
    },
    firstName: 'Test',
    lastName: 'User',
    address: '123 Test Street',
    country: 'Canada',
    state: 'Ontario',
    city: 'Toronto',
    zipCode: 'M5V 2T6',
    mobileNumber: '9800000000',
  };
}