"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Character {
    name;
    CharacterClass;
    weapon;
    armor;
    health;
    skills;
}
class Director {
    character;
    constructor(charac) {
        this.character = charac;
    }
    createCharacter() {
        this.character.setName();
        this.character.setCharacterClass();
        this.character.setArmor();
        this.character.setSkills();
        this.character.setWeapon();
        this.character.setHealth();
        return this.character.displayResult();
    }
}
class WarriorCharacter {
    character;
    constructor() {
        this.character = new Character();
    }
    setName() {
        this.character.name = "AmirSajadian";
    }
    setCharacterClass() {
        this.character.CharacterClass = "Attacker";
    }
    setWeapon() {
        this.character.weapon = "Sword";
    }
    setArmor() {
        this.character.armor = "3";
    }
    setHealth() {
        this.character.health = "100";
    }
    setSkills() {
        this.character.skills = "Speed ​​Sword";
    }
    displayResult() {
        return this.character;
    }
}
class DoumbleDore {
    character;
    constructor() {
        this.character = new Character();
    }
    setName() {
        this.character.name = "DoumbleDore";
    }
    setCharacterClass() {
        this.character.CharacterClass = "Wizard";
    }
    setWeapon() {
        this.character.weapon = "Magic Wand";
    }
    setArmor() {
        this.character.armor = "3";
    }
    setHealth() {
        this.character.health = "100";
    }
    setSkills() {
        this.character.skills = "The Wise Wizard";
    }
    displayResult() {
        return this.character;
    }
}
class Sina {
    character;
    constructor() {
        this.character = new Character();
    }
    setName() {
        this.character.name = "Sina";
    }
    setCharacterClass() {
        this.character.CharacterClass = "Salt shaker";
    }
    setWeapon() {
        this.character.weapon = "Gold Sword";
    }
    setArmor() {
        this.character.armor = "3";
    }
    setHealth() {
        this.character.health = "100";
    }
    setSkills() {
        this.character.skills = "Salt Sword,Rubbing salt into an enemy's wounds";
    }
    displayResult() {
        return this.character;
    }
}
class SnowBall {
    character;
    constructor() {
        this.character = new Character();
    }
    setName() {
        this.character.name = "Farjam-SnowBall";
    }
    setCharacterClass() {
        this.character.CharacterClass = "Defender";
    }
    setWeapon() {
        this.character.weapon = "SnowBall";
    }
    setArmor() {
        this.character.armor = "2";
    }
    setHealth() {
        this.character.health = "100";
    }
    setSkills() {
        this.character.skills = "Throwing a snowball";
    }
    displayResult() {
        return this.character;
    }
}
function clientCode() {
    // Warrior
    const warriorBuilder = new WarriorCharacter();
    const warriorDirector = new Director(warriorBuilder);
    const warrior = warriorDirector.createCharacter();
    // Dumbledore
    const wizardBuilder = new DoumbleDore();
    const wizardDirector = new Director(wizardBuilder);
    const wizard = wizardDirector.createCharacter();
    // Sina
    const sinaBuilder = new Sina();
    const sinaDirector = new Director(sinaBuilder);
    const sina = sinaDirector.createCharacter();
    // SnowBall
    const snowBallBuilder = new SnowBall();
    const snowBallDirector = new Director(snowBallBuilder);
    const snowBall = snowBallDirector.createCharacter();
    console.log("Warrior:", warrior);
    console.log("Wizard:", wizard);
    console.log("Sina:", sina);
    console.log("SnowBall:", snowBall);
}
clientCode();
//# sourceMappingURL=BuilderGameCharacter.js.map