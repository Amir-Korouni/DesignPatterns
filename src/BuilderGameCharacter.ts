class Character {
  name?: string;
  CharacterClass?: string;
  weapon?: string;
  armor?: string;
  health?: string;
  skills?: string;
}

interface ICharacterBuilder {
  setName(): void;
  setCharacterClass(): void;
  setWeapon(): void;
  setArmor(): void;
  setHealth(): void;
  setSkills(): void;

  displayResult(): Character;
}

class Director {
  private character: ICharacterBuilder;
  constructor(charac: ICharacterBuilder) {
    this.character = charac;
  }

  createCharacter(): Character {
    this.character.setName();
    this.character.setCharacterClass();
    this.character.setArmor();
    this.character.setSkills();
    this.character.setWeapon();
    this.character.setHealth();

    return this.character.displayResult();
  }
}

class WarriorCharacter implements ICharacterBuilder {
  private character: Character;

  constructor() {
    this.character = new Character();
  }

  setName(): void {
    this.character.name = "AmirSajadian";
  }
  setCharacterClass(): void {
    this.character.CharacterClass = "Attacker";
  }
  setWeapon(): void {
    this.character.weapon = "Sword";
  }
  setArmor(): void {
    this.character.armor = "3";
  }
  setHealth(): void {
    this.character.health = "100";
  }
  setSkills(): void {
    this.character.skills = "Speed ​​Sword";
  }
  displayResult(): Character {
    return this.character;
  }
}

class DoumbleDore implements ICharacterBuilder {
  private character: Character;

  constructor() {
    this.character = new Character();
  }

  setName(): void {
    this.character.name = "DoumbleDore";
  }
  setCharacterClass(): void {
    this.character.CharacterClass = "Wizard";
  }
  setWeapon(): void {
    this.character.weapon = "Magic Wand";
  }
  setArmor(): void {
    this.character.armor = "3";
  }
  setHealth(): void {
    this.character.health = "100";
  }
  setSkills(): void {
    this.character.skills = "The Wise Wizard";
  }
  displayResult(): Character {
    return this.character;
  }
}

class Sina implements ICharacterBuilder {
  private character: Character;
  constructor() {
    this.character = new Character();
  }
  setName(): void {
    this.character.name = "Sina";
  }
  setCharacterClass(): void {
    this.character.CharacterClass = "Salt shaker";
  }
  setWeapon(): void {
    this.character.weapon = "Gold Sword";
  }
  setArmor(): void {
    this.character.armor = "3";
  }
  setHealth(): void {
    this.character.health = "100";
  }
  setSkills(): void {
    this.character.skills = "Salt Sword,Rubbing salt into an enemy's wounds";
  }
  displayResult(): Character {
    return this.character;
  }
}

class SnowBall implements ICharacterBuilder {
  private character: Character;
  constructor() {
    this.character = new Character();
  }
  setName(): void {
    this.character.name = "Farjam-SnowBall";
  }
  setCharacterClass(): void {
    this.character.CharacterClass = "Defender";
  }
  setWeapon(): void {
    this.character.weapon = "SnowBall";
  }
  setArmor(): void {
    this.character.armor = "2";
  }
  setHealth(): void {
    this.character.health = "100";
  }
  setSkills(): void {
    this.character.skills = "Throwing a snowball";
  }
  displayResult(): Character {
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
