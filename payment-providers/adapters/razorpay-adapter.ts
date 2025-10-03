import type { IPayment, IPaymentValidator } from "../../interface";
import type { RazorpayPayment } from "../razorpay";


export class RazorpayAdapter implements IPayment{

    private razorpayPayment: RazorpayPayment;
    private paymentValidator: IPaymentValidator;

    constructor(razorpayPayment:RazorpayPayment, paymentValidator:IPaymentValidator){
        this.razorpayPayment = razorpayPayment;
        this.paymentValidator = paymentValidator;
    }

    pay(amount: number): void{
        this.paymentValidator.validate(amount)        
        this.razorpayPayment.payAmountToRazorpay(amount);
    }
}