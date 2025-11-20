function fun(){
    let arr=[
        {name:"rohit",age:28},
        {name:"virat",age:24},
        {name:"dhoni",age:32},
        {name:"sachin",age:38},
        {name:"yuvi",age:30},
    ]
    let trs="";
    for(let ind in arr){
        trs+=`
           <tr>
                <td>${ind}</td>
                <td>${arr[ind].name}</td>
                <td>${arr[ind].age}</td>
           </tr>
        `
    }
    let table=`
        <table border="1px" class="abc">
            <tr>
                <th>Index</th>
                <th>name</th>
                <th>age</th>
            </tr>
            ${trs}
        </table>
    `
    let refElem=document.getElementById("ref");
    refElem.innerHTML=table;
}