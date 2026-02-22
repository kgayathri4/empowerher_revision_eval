let intervalStore={};
let intervalId=0;
function mySetInterval(callback,delay){
    let id=intervalId++;
    function repeat(){
        intervalStore[id]=setTimeout(()=>{
            callback();
            repeat();
        },delay);
    }
    repeat();
    return id;
}
function myClearInterval(id){
    clearTimeout(intervalStore[id]);
    delete intervalStore[id];
}
const id=mySetInterval(()=>{
    console.log("Hello");
},1000);
setTimeout(()=>myClearInterval(id),5000);