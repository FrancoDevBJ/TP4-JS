class Rectangulo {

  constructor(alto, ancho) {
    this.alto = alto;
    this.ancho = ancho;
  }


  setAlto(nuevoAlto) {
    this.alto = nuevoAlto;
    console.log(`El alto se ha modificado a ${this.alto}`);
  }

  setAncho(nuevoAncho) {
    this.ancho = nuevoAncho;
    console.log(`El ancho se ha modificado a ${this.ancho}`);
  }


  mostrarPropiedades() {
    console.log(`Alto: ${this.alto}`);
    console.log(`Ancho: ${this.ancho}`);
  }


  calcularArea() {
    return this.alto * this.ancho;
  }

  calcularPerimetro() {
    return 2 * (this.alto + this.ancho);
  }
}

let miRectangulo = new Rectangulo(10, 5);


console.log("Propiedades Iniciales");
miRectangulo.mostrarPropiedades();

console.log("Cálculos");
console.log(`Área del rectángulo: ${miRectangulo.calcularArea()}`);
console.log(`Perímetro del rectángulo: ${miRectangulo.calcularPerimetro()}`);

console.log("Modificando el Alto");
miRectangulo.setAlto(15);

console.log("Propiedades y Cálculos Actualizados");
miRectangulo.mostrarPropiedades();
console.log(`Nuevo perímetro del rectángulo: ${miRectangulo.calcularPerimetro()}`);