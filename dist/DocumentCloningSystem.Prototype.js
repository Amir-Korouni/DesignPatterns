"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Documents {
    title;
    content;
    author;
    metadata;
    permission;
    constructor(title, content, author, metadata, permission) {
        this.title = title;
        this.author = author;
        this.content = content;
        this.metadata = metadata;
        this.permission = permission;
    }
    clone() {
        const clone = Object.create(Object.getPrototypeOf(this));
        clone.title = this.title;
        clone.content = this.content;
        clone.author = this.author;
        clone.metadata = { ...this.metadata };
        clone.permission = { ...this.permission };
        return clone;
    }
}
function ClientCode() {
    const NormalDocs = new Documents("AI", "About How can AI change our life.", "Jadi", { createdAt: "December", category: "Technalogy", tags: "Tech, AI" }, { canRead: "Yes", canDelete: "No", canwrite: "No" });
    const ProfessionalDocs = NormalDocs.clone();
    ProfessionalDocs.title = "AI Agent";
    ProfessionalDocs.content = "How Ai Agent changes our life.";
    console.log("Normal Documents: ", NormalDocs);
    console.log();
    console.log("Professional Documents: ", ProfessionalDocs);
}
ClientCode();
//# sourceMappingURL=DocumentCloningSystem.Prototype.js.map