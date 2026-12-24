"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class SendMessage {
    Operation() {
        const Message = this.factoryMethodSend();
        return `Creator: The same creator's code has just worked with ${Message.operation()}`;
    }
}
class EmailCreator extends SendMessage {
    factoryMethodSend() {
        return new Email();
    }
}
class WhatsAppCreator extends SendMessage {
    factoryMethodSend() {
        return new WhatsApp();
    }
}
class Email {
    operation() {
        return "Email: Email was created with Email Creator.";
    }
}
class WhatsApp {
    operation() {
        return "Whats App: WhatsApp was Created with WhatsApp Creator.";
    }
}
function ClientCode(crator) {
    console.log("Client Code:");
    console.log(crator.Operation());
}
ClientCode(new EmailCreator());
ClientCode(new WhatsAppCreator());
//# sourceMappingURL=FactoryMethod.js.map