let todoArray=[
    {task:"i want met rohit",time:"1pm"},
    {task:"i want met sachin",time:"11am"},
    {task:"i want met virat",time:"12pm"},
    {task:"i want met hardik",time:"10am"},
    {task:"i want met bumrah",time:"5pm"},
]

function display(){
    let trs="";
    for(let ind in todoArray){
        trs+=`
            <tr>
                <td>${todoArray[ind].task}</td>
                <td>${todoArray[ind].time}</td>
                <td>
                   <button onclick="deletetask(${ind});">Delete</button>
                </td>   
            </tr>
        `
    }
    let refElem=document.getElementById("ref")
    refElem.innerHTML=`
       <table border="1px" class="abc">
            ${trs}
       </table>    
    `
}

display();

function deletetask(i){
    let res=confirm("want to delete??..");
    if(res==true){
        todoArray.splice(i,1);
        display();
    }
    
}

function addtask(e){
    e.preventDefault();
    let allforms=document.forms;
    let myform=allforms.addform;
    let tasktextboxElem=myform.tasktextbox;
    let timetextboxElem=myform.timetextbox;
    let obj={
        task:tasktextboxElem.value,
        time:timetextboxElem.value
    }
    todoArray.push(obj);
    display();
}