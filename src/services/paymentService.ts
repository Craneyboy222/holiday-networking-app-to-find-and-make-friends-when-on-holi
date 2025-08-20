import Stripe from 'stripe';
const stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });

export class PaymentService {
  async createPaymentIntent(amount: number, currency: string) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency,
      });
      return paymentIntent;
    } catch (error) {
      console.error('Error creating payment intent:', error);
      throw new Error('Payment processing error');
    }
  }

  async handleWebhook(req: Request, res: Response) {
    const sig = req.headers['stripe-signature'];
    try {
      const event = stripe.webhooks.constructEvent(req.body, sig, 'your-webhook-secret');
      // Handle the event
      res.json({ received: true });
    } catch (error) {
      console.error('Webhook error:', error);
      res.status(400).send(`Webhook Error: ${error.message}`);
    }
  }
}