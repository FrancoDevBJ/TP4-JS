let cuenta = {

  titular: "Alex",
  saldo: 0,

  ingresar: function(cantidad) {
    if (cantidad > 0) {
      this.saldo += cantidad;
      console.log(`Se han ingresado $${cantidad}.`);
      console.log(`Nuevo saldo: $${this.saldo}`);
    } else {
      console.log("Error: La cantidad a ingresar debe ser positiva.");
    }
  },

  extraer: function(cantidad) {
    if (cantidad > 0 && cantidad <= this.saldo) {
      this.saldo -= cantidad;
      console.log(`Se han extraído $${cantidad}.`);
      console.log(`Nuevo saldo: $${this.saldo}`);
    } else if (cantidad <= 0) {
      console.log("Error: La cantidad a extraer debe ser positiva.");
    } else {
      console.log("Error: Saldo insuficiente.");
    }
  },

  informar: function() {
    return `La cuenta de ${this.titular} tiene un saldo de $${this.saldo}.`;
  }
};

console.log(cuenta.informar());
cuenta.ingresar(100);
cuenta.extraer(50);
cuenta.extraer(70);
console.log(cuenta.informar());