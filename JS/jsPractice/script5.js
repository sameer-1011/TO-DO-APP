// // function fun(val){
// //     console.log(val);
    
// // }
// // function add(a,b,c,callback){
// //     var sum = a+b+c;
// //     callback(sum)
// // }
// // add(5,10,15,fun)


// function loadingData() {
//     setInterval(() => {
//         console.log("1) Loading Data...");
//     }, 4000);
    
// }

// function collectionData(){
//     console.log("2) Collecting Data...");
// }

// function approvingData(){
//     console.log("3) Approving Data...");
// }
// function approved(){
//     console.log("4) Approved");
// }
// loadingData();
// collectionData();
// approvingData();
// approved();
function fun(task){
    return new Promise((resolve,reject)=>{
        if(task){
            resolve("Completed")
        }
        else{
            reject("Not Completed")
        }
    })
}
let onResolve= (res)=>{
    console.log(res);
}
let onReject= (err)=>{
    console.log(err);
}
fun(true).then(onResolve).catch(onReject)



var inter = setInterval(fun1,1000);
function fun1(){
    let  date = new Date().toLocaleTimeString();
    console.log(date);

}
setTimeout(() => {
    clearInterval(inter);
    
}, 3000);