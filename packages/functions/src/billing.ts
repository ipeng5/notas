import Stripe from "stripe";
import { Resource } from "sst";
import { Util } from "@notas/core/util";
import { Billing } from "@notas/core/billing";

export const main = Util.handler(async (event) => {
  const { storage, source } = JSON.parse(event.body || "{}");
  const amount = Billing.compute(storage);
  const description = "Scratch charge";

  const stripe = new Stripe(
    // Load our secret key
    Resource.StripeSecretKey.value,
    { apiVersion: "2025-11-17.clover" }
  );

  await stripe.charges.create({
    source,
    amount,
    description,
    currency: "eur",
  });

  return JSON.stringify({ status: true });
});
