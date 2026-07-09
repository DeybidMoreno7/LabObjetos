function Computador(marca, procesador, ram, precio){
    this.marca = marca;
    this.procesador = procesador;
    this.ram = ram;
    this.precio = precio;
}

const comp1 = new Computador("hp", "Intel(R) Core(TM) i5-8400 CPU", "8,00 GB", 2000000);
const comp2 = new Computador("Lenovo", "Intel Core i5", "16,00 GB", 2600000);
const comp3 = new Computador("Lenovo", "AMD R7", "24,00 GB", 3999000);
// PRACTICANDO ARRAYS :D
let stock = [comp1, comp2, comp3];
for(let i = 0; i<stock.length ; i++){
    console.log("Objeto "+(i+1)+":");
    console.log(`Marca: ${stock[i].marca} - Procesador: ${stock[i].procesador} - RAM: ${stock[i].ram} - Precio: ${stock[i].precio} `);    
}


//ESTA SERIA LA IMPRESIÓN DEL EJERCICIO
/*
console.log(`Objeto 1: \nMarca: ${comp1.marca} - Procesador: ${comp1.procesador} - RAM: ${comp1.ram} - Precio: ${comp1.precio} `);
console.log(`Objeto 2: \nMarca: ${comp2.marca} - Procesador: ${comp2.procesador} - RAM: ${comp2.ram} - Precio: ${comp2.precio} `);
console.log(`Objeto 3: \nMarca: ${comp3.marca} - Procesador: ${comp3.procesador} - RAM: ${comp3.ram} - Precio: ${comp3.precio} `);
*/