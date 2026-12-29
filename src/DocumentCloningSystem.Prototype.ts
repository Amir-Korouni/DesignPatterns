class Documents {
  public title: string;
  public content: string;
  public author: string;
  public metadata: { createdAt: string; category: string; tags: string };
  public permission: { canRead: string; canwrite: string; canDelete: string };

  constructor(
    title: string,
    content: string,
    author: string,
    metadata: { createdAt: string; category: string; tags: string },
    permission: { canRead: string; canwrite: string; canDelete: string },
  ) {
    this.title = title;
    this.author = author;
    this.content = content;
    this.metadata = metadata;
    this.permission = permission;
  }

  public clone(): Documents {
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
  const NormalDocs = new Documents(
    "AI",
    "About How can AI change our life.",
    "Jadi",
    { createdAt: "December", category: "Technalogy", tags: "Tech, AI" },
    { canRead: "Yes", canDelete: "No", canwrite: "No" },
  );

  const ProfessionalDocs = NormalDocs.clone();

  ProfessionalDocs.title = "AI Agent";
  ProfessionalDocs.content = "How Ai Agent changes our life.";

  console.log("Normal Documents: ", NormalDocs);
  console.log();
  console.log("Professional Documents: ", ProfessionalDocs);
}

ClientCode();
