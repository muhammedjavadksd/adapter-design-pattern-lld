import type { IPayment, IPaymentValidator } from "../../interface";
import type { StripePayment } from "../stripe";


export class StripeAdapter implements IPayment{

    private stripePayment: StripePayment;
    private paymentValidator: IPaymentValidator;

    constructor(stripePayment:StripePayment, paymentValidator:IPaymentValidator){
        this.stripePayment = stripePayment;
        this.paymentValidator = paymentValidator;
    }

    pay(amount: number): void{
        this.paymentValidator.validate(amount)        
        this.stripePayment.payAmount(amount);
    }
}