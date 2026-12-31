"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ComputerFacade {
    cpu;
    memory;
    hardDrive;
    constructor(cpu, memory, hardDrive) {
        this.cpu = cpu ?? new CPU();
        this.memory = memory ?? new Memory();
        this.hardDrive = hardDrive ?? new HardDrive();
    }
    start() {
        let result = "Computer is starting...\n";
        result += this.hardDrive.read();
        result += this.memory.load();
        result += this.cpu.execute();
        return result;
    }
}
class CPU {
    execute() {
        return "CPU is executing.\n";
    }
}
class Memory {
    load() {
        return "Memory is loading.\n";
    }
}
class HardDrive {
    read() {
        return "HardDrive is reading boot data.\n";
    }
}
// Client
function client(facade) {
    console.log(facade.start());
}
const computer = new ComputerFacade();
client(computer);
//# sourceMappingURL=ComputerFacade.js.map