"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class LinuxFactory {
    createBtn() {
        return new LinuxBtns();
    }
    createCheck() {
        return new LinuxCheckBoxs();
    }
}
class WindowsFactory {
    createBtn() {
        return new WindowsBtns();
    }
    createCheck() {
        return new WindowsCheck();
    }
}
class LinuxBtns {
    paint() {
        return "Now, LinuxBtns painted.";
    }
}
class LinuxCheckBoxs {
    paint() {
        return "Now, Linux Checkbox painted.";
    }
}
class WindowsBtns {
    paint() {
        return "Now, WindowsBtns painted.";
    }
}
class WindowsCheck {
    paint() {
        return "Now, WindowsCheckbox painted.";
    }
}
function clientCode(factory) {
    const Btn = factory.createBtn();
    const CheckBox = factory.createCheck();
    console.log(Btn.paint());
    console.log(CheckBox.paint());
}
console.log("Client: Testing client code with the LinuxFactory...");
clientCode(new LinuxFactory());
console.log("");
console.log("Client: Testing client code with the Windowsfactory...");
clientCode(new WindowsFactory());
//# sourceMappingURL=AbstractFactory.js.map