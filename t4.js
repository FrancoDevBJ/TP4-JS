class Producto {
  constructor(codigo, nombre, precio) {
    this.codigo = codigo;
    this.nombre = nombre;
    this.precio = precio;
  }

  imprimeDatos() {
    console.log("* Datos del Producto *");
    console.log(`Código: ${this.codigo}`);
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Precio: $${this.precio}`);
  }
}

const producto1 = new Producto("A001", "Laptop", 1200);
const producto2 = new Producto("B002", "Mouse", 25);
const producto3 = new Producto("C003", "Teclado", 75);

const listaProductos = [producto1, producto2, producto3];

console.log("=== Catálogo de Productos ===");
listaProductos.forEach(producto => {
  producto.imprimeDatos();
});