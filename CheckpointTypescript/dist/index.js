"use strict";
// var a : number = 8
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start = () => console.log("Engine started");
}
var walidscar = new Car("Mercedes", "cla 300", 2022);
walidscar.start();
//# sourceMappingURL=index.js.map