

export class PaymentValidator {

    validate(amount:number):boolean{
        if(amount < 0 || amount > 1000){
            throw new Error("Amount cannot be negative or greater than 1000");
        }

        return true;
    }
}