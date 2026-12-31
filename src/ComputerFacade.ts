class ComputerFacade {
  private readonly cpu: CPU;
  private readonly memory: Memory;
  private readonly hardDrive: HardDrive;

  constructor(cpu?: CPU, memory?: Memory, hardDrive?: HardDrive) {
    this.cpu = cpu ?? new CPU();
    this.memory = memory ?? new Memory();
    this.hardDrive = hardDrive ?? new HardDrive();
  }

  public start(): string {
    let result = "Computer is starting...\n";

    result += this.hardDrive.read();
    result += this.memory.load();
    result += this.cpu.execute();

    return result;
  }
}

class CPU {
  public execute(): string {
    return "CPU is executing.\n";
  }
}

class Memory {
  public load(): string {
    return "Memory is loading.\n";
  }
}

class HardDrive {
  public read(): string {
    return "HardDrive is reading boot data.\n";
  }
}

// Client
function client(facade: ComputerFacade) {
  console.log(facade.start());
}

const computer = new ComputerFacade();

client(computer);
