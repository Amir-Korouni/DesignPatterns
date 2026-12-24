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
class Product1 {
    parts = [];
    listParts() {
        console.log(this.parts.join(", "));
    }
}
class ConcreteBuilder1 {
    product;
    reset() {
        this.product = new Product1();
    }
    constructor() {
        this.reset();
    }
    productPartA() {
        this.product?.parts.push("PartA1");
    }
    productPartB() {
        this.product?.parts.push("PartB1");
    }
    productPartC() {
        this.product?.parts.push("PartC1");
    }
    getProduct() {
        const result = this.product;
        this.reset();
        return result;
    }
}
class Director {
    builder;
    setBuilder(builder) {
        this.builder = builder;
    }
    buildMinimalViableProduct() {
        this.builder?.productPartA();
    }
    buildFulFeaturedProduct() {
        this.builder?.productPartA();
        this.builder?.productPartB();
        this.builder?.productPartC();
    }
}
function clientCode(director) {
    const builder = new ConcreteBuilder1();
    director.setBuilder(builder);
    console.log("Standard basic product: ");
    director.buildMinimalViableProduct();
    builder.getProduct().listParts();
    console.log("Standard Full featured product: ");
    director.buildFulFeaturedProduct();
    builder.getProduct().listParts();
    console.log("Custom product: ");
    builder.productPartA();
    builder.productPartC();
    builder.getProduct().listParts();
}
const director = new Director();
clientCode(director);
//# sourceMappingURL=main.js.map