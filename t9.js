class Animal {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }

  emitirSonido() {
    console.log("El animal emite un sonido genérico.");
  }
}

class Perro extends Animal {
  constructor(nombre, edad) {

    super(nombre, edad);
  }

  emitirSonido() {
    console.log("¡Guau! El perro ladra.");
  }
}

class Gato extends Animal {
  constructor(nombre, edad) {

    super(nombre, edad);
  }

  emitirSonido() {
    console.log("¡Miau! El gato maúlla.");
  }
}

const miPerro = new Perro("Firulais", 3);
const miGato = new Gato("Lion", 2);

console.log(`Mi perro se llama ${miPerro.nombre} y tiene ${miPerro.edad} años.`);
miPerro.emitirSonido();

console.log(`\nMi gato se llama ${miGato.nombre} y tiene ${miGato.edad} años.`);
miGato.emitirSonido();