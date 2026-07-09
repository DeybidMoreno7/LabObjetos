function Estudiante(nombre, edad, curso, notaFinal){
    this.nombre = nombre;
    this.edad = edad;
    this.curso = curso;
    this.notaFinal = notaFinal;
    if(notaFinal>= 3.0){
        this.aprobado = true;
    }else{
        this.aprobado = false;
    }
    
    this.mostrarResultado = function(){
        console.log("El estudiante "+ this.nombre +" tiene el curso aprobado: "+this.aprobado);
    }
}


const estu1 = new Estudiante("Santi",22,"Java Junior",4.7);
const estu2 = new Estudiante("Valen",22,"Java Junior",4.8);
const estu3 = new Estudiante("Camilo",22,"Java Junior",2.9);
const estu4 = new Estudiante("Brayanne",22,"Java Junior",3.0);


estu1.mostrarResultado();
estu2.mostrarResultado();
estu3.mostrarResultado();
estu4.mostrarResultado();