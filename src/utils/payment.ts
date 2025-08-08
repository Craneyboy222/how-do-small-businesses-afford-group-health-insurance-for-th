import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2020-08-27' });

export const createCharge = async (amount, currency, source, description) => {
  return await stripe.charges.create({
    amount,
    currency,
    source,
    description
  });
};

export const refundCharge = async (chargeId) => {
  return await stripe.refunds.create({ charge: chargeId });
};