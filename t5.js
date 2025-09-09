class Persona {
  constructor(nombre, edad, sexo, peso, altura, anioNacimiento) {
    this.nombre = nombre;
    this.edad = edad;
    this.DNI = this.generaDNI();
    this.sexo = sexo;
    this.peso = peso;
    this.altura = altura;
    this.anioNacimiento = anioNacimiento;
  }

  mostrarGeneracion() {
    let generacion = "";
    let rasgoCaracteristico = "";

    if (this.anioNacimiento >= 1994 && this.anioNacimiento <= 2010) {
      generacion = "Generación Z";
      rasgoCaracteristico = "Irreverencia";
    } else if (this.anioNacimiento >= 1981 && this.anioNacimiento <= 1993) {
      generacion = "Generación Y (millennials)";
      rasgoCaracteristico = "Frustración";
    } else if (this.anioNacimiento >= 1969 && this.anioNacimiento <= 1980) {
      generacion = "Generación X";
      rasgoCaracteristico = "Obsesión por el éxito";
    } else if (this.anioNacimiento >= 1949 && this.anioNacimiento <= 1968) {
      generacion = "Baby Boom";
      rasgoCaracteristico = "Ambición";
    } else if (this.anioNacimiento >= 1930 && this.anioNacimiento <= 1948) {
      generacion = "Silent Generation";
      rasgoCaracteristico = "Austeridad";
    }

    if (generacion) {
      console.log(`Pertenece a la ${generacion}. Rasgo característico: ${rasgoCaracteristico}.`);
    } else {
      console.log("No se encontró información de generación para el año de nacimiento proporcionado.");
    }
  }

  esMayorDeEdad() {
    if (this.edad >= 18) {
      console.log("Es mayor de edad.");
      return true;
    } else {
      console.log("No es mayor de edad.");
      return false;
    }
  }

  mostrarDatos() {
    console.log("=== Información de la Persona ===");
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Edad: ${this.edad}`);
    console.log(`DNI: ${this.DNI}`);
    console.log(`Sexo: ${this.sexo}`);
    console.log(`Peso: ${this.peso} kg`);
    console.log(`Altura: ${this.altura} m`);
    console.log(`Año de Nacimiento: ${this.anioNacimiento}`);
  }

  generaDNI() {

    return Math.floor(Math.random() * (99999999 - 10000000 + 1)) + 10000000;
  }
}

const persona1 = new Persona("Martín González", 35, "H", 80, 1.75, 1990);

persona1.mostrarDatos();
persona1.mostrarGeneracion();
persona1.esMayorDeEdad();

console.log("\n* Otro persona *");
const persona2 = new Persona("María Gómez", 17, "M", 60, 1.65, 2008);
persona2.mostrarDatos();
persona2.mostrarGeneracion();
persona2.esMayorDeEdad();