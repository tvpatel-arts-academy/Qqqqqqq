const Razorpay = require("razorpay");

exports.handler = async function (event, context) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  const { order_id } = JSON.parse(event.body);

  const razorpay = new Razorpay({
    key_id: process.env.rzp_live_Ti8yUlmizTXXbC,
    key_secret: process.env.v9ZqjijeOOPEap8IGbKM18XR,
  });

  try {
    // 🔹 Step 1: Order ke payments fetch karo
    const payments = await razorpay.orders.fetchPayments(order_id);

    if (!payments.items || payments.items.length === 0) {
      return { statusCode: 404, body: JSON.stringify({ error: "No payments found for this order" }) };
    }

    const paymentId = payments.items[0].id; // pehla payment ID

    // 🔹 Step 2: Full refund trigger karo
    const refund = await razorpay.payments.refund(paymentId);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Full refund done",
        order_id,
        payment_id: paymentId,
        refund,
      }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
