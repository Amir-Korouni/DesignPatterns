"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PaymentContext {
    payment;
    constructor(payment) {
        this.payment = payment;
    }
    /**
     * setPayStrategy
     */
    setPayStrategy(strategy) {
        this.payment = strategy;
    }
    payLogic() {
        this.payment.pay(1000);
        console.log("Paid successfully.");
    }
}
class CreditCard {
    pay(amount) {
        console.log(`I paid ${amount} with CreditCard.`);
    }
}
class PayPal {
    pay(amount) {
        console.log(`I paid ${amount} with PayPal.`);
    }
}
class Cryptocurrency {
    pay(amount) {
        console.log(`I paid ${amount} with Cryptocurrency.`);
    }
}
const context = new PaymentContext(new CreditCard());
context.payLogic();
console.log("");
context.setPayStrategy(new PayPal());
context.payLogic();
console.log("");
context.setPayStrategy(new Cryptocurrency());
context.payLogic();
//# sourceMappingURL=PaymentSystem.Strategy.js.map