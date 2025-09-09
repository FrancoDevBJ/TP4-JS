class Persona {

  constructor(nombre, edad, profesion) {
    this.nombre = nombre;
    this.edad = edad;
    this.profesion = profesion;
  }

  saludar() {
    console.log(`¡Hola! Soy ${this.nombre}, tengo ${this.edad} años y mi profesión es ${this.profesion}.`);
  }

  despedirse() {
    console.log(`¡Nos vemos! Fue un gusto saludarte.`);
  }
}

const persona1 = new Persona("Lucia", 30, "ingeniera");

const persona2 = new Persona("Juan", 45, "arquitecto");

console.log("=== Persona 1 ===");
persona1.saludar();
persona1.despedirse();

console.log("\n=== Persona 2 ===");
persona2.saludar();
persona2.despedirse();