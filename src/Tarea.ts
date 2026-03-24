//const readline = require('readline');
//
//const rl = readline.createInterface({
//    input: process.stdin,
//    output: process.stdout
//});
//
//abstract class Transporte {
//    protected nombre: string;
//
//    constructor(nombre: string) {
//        this.nombre = nombre;
//    }
//
//    abstract calcularCosto(distancia: number): number;
//
//    mostrarDetalle(distancia: number): void {
//        const total = this.calcularCosto(distancia);
//        console.log("Vehiculo: " + this.nombre);
//        console.log("Distancia: " + distancia + " km");
//        console.log("Total: $" + total.toFixed(2));
//    }
//}
//
//class Taxi extends Transporte {
//    constructor() {
//        super("Taxi");
//    }
//    calcularCosto(distancia: number): number {
//        return distancia * 0.50;
//    }
//}
//
//class Uber extends Transporte {
//    constructor() {
//        super("Uber");
//    }
//    calcularCosto(distancia: number): number {
//        return distancia * 0.75;
//    }
//}
//
//rl.question("Transporte (1: Taxi, 2: Uber): ", function(opcion: string) {
//    rl.question("Kilometros: ", function(kmInput: string) {
//        const distancia = parseFloat(kmInput);
//        let transporte: Transporte;
//
//        if (opcion === "1") {
//            transporte = new Taxi();
//        } else {
//            transporte = new Uber();
//        }
//
//        transporte.mostrarDetalle(distancia);
//        rl.close();
//    });
//});





const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

abstract class Figura {
    abstract calcularArea(): number;
    abstract calcularPerimetro(): number;
}

class Cuadrado extends Figura {
    private lado: number;

    constructor(lado: number) {
        super();
        this.lado = lado;
    }

    calcularArea(): number {
        return this.lado * this.lado;
    }

    calcularPerimetro(): number {
        return this.lado * 4;
    }
}

class Circulo extends Figura {
    private radio: number;

    constructor(radio: number) {
        super();
        this.radio = radio;
    }

    calcularArea(): number {
        return Math.PI * this.radio * this.radio;
    }

    calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
}

rl.question("Figura (1: Cuadrado, 2: Circulo): ", function(opcion: string) {

    if (opcion === "1") {
        rl.question("Ingrese el lado: ", function(ladoInput: string) {
            const figura: Figura = new Cuadrado(parseFloat(ladoInput));
            console.log("Area: " + figura.calcularArea().toFixed(2));
            console.log("Perimetro: " + figura.calcularPerimetro().toFixed(2));
            rl.close();
        });

    } else if (opcion === "2") {
        rl.question("Ingrese el radio: ", function(radioInput: string) {
            const figura: Figura = new Circulo(parseFloat(radioInput));
            console.log("Area: " + figura.calcularArea().toFixed(2));
            console.log("Perimetro: " + figura.calcularPerimetro().toFixed(2));
            rl.close();
        });

    } else {
        console.log("Opcion no valida.");
        rl.close();
    }
});