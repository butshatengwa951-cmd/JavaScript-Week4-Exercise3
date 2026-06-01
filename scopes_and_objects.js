// TODO: Create a global variable called globalCount
var globalCount = 0;
// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
var localCount = 0;
localCount++;
console.log("Local Count: " + localCount);
}
// TODO: Create a function that tries to modify both variables
function modifyVariables() {
globalCount++;
localCount++; 
}
// TODO: Create a Student constructor function
function Student(name, age) {
this.name = name;
this.age = age;
}
// TODO: Create several student instances
var student1 = new Student("Alice", 20);
var student2 = new Student("Bob", 22);
// TODO: Create an object literal with nested properties
var school = {
name: "Greenwood High",
address: { street: "17 iligwa", city: "Cape Town   ", suburb: "Mfuleni" },
students: [student1, student2]
};
