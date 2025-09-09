class Libro {
  constructor(ISBN, titulo, autor, numeroPaginas) {
    this.ISBN = ISBN;
    this.titulo = titulo;
    this.autor = autor;
    this.numeroPaginas = numeroPaginas;
  }

  getISBN() {
    return this.ISBN;
  }
  getTitulo() {
    return this.titulo;
  }
  getAutor() {
    return this.autor;
  }
  getNumeroPaginas() {
    return this.numeroPaginas;
  }

  setISBN(nuevoISBN) {
    this.ISBN = nuevoISBN;
  }
  setTitulo(nuevoTitulo) {
    this.titulo = nuevoTitulo;
  }
  setAutor(nuevoAutor) {
    this.autor = nuevoAutor;
  }
  setNumeroPaginas(nuevoNumeroPaginas) {
    this.numeroPaginas = nuevoNumeroPaginas;
  }

  mostrarLibro() {
    console.log(`El libro ${this.titulo} con ISBN ${this.ISBN} creado por el autor ${this.autor} tiene ${this.numeroPaginas} páginas.`);
  }
}

const libro1 = new Libro("978-0743273565", "El Código Da Vinci", "Dan Brown", 656);
const libro2 = new Libro("978-0439708180", "Harry Potter y las reliquias de la muerte", "J.K. Rowling", 784);

console.log("=== Información de los libros ===");
libro1.mostrarLibro();
libro2.mostrarLibro();

console.log("\n=== Comparación ===");
if (libro1.getNumeroPaginas() > libro2.getNumeroPaginas()) {
  console.log(`El libro "${libro1.getTitulo()}" tiene más páginas.`);
} else if (libro2.getNumeroPaginas() > libro1.getNumeroPaginas()) {
  console.log(`El libro "${libro2.getTitulo()}" tiene más páginas.`);
} else {
  console.log("Ambos libros tienen la misma cantidad de páginas.");
}