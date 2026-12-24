interface Msg {
  operation(): string;
}

abstract class SendMessage {
  public abstract factoryMethodSend(): Msg;

  public Operation() {
    const Message = this.factoryMethodSend();
    return `Creator: The same creator's code has just worked with ${Message.operation()}`;
  }
}

class EmailCreator extends SendMessage {
  public factoryMethodSend(): Msg {
    return new Email();
  }
}

class WhatsAppCreator extends SendMessage {
  public factoryMethodSend(): Msg {
    return new WhatsApp();
  }
}

class Email implements Msg {
  operation(): string {
    return "Email: Email was created with Email Creator.";
  }
}

class WhatsApp implements Msg {
  operation(): string {
    return "Whats App: WhatsApp was Created with WhatsApp Creator.";
  }
}

function ClientCode(crator: SendMessage) {
  console.log("Client Code:");
  console.log(crator.Operation());
}

ClientCode(new EmailCreator());

ClientCode(new WhatsAppCreator());
