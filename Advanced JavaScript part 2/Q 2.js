// Person constructor (must be defined first)
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Employee constructor
function Employee(name, age, designation) {
  Person.call(this, name, age); // Inherit Person properties
  this.designation = designation;
}

// Add method to Employee prototype
Employee.prototype.getDetails = function () {
  console.log(
    `Name: ${this.name}, Age: ${this.age}, Designation: ${this.designation}`
  );
};

// Create object
const emp1 = new Employee("Rahul", 25, "Software Developer");
emp1.getDetails();
