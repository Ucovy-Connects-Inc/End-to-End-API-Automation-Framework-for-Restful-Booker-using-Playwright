import { test, expect } from '@playwright/test';

test('Create Booking - Positive Flow', async ({ request }) => {

  const bookingPayload = {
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
    data: bookingPayload
  });

  // ✅ Status validation
  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  console.log(responseBody);

  // ✅ Validate bookingId exists
  expect(responseBody.bookingid).toBeTruthy();

  // ✅ Validate response data matches request
  expect(responseBody.booking.firstname).toBe(bookingPayload.firstname);
  expect(responseBody.booking.lastname).toBe(bookingPayload.lastname);
  expect(responseBody.booking.totalprice).toBe(bookingPayload.totalprice);
});
