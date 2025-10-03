"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentValidator = void 0;
class PaymentValidator {
    validate(amount) {
        if (amount < 0 || amount > 1000) {
            throw new Error("Amount cannot be negative or greater than 1000");
        }
        return true;
    }
}
exports.PaymentValidator = PaymentValidator;
//# sourceMappingURL=validator.js.map