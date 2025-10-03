import type { IPayment, IPaymentValidator } from "../../interface";
import type { StripePayment } from "../stripe";
export declare class StripeAdapter implements IPayment {
    private stripePayment;
    private paymentValidator;
    constructor(stripePayment: StripePayment, paymentValidator: IPaymentValidator);
    pay(amount: number): void;
}
//# sourceMappingURL=stripe-adapter.d.ts.map