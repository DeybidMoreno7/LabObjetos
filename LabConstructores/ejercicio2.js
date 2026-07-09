function Mascota(nombre, especie, edad, peso){
    this.nombre = nombre;
    this.especie = especie;
    this.edad = edad;
    this.peso = peso;
    this.presentarse = function(){
        console.log(`Nombre: ${this.nombre} - Especie: ${this.especie} - Edad: ${this.edad} - Peso: ${this.peso}`);
    };
}


const mascota1 = new Mascota("Annie", "Cooker Spanish", 5, "15kg");
const mascota2 = new Mascota("Tomasa", "French Poodle", 12, "10kg");
const mascota3 = new Mascota("Zeus", "Gato", 5, "7kg");


mascota1.presentarse();
mascota2.presentarse();
mascota3.presentarse();











