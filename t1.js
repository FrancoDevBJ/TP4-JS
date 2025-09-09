let auto = {
  color: "gris",
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020,
  potencia: "140hp",
  encendido: false, 


  encender: function() {
    if (!this.encendido) {
      this.encendido = true;
      document.write("Auto encendido.<br>");
    } else {
      document.write("El auto ya está encendido.");
    }
  },

  apagar: function() {
    if (this.encendido) {
      this.encendido = false;
      document.write("El auto se apagó.<br>");
    } else {
      document.write("El auto ya está apagado.");
    }
  }
};

auto.encender();
auto.apagar();