"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Define Computer class.
 * We want to have a Computer but at first we should specify What information that PC's have.
 * This is a result product.
 */
class Computer {
    motherboard;
    cpu;
    ram;
    gpu;
    storage;
}
class Director {
    builder;
    constructor(builder) {
        this.builder = builder;
    }
    BuildComputer() {
        this.builder.InstallMotherboard();
        this.builder.InstallCPU();
        this.builder.InstallRam();
        this.builder.InstallGPU();
        this.builder.InstallSSD();
        return this.builder.getResult();
    }
}
class GamingComputerBuilder {
    computer;
    constructor() {
        this.computer = new Computer();
    }
    InstallMotherboard() {
        this.computer.motherboard = "ASUS ROG";
    }
    InstallCPU() {
        this.computer.cpu = "Intel Core i9";
    }
    InstallRam() {
        this.computer.ram = "32GB";
    }
    InstallGPU() {
        this.computer.gpu = "RTX 4060";
    }
    InstallSSD() {
        this.computer.storage = "2TB SSD";
    }
    getResult() {
        return this.computer;
    }
}
class OfficeComputerBuilder {
    computer;
    constructor() {
        this.computer = new Computer();
    }
    InstallRam() {
        this.computer.ram = "8GB";
    }
    InstallCPU() {
        this.computer.cpu = "Core i3 12000";
    }
    InstallGPU() {
        this.computer.gpu = "GTX 1080";
    }
    InstallSSD() {
        this.computer.storage = "1TB";
    }
    InstallMotherboard() {
        this.computer.motherboard = "ASUS";
    }
    getResult() {
        return this.computer;
    }
}
class DeveloperComputerBuilder {
    computer;
    constructor() {
        this.computer = new Computer();
    }
    InstallRam() {
        this.computer.ram = "16GB";
    }
    InstallCPU() {
        this.computer.cpu = "Core i5 12400F";
    }
    InstallGPU() {
        this.computer.gpu = "onboard";
    }
    InstallSSD() {
        this.computer.storage = "512GB";
    }
    InstallMotherboard() {
        this.computer.motherboard = "Lenevo";
    }
    getResult() {
        return this.computer;
    }
}
function clientCode() {
    const developerBuilder = new DeveloperComputerBuilder();
    const director = new Director(developerBuilder);
    const developerPC = director.BuildComputer();
    console.log(developerPC);
}
clientCode();
//# sourceMappingURL=Builder.js.map