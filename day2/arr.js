const std_marks = [90, 78, 50, 46];
console.log(std_marks);

const std_name = ["pavan", "mohan"];
console.log(std_name);
console.log(std_name[1]);

//object

const std = {
  name: "Pavan",
  "std age": 21,
};

console.log(std);
console.log(std.name);
console.log(std["std age"]);
console.log("type of obj: ", typeof std);

//array of objs
const students = [
  { name: "pavan", age: 23 },
  { name: "mohan", age: 21 },
  { name: "murali", age: 24 },
];
console.log(students);
