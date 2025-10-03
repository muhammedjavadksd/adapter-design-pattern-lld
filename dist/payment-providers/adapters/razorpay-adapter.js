"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RazorpayAdapter = void 0;
class RazorpayAdapter {
    razorpayPayment;
    paymentValidator;
    constructor(razorpayPayment, paymentValidator) {
        this.razorpayPayment = razorpayPayment;
        this.paymentValidator = paymentValidator;
    }
    pay(amount) {
        this.paymentValidator.validate(amount);
        this.razorpayPayment.payAmountToRazorpay(amount);
    }
}
exports.RazorpayAdapter = RazorpayAdapter;
//# sourceMappingURL=razorpay-adapter.js.map