"use strict";
// /**
//  * The Creator class declares the factory method that is supposed to return an
//  * object of a Product class. The Creator's subclasses usually provide the
//  * implementation of this method.
//  */
// abstract class Creator {
//   /**
//    * Note that the Creator may also provide some default implementation of the
//    * factory method.
//    */
//   public abstract factoryMethod(): Product;
Object.defineProperty(exports, "__esModule", { value: true });
class Context {
    strategy;
    constructor(strategy) {
        this.strategy = strategy;
    }
    /**
     * setStrategy
     */
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    /**
     * doSomeBusinessLogic
     */
    doSomeBusinessLogic() {
        console.log("Context: Sorting data using the strategy (not sure how it'll do it)");
        const result = this.strategy.doAlgorithm(["a", "b", "c", "d", "e"]);
        console.log(result.join(","));
    }
}
class ConcreteStrategyA {
    doAlgorithm(data) {
        return data.sort();
    }
}
class ConcreteStrategyB {
    doAlgorithm(data) {
        return data.reverse();
    }
}
const context = new Context(new ConcreteStrategyA());
console.log("Client: Strategy is set to normal sorting.");
context.doSomeBusinessLogic();
console.log(" ");
console.log("Client: Strategy is set to reverse sorting.");
context.setStrategy(new ConcreteStrategyB());
context.doSomeBusinessLogic();
//# sourceMappingURL=main.js.map