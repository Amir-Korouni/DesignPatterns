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

//   /**
//    * Also note that, despite its name, the Creator's primary responsibility is
//    * not creating products. Usually, it contains some core business logic that
//    * relies on Product objects, returned by the factory method. Subclasses can
//    * indirectly change that business logic by overriding the factory method
//    * and returning a different type of product from it.
//    */
//   public someOperation(): string {
//     // Call the factory method to create a Product object.
//     const product = this.factoryMethod();
//     // Now, use the product.
//     return `Creator: The same creator's code has just worked with ${product.operation()}`;
//   }
// }

// /**
//  * Concrete Creators override the factory method in order to change the
//  * resulting product's type.
//  */
// class ConcreteCreator1 extends Creator {
//   /**
//    * Note that the signature of the method still uses the abstract product
//    * type, even though the concrete product is actually returned from the
//    * method. This way the Creator can stay independent of concrete product
//    * classes.
//    */
//   public factoryMethod(): Product {
//     return new ConcreteProduct1();
//   }
// }

// class ConcreteCreator2 extends Creator {
//   public factoryMethod(): Product {
//     return new ConcreteProduct2();
//   }
// }

// /**
//  * The Product interface declares the operations that all concrete products must
//  * implement.
//  */
// interface Product {
//   operation(): string;
// }

// /**
//  * Concrete Products provide various implementations of the Product interface.
//  */
// class ConcreteProduct1 implements Product {
//   public operation(): string {
//     return "{Result of the ConcreteProduct1}";
//   }
// }

// class ConcreteProduct2 implements Product {
//   public operation(): string {
//     return "{Result of the ConcreteProduct2}";
//   }
// }

// /**
//  * The client code works with an instance of a concrete creator, albeit through
//  * its base interface. As long as the client keeps working with the creator via
//  * the base interface, you can pass it any creator's subclass.
//  */
// function clientCode(creator: Creator) {
//   // ...
//   console.log(
//     "Client: I'm not aware of the creator's class, but it still works.",
//   );
//   console.log(creator.someOperation());
//   // ...
// }

// /**
//  * The Application picks a creator's type depending on the configuration or
//  * environment.
//  */
// console.log("App: Launched with the ConcreteCreator1.");
// clientCode(new ConcreteCreator1());
// console.log("");

// console.log("App: Launched with the ConcreteCreator2.");
// clientCode(new ConcreteCreator2());

// ===================================================================
// Builder

// interface Builder {
//   productPartA(): void;
//   productPartB(): void;
//   productPartC(): void;
// }

// class Product1 {
//   public parts: string[] = [];
//   public listParts(): void {
//     console.log(this.parts.join(", "));
//   }
// }

// class ConcreteBuilder1 implements Builder {
//   private product: Product1 | undefined;

//   public reset(): void {
//     this.product = new Product1();
//   }

//   constructor() {
//     this.reset();
//   }
//   productPartA(): void {
//     this.product?.parts.push("PartA1");
//   }
//   productPartB(): void {
//     this.product?.parts.push("PartB1");
//   }
//   productPartC(): void {
//     this.product?.parts.push("PartC1");
//   }

//   public getProduct(): Product1 {
//     const result = this.product;
//     this.reset();
//     return result!;
//   }
// }

// class Director {
//   private builder: Builder | undefined;

//   public setBuilder(builder: Builder): void {
//     this.builder = builder;
//   }

//   public buildMinimalViableProduct(): void {
//     this.builder?.productPartA();
//   }

//   public buildFulFeaturedProduct(): void {
//     this.builder?.productPartA();
//     this.builder?.productPartB();
//     this.builder?.productPartC();
//   }
// }

// function clientCode(director: Director) {
//   const builder = new ConcreteBuilder1();
//   director.setBuilder(builder);

//   console.log("Standard basic product: ");
//   director.buildMinimalViableProduct();
//   builder.getProduct().listParts();

//   console.log("Standard Full featured product: ");
//   director.buildFulFeaturedProduct();
//   builder.getProduct().listParts();

//   console.log("Custom product: ");
//   builder.productPartA();
//   builder.productPartC();
//   builder.getProduct().listParts();
// }

// const director = new Director();
// clientCode(director);

// =======================================================================
// Prototype

// class ProtoType {
//   public primitive: any;
//   public component: object | undefined;
//   public circularReference: ComponentWithBackReference | undefined;

//   public clone(): this {
//     const clone = Object.create(this);

//     clone.component = Object.create(this.component!);

//     clone.circularReference = new ComponentWithBackReference(clone);

//     return clone;
//   }
// }

// class ComponentWithBackReference {
//   public prototype: any;

//   constructor(proto: ProtoType) {
//     this.prototype = proto;
//   }
// }

// function clientCode() {
//   const p1 = new ProtoType();
//   p1.primitive = 245;
//   p1.component = new Date();
//   p1.circularReference = new ComponentWithBackReference(p1);

//   const p2 = p1.clone();
//   if (p1.primitive === p2.primitive) {
//     console.log(
//       "Primitive field values have been carried over to a clone. Yay!",
//     );
//   } else {
//     console.log("Primitive field values have not been copied. Booo!");
//   }
//   if (p1.component === p2.component) {
//     console.log("Simple component has not been cloned. Booo!");
//   } else {
//     console.log("Simple component has been cloned. Yay!");
//   }

//   if (p1.circularReference === p2.circularReference) {
//     console.log("Component with back reference has not been cloned. Booo!");
//   } else {
//     console.log("Component with back reference has been cloned. Yay!");
//   }

//   if (p1.circularReference.prototype === p2.circularReference!.prototype) {
//     console.log(
//       "Component with back reference is linked to original object. Booo!",
//     );
//   } else {
//     console.log("Component with back reference is linked to the clone. Yay!");
//   }
// }

// clientCode();

// =============================================================================================
// Strategy

// interface IStrategy {
//   doAlgorithm(data: string[]): string[];
// }

// class Context {
//   private strategy: IStrategy;

//   constructor(strategy: IStrategy) {
//     this.strategy = strategy;
//   }

//   /**
//    * setStrategy
//    */
//   public setStrategy(strategy: IStrategy) {
//     this.strategy = strategy;
//   }

//   /**
//    * doSomeBusinessLogic
//    */
//   public doSomeBusinessLogic() {
//     console.log(
//       "Context: Sorting data using the strategy (not sure how it'll do it)",
//     );
//     const result = this.strategy.doAlgorithm(["a", "b", "c", "d", "e"]);
//     console.log(result.join(","));
//   }
// }

// class ConcreteStrategyA implements IStrategy {
//   public doAlgorithm(data: string[]): string[] {
//     return data.sort();
//   }
// }

// class ConcreteStrategyB implements IStrategy {
//   doAlgorithm(data: string[]): string[] {
//     return data.reverse();
//   }
// }

// const context = new Context(new ConcreteStrategyA());
// console.log("Client: Strategy is set to normal sorting.");
// context.doSomeBusinessLogic();

// console.log(" ");

// console.log("Client: Strategy is set to reverse sorting.");
// context.setStrategy(new ConcreteStrategyB());
// context.doSomeBusinessLogic();

// ====================================================================
// Facade

class Facade {
  protected subsystem1: Subsystem1;
  protected subsystem2: Subsystem2;

  constructor(subsystem1?: Subsystem1, subsystem2?: Subsystem2) {
    this.subsystem1 = subsystem1 || new Subsystem1();
    this.subsystem2 = subsystem2 || new Subsystem2();
  }

  /**
   * operation
   */
  public operation(): string {
    let result = "Facade initializes subsystems:\n";
    result += this.subsystem1.operation1();
    result += this.subsystem2.operation1();
    result += "Facade orders subsystems to perform the action:\n";
    result += this.subsystem1.operationN();
    result += this.subsystem2.operationZ();

    return result;
  }
}

class Subsystem1 {
  public operation1(): string {
    return "Subsystem1: Ready!\n";
  }

  public operationN(): string {
    return "Subsystem1: Go!\n";
  }
}

class Subsystem2 {
  public operation1(): string {
    return "Subsystem2: Get ready!\n";
  }

  public operationZ(): string {
    return "Subsystem2: Fire!";
  }
}

function clientCode(facade: Facade) {
  console.log(facade.operation());
}

const subsystem1 = new Subsystem1();
const subsystem2 = new Subsystem2();
const facade = new Facade(subsystem1, subsystem2);
clientCode(facade);
