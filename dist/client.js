"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const razorpay_1 = require("./payment-providers/razorpay");
const stripe_1 = require("./payment-providers/stripe");
const razorpay_adapter_1 = require("./payment-providers/adapters/razorpay-adapter");
const stripe_adapter_1 = require("./payment-providers/adapters/stripe-adapter");
const validator_1 = require("./payment-providers/validator");
const razorpayPayment = new razorpay_1.RazorpayPayment();
const stripePayment = new stripe_1.StripePayment();
const paymentValidator = new validator_1.PaymentValidator();
const razorpayAdapter = new razorpay_adapter_1.RazorpayAdapter(razorpayPayment, paymentValidator);
const stripeAdapter = new stripe_adapter_1.StripeAdapter(stripePayment, paymentValidator);
razorpayAdapter.pay(100);
stripeAdapter.pay(100);
//# sourceMappingURL=client.js.map