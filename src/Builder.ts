/**
 * Define Computer class.
 * We want to have a Computer but at first we should specify What information that PC's have.
 * This is a result product.
 */
class Computer {
  motherboard?: string;
  cpu?: string;
  ram?: string;
  gpu?: string;
  storage?: string;
}

/**
 * Specify What operation that Computer have.
 */
interface IComputerBuilder {
  InstallRam(): void;
  InstallCPU(): void;
  InstallGPU(): void;
  InstallSSD(): void;
  InstallMotherboard(): void;
  getResult(): Computer;
}

class Director {
  private builder: IComputerBuilder;

  constructor(builder: IComputerBuilder) {
    this.builder = builder;
  }

  BuildComputer(): Computer {
    this.builder.InstallMotherboard();
    this.builder.InstallCPU();
    this.builder.InstallRam();
    this.builder.InstallGPU();
    this.builder.InstallSSD();

    return this.builder.getResult();
  }
}

class GamingComputerBuilder implements IComputerBuilder {
  private computer: Computer;

  constructor() {
    this.computer = new Computer();
  }

  InstallMotherboard(): void {
    this.computer.motherboard = "ASUS ROG";
  }

  InstallCPU(): void {
    this.computer.cpu = "Intel Core i9";
  }

  InstallRam(): void {
    this.computer.ram = "32GB";
  }

  InstallGPU(): void {
    this.computer.gpu = "RTX 4060";
  }

  InstallSSD(): void {
    this.computer.storage = "2TB SSD";
  }

  getResult(): Computer {
    return this.computer;
  }
}

class OfficeComputerBuilder implements IComputerBuilder {
  private computer: Computer;

  constructor() {
    this.computer = new Computer();
  }

  InstallRam(): void {
    this.computer.ram = "8GB";
  }
  InstallCPU(): void {
    this.computer.cpu = "Core i3 12000";
  }
  InstallGPU(): void {
    this.computer.gpu = "GTX 1080";
  }
  InstallSSD(): void {
    this.computer.storage = "1TB";
  }
  InstallMotherboard(): void {
    this.computer.motherboard = "ASUS";
  }
  getResult(): Computer {
    return this.computer;
  }
}

class DeveloperComputerBuilder implements IComputerBuilder {
  private computer: Computer;
  constructor() {
    this.computer = new Computer();
  }
  InstallRam(): void {
    this.computer.ram = "16GB";
  }
  InstallCPU(): void {
    this.computer.cpu = "Core i5 12400F";
  }
  InstallGPU(): void {
    this.computer.gpu = "onboard";
  }
  InstallSSD(): void {
    this.computer.storage = "512GB";
  }
  InstallMotherboard(): void {
    this.computer.motherboard = "Lenevo";
  }
  getResult(): Computer {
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

