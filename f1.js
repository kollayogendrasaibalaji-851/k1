function fun(){
    let arr=["rohit","virat","dhoni","yuvi","hardik"];
    let lis="";
    for(let item of arr){
        lis+=`
        <li>${item}</li>
        `
    }

    let ol=`
        <ol>
            ${lis}
        </ol>    
    `
    let refElem=document.getElementById("ref");
    refElem.innerHTML=ol;
}