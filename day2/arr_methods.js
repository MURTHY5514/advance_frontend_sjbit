const tasks=[
    {id:1, title:"Task1", done:false},
    {id:2, title:"Task2", done:true},
    {id:3, title:"Task3", done:false},
    {id:4, title:"Task4", done:true},
]
//map
const new_tasks = tasks.map((t)=>{
    return t.title
})
console.log(new_tasks)
// console.log(tasks)

//filter 
const tasks_done = tasks.filter((t)=>t.done == true)
console.log(tasks_done)

//find
const task = tasks.find((t)=>t.id ==3);
console.log(task)