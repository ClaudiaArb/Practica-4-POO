"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
class Figura {
}
class Cuadrado extends Figura {
    constructor(lado) {
        super();
        this.lado = lado;
    }
    calcularArea() {
        return this.lado * this.lado;
    }
    calcularPerimetro() {
        return this.lado * 4;
    }
}
class Circulo extends Figura {
    constructor(radio) {
        super();
        this.radio = radio;
    }
    calcularArea() {
        return Math.PI * this.radio * this.radio;
    }
    calcularPerimetro() {
        return 2 * Math.PI * this.radio;
    }
}
rl.question("Figura (1: Cuadrado, 2: Circulo): ", function (opcion) {
    if (opcion === "1") {
        rl.question("Ingrese el lado: ", function (ladoInput) {
            const figura = new Cuadrado(parseFloat(ladoInput));
            console.log("Area: " + figura.calcularArea().toFixed(2));
            console.log("Perimetro: " + figura.calcularPerimetro().toFixed(2));
            rl.close();
        });
    }
    else if (opcion === "2") {
        rl.question("Ingrese el radio: ", function (radioInput) {
            const figura = new Circulo(parseFloat(radioInput));
            console.log("Area: " + figura.calcularArea().toFixed(2));
            console.log("Perimetro: " + figura.calcularPerimetro().toFixed(2));
            rl.close();
        });
    }
    else {
        console.log("Opcion no valida.");
        rl.close();
    }
});
//# sourceMappingURL=Tarea.js.map