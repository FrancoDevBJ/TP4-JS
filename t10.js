class Aeropuerto {
  constructor(nombreAeropuerto) {
    this.nombreAeropuerto = nombreAeropuerto;
    this.listaAviones = [];
  }

  agregarAvion(avion) {
    this.listaAviones.push(avion);
  }

  buscarAvion(nombre) {
    const avion = this.listaAviones.find((avi) => avi.nombre === nombre);
    if (avion) {
      console.log(
        `Nombre: ${avion.nombre}, Capacidad: ${avion.capacidad}, Destino: ${avion.destino}`
      );
      return avion;
    } else {
      console.log("El avion no existe");
    }
  }
}

class Avion {
  constructor(nombre, capacidad, destino) {
    this.nombre = nombre;
    this.capacidad = capacidad;
    this.destino = destino;
    this.listaPasajeros = [];
  }

  abordar(pasajero) {
    if (this.listaPasajeros.length < this.capacidad) {
      this.listaPasajeros.push(pasajero);
      console.log(`${pasajero} ha abordado el avión ${this.nombre}`);
    } else {
      console.log(`El avión ${this.nombre} está lleno`);
    }
  }
}

const aeropuerto1 = new Aeropuerto("Aeropuerto Internacional");

let avion1 = new Avion("Boeing 747", 3, "New York, Estados Unidos");
let avion2 = new Avion("Boeing 748", 5, "Brasil");
let avion3 = new Avion("Airbus A380", 10, "España");

aeropuerto1.agregarAvion(avion1);
aeropuerto1.agregarAvion(avion2);
aeropuerto1.agregarAvion(avion3);

console.log(aeropuerto1);

let avionEncontrado = aeropuerto1.buscarAvion("Boeing 748");
if (avionEncontrado) {
  avionEncontrado.abordar("Fernando");
  avionEncontrado.abordar("Daniel");
  avionEncontrado.abordar("Marcos");
  avionEncontrado.abordar("Julian");
  avionEncontrado.abordar("Ezequiel");
}