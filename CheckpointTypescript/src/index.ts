// var a : number = 8

// var name : string = "Kais"

// var t : number[] = [2,3,4,"YYY"]


// var t : (number | boolean)[] = [3,4,true]

// interface user{
//     name : string 
//     age : number
// }

// var q : {name : string, age : number} = {name : "Aziz", age : 99}

// type strinum = (string | number)[]

// var a : strinum = ["kais", 3,true]

interface Vehicle {
    make : string
    model : string
    year : number
    start : ()=> void
}

class Car implements Vehicle{
    make : string
    model: string
    year: number

    constructor(make : string, model : string, year : number){
        this.make = make
        this.model = model
        this.year = year
    }

    start=()=> console.log("Engine started")
}

var walidscar = new Car("Mercedes", "cla 300", 2022)

walidscar.start()