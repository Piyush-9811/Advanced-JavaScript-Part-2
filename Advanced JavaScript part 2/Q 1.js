function Person(name, age) {
  this.name = name;
  this.age = age;

  this.sayHello = function () {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  };
}

// Create object
const person1 = new Person("Piyush", 21);
person1.sayHello();
