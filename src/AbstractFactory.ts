interface AbstractBtn {
  paint(): string;
}

interface AbstractCheck {
  paint(): string;
}

interface AbstraceFactory {
  createBtn(): AbstractBtn;
  createCheck(): AbstractCheck;
}

class LinuxFactory implements AbstraceFactory {
  createBtn(): AbstractBtn {
    return new LinuxBtns();
  }
  createCheck(): AbstractCheck {
    return new LinuxCheckBoxs();
  }
}

class WindowsFactory implements AbstraceFactory {
  createBtn(): AbstractBtn {
    return new WindowsBtns();
  }
  createCheck(): AbstractCheck {
    return new WindowsCheck();
  }
}

class LinuxBtns implements AbstractBtn {
  paint(): string {
    return "Now, LinuxBtns painted.";
  }
}

class LinuxCheckBoxs implements AbstractCheck {
  paint(): string {
    return "Now, Linux Checkbox painted.";
  }
}

class WindowsBtns implements AbstractBtn {
  paint(): string {
    return "Now, WindowsBtns painted.";
  }
}

class WindowsCheck implements AbstractCheck {
  paint(): string {
    return "Now, WindowsCheckbox painted.";
  }
}

function clientCode(factory: AbstraceFactory) {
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
