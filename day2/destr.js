// object destr
const tasks = { id: 1, title: "Task1", done: false };
// const id = tasks.id
// const title = tasks.title
// const done = tasks.done
const { id, title, done } = tasks;
console.log(`${id}, ${title}, ${done}`);

//arr
const marks = [50, 55, 60];
console.log(marks.length);
const [marks1, marks2, marks3] = marks;
console.log(`${marks1}, ${marks2}, ${marks3}`);

const [m1, , m3] = marks;
console.log(`${m1}, ${m3}`);

//fun para destr

const display = ({ email, present }) => {
  console.log(`${email}, ${present}`);
};

display({ name: "pavan", email: "pavan@gmail.com",
     present: true });
