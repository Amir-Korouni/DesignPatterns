"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Character {
    name;
    health;
    weapons;
    equipment;
    constructor(name, health, weapons, equipment) {
        this.name = name;
        this.health = health;
        this.weapons = weapons;
        this.equipment = equipment;
    }
    clone() {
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
//# sourceMappingURL=CharacterCloningSystem.ProtoType.js.map