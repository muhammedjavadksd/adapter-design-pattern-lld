"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StripeAdapter = void 0;
class StripeAdapter {
    stripePayment;
    paymentValidator;
    constructor(stripePayment, paymentValidator) {
        this.stripePayment = stripePayment;
        this.paymentValidator = paymentValidator;
    }
    pay(amount) {
        this.paymentValidator.validate(amount);
        this.stripePayment.payAmount(amount);
    }
}
exports.StripeAdapter = StripeAdapter;
//# sourceMappingURL=stripe-adapter.js.map