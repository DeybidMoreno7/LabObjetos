const prompt = require("prompt-sync")();

function Vehiculo(marca, modelo, anio, color, precio) {
    this.marca = marca;
    this.modelo = modelo;
    this.anio = anio;
    this.color = color;
    this.precio = precio;
    this.enReparacion = false;

    this.vender = function () {
        console.log(`${this.marca} ${this.modelo} fue vendido.`);
    };

    this.reparacion = function () {
        if (this.enReparacion) {
            this.enReparacion = false;
            console.log(`${this.marca} ${this.modelo} ya no está en reparación.`);
        } else {
            this.enReparacion = true;
            console.log(`${this.marca} ${this.modelo} ahora está en reparación.`);
        }
    };

    this.exhibir = function () {
        console.log(
            `${this.marca} ${this.modelo} (${this.anio}), color ${this.color}, precio: $${this.precio}.`
        );
    };
}



const vehiculo1 = new Vehiculo(
    prompt("Marca del vehículo 1:"),
    prompt("Modelo del vehículo 1:"),
    prompt("Año del vehículo 1:"),
    prompt("Color del vehículo 1:"),
    prompt("Precio del vehículo 1:")
);

const vehiculo2 = new Vehiculo(
    prompt("Marca del vehículo 2:"),
    prompt("Modelo del vehículo 2:"),
    prompt("Año del vehículo 2:"),
    prompt("Color del vehículo 2:"),
    prompt("Precio del vehículo 2:")
);

const vehiculo3 = new Vehiculo(
    prompt("Marca del vehículo 3:"),
    prompt("Modelo del vehículo 3:"),
    prompt("Año del vehículo 3:"),
    prompt("Color del vehículo 3:"),
    prompt("Precio del vehículo 3:")
);


vehiculo1.exhibir();
vehiculo1.reparacion();
vehiculo1.vender();



vehiculo2.exhibir();
vehiculo2.reparacion();
vehiculo2.reparacion();

vehiculo3.exhibir();
vehiculo3.vender();