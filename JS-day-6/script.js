let user = {     // an object
    name: "SP Acharya",  // by key "name" store value "John"
    adress:"gurugram",
    mobileno: 1234567890,
    favcolor:["black","white","blue"]
} 
console.log("my name is "+ user.name+", my fav color is "
    +user.favclolor[1])
    console.log()
















    const car = { make: "mahindra", model: "thar" };
Object.freeze(car);

Object.seal(car)

car.model="XUV700";
car.color = "black";
console.log(car);


car.color = "Blue"; // This property addition is ignored.
console.log(car.color); // undefined

        