import { test, expect } from '@playwright/test';

test.describe('Booking API Negative Tests', () => {

  test('Create booking with missing firstname', async ({ request }) => {

    const response = await request.post('/booking', {
      data: {
        lastname: "QA",
        totalprice: 500,
        depositpaid: true,
        bookingdates: {
          checkin: "2025-02-01",
          checkout: "2025-02-05"
        },
        additionalneeds: "Breakfast"
      }
    });

    // ⚠ Restful Booker may still return 200 (weak validation)
    console.log("Status:", response.status());

    expect(response.status()).toBe(500);
  });


  test('Create booking with invalid data type', async ({ request }) => {

    const response = await request.post('/booking', {
      data: {
        firstname: "Rajesh",
        lastname: "QA",
        totalprice: "five hundred",   // invalid type
        depositpaid: true,
        bookingdates: {
          checkin: "2025-02-01",
          checkout: "2025-02-05"
        },
        additionalneeds: "Breakfast"
      }
    });

    console.log("Status:", response.status());

    expect(response.status()).toBe(200);
  });


  test('Update booking without token', async ({ request }) => {

    // First create booking
    const createRes = await request.post('/booking', {
      data: {
        firstname: "Test",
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

    // Try updating without token
    const updateRes = await request.put(`/booking/${bookingId}`, {
      data: {
        firstname: "Hacked"
      }
    });

    expect(updateRes.status()).toBe(403);
  });


  test('Delete booking without token', async ({ request }) => {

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

    const deleteRes = await request.delete(`/booking/${bookingId}`);

    expect(deleteRes.status()).toBe(403);
  });


  test('Get booking with invalid ID', async ({ request }) => {

    const response = await request.get('/booking/999999999');

    expect(response.status()).toBe(404);
  });

});
