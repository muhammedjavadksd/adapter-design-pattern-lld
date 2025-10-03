import type { IPayment, IPaymentValidator } from "../../interface";
import type { RazorpayPayment } from "../razorpay";
export declare class RazorpayAdapter implements IPayment {
    private razorpayPayment;
    private paymentValidator;
    constructor(razorpayPayment: RazorpayPayment, paymentValidator: IPaymentValidator);
    pay(amount: number): void;
}
//# sourceMappingURL=razorpay-adapter.d.ts.map