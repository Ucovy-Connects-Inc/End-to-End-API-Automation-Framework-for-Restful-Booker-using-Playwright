import { test, expect } from '@playwright/test';

test.describe('Booking CRUD API Tests', () => {

  test('Create Booking', async ({ request }) => {

    const payload = {
      firstname: "Rajesh",
      lastname: "QA",
      totalprice: 500,
      depositpaid: true,
      bookingdates: {
        checkin: "2025-02-01",
        checkout: "2025-02-05"
      },
      additionalneeds: "Breakfast"
    };

    const response = await request.post('/booking', {
      data: payload
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.bookingid).toBeTruthy();
    expect(body.booking.firstname).toBe(payload.firstname);
  });


  test('Get Booking', async ({ request }) => {

    // First create booking
    const createResponse = await request.post('/booking', {
      data: {
        firstname: "Test",
        lastname: "User",
        totalprice: 100,
        depositpaid: true,
        bookingdates: {
          checkin: "2025-03-01",
          checkout: "2025-03-05"
        },
        additionalneeds: "Lunch"
      }
    });

    const createBody = await createResponse.json();
    const bookingId = createBody.bookingid;

    // Now get booking
    const getResponse = await request.get(`/booking/${bookingId}`);

    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();
    expect(getBody.firstname).toBe("Test");
  });


  test('Update Booking', async ({ request }) => {

    // Create booking first
    const createRes = await request.post('/booking', {
      data: {
        firstname: "Update",
        lastname: "User",
        totalprice: 200,
        depositpaid: true,
        bookingdates: {
          checkin: "2025-04-01",
          checkout: "2025-04-05"
        },
        additionalneeds: "Dinner"
      }
    });

    const bookingId = (await createRes.json()).bookingid;

    // Generate token
    const authRes = await request.post('/auth', {
      data: {
        username: 'admin',
        password: 'password123'
      }
    });

    const token = (await authRes.json()).token;

    // Update booking
    const updateRes = await request.put(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${token}`
      },
      data: {
        firstname: "Updated",
        lastname: "User",
        totalprice: 300,
        depositpaid: false,
        bookingdates: {
          checkin: "2025-04-10",
          checkout: "2025-04-15"
        },
        additionalneeds: "Breakfast"
      }
    });

    expect(updateRes.status()).toBe(200);

    const updateBody = await updateRes.json();
    expect(updateBody.firstname).toBe("Updated");
  });


  test('Delete Booking', async ({ request }) => {

    // Create booking
    const createRes = await request.post('/booking', {
      data: {
        firstname: "Delete",
        lastname: "User",
        totalprice: 150,
        depositpaid: true,
        bookingdates: {
          checkin: "2025-05-01",
          checkout: "2025-05-05"
        },
        additionalneeds: "None"
      }
    });

    const bookingId = (await createRes.json()).bookingid;

    // Generate token
    const authRes = await request.post('/auth', {
      data: {
        username: 'admin',
        password: 'password123'
      }
    });

    const token = (await authRes.json()).token;

    // Delete booking
    const deleteRes = await request.delete(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${token}`
      }
    });

    expect(deleteRes.status()).toBe(201);

    // Validate deletion
    const getRes = await request.get(`/booking/${bookingId}`);
    expect(getRes.status()).toBe(404);
  });

});