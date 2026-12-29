class Character {
  public name: string;
  public health: number;
  public weapons: string[];
  public equipment: { armor: string };

  constructor(
    name: string,
    health: number,
    weapons: string[],
    equipment: { armor: string },
  ) {
    this.name = name;
    this.health = health;
    this.weapons = weapons;
    this.equipment = equipment;
  }

  public clone(): Character {
    const clone = Object.create(Object.getPrototypeOf(this));

    clone.name = this.name;
    clone.health = this.health;

    clone.weapons = [...this.weapons];
    clone.equipment = { ...this.equipment };

    return clone;
  }
}

function clientCode() {
  const General = new Character("General", 100, ["War Sword", "War Shield"], {
    armor: "Heavy",
  });

  // Clone original character
  const MajorGeneral = General.clone();

  // Modify clone
  MajorGeneral.name = "Major General";
  MajorGeneral.health = 150;
  MajorGeneral.weapons.push("Bow");
  MajorGeneral.equipment.armor = "Light";

  console.log("Original:", General);
  console.log("Clone:", MajorGeneral);
}

clientCode();
