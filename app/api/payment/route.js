import Razorpay from "razorpay";

export async function POST(req) {
  try {
    const body = await req.json();

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    let order;

    if (body.type === "subscription") {
      const plan = await razorpay.plans.create({
        period: "monthly",
        interval: 1,
        item: {
          name: "LearnMade Internship Subscription",
          amount: body.amount,
          currency: "INR",
        },
      });

      const subscription = await razorpay.subscriptions.create({
        plan_id: plan.id,
        total_count: 12,
      });

      order = { id: subscription.id, amount: body.amount };
    } else {
      order = await razorpay.orders.create({
        amount: body.amount,
        currency: "INR",
        receipt: "learnmade_" + new Date().getTime(),
      });
    }

    return new Response(JSON.stringify({ order }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
