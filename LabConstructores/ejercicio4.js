function Libro(titulo, autor, fechaPublicacion, genero) {
    this.titulo = titulo;
    this.autor = autor;
    this.fechaPublicacion = fechaPublicacion;
    this.genero = genero;
    this.prestado = false;  
    this.prestar = function () {
        if (!this.prestado) {
            this.prestado = true;
            console.log(`El libro "${this.titulo}" ha sido prestado.`);
        } else {
            console.log(`Alerta: El libro "${this.titulo}" ya está prestado.`);
        }
    }; 
    this.devolver = function () {
        if (this.prestado) {
            this.prestado = false;
            console.log(`El libro "${this.titulo}" ha sido devuelto.`);
        } else {
            console.log(`Alerta: El libro "${this.titulo}" no estaba prestado.`);
        }
    };
}


const libro1 = new Libro("El Poder Del Ahora","Eckhart Tolle",1997,"Espiritualidad");

libro1.prestar();   
libro1.prestar();   // Acá ya estaba prestado
libro1.devolver(); 
libro1.devolver();  // Acá no estaba prestado