import { RazorpayPayment } from "./payment-providers/razorpay";

import { StripePayment } from "./payment-providers/stripe";
import { RazorpayAdapter } from "./payment-providers/adapters/razorpay-adapter";
import { StripeAdapter } from "./payment-providers/adapters/stripe-adapter";
import { PaymentValidator } from "./payment-providers/validator";

const razorpayPayment = new RazorpayPayment();
const stripePayment = new StripePayment();
const paymentValidator = new PaymentValidator();

const razorpayAdapter = new RazorpayAdapter(razorpayPayment, paymentValidator);
const stripeAdapter = new StripeAdapter(stripePayment, paymentValidator);

razorpayAdapter.pay(100);
stripeAdapter.pay(100);