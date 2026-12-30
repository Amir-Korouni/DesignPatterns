interface IPaymentStrategy {
  pay(amount: number): void;
}

class PaymentContext {
  private payment: IPaymentStrategy;

  constructor(payment: IPaymentStrategy) {
    this.payment = payment;
  }

  /**
   * setPayStrategy
   */
  public setPayStrategy(strategy: IPaymentStrategy) {
    this.payment = strategy;
  }

  public payLogic() {
    this.payment.pay(1000);
    console.log("Paid successfully.");
  }
}

class CreditCard implements IPaymentStrategy {
  pay(amount: number): void {
    console.log(`I paid ${amount} with CreditCard.`);
  }
}

class PayPal implements IPaymentStrategy {
  pay(amount: number): void {
    console.log(`I paid ${amount} with PayPal.`);
  }
}

class Cryptocurrency implements IPaymentStrategy {
  pay(amount: number): void {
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
