// let person = {
//     name:"Sameer",
//     age:22,
//     Number:9354530211,
//     gender:"Male",
//     city:"Ghaziabad"

// }

// console.log(person)
// console.log(person.age,person.name)



// const num = [1,2,3,4,5]
// const [a,,c] =num
// console.log(a);
// // console.log(b);
// console.log(c);
console.log("Factorical Program Using Recursion");

function Factorical(num){
    if(num==0){
        return 1;
    }
    else{
        return num*Factorical(num-1);
    }
};
console.log(Factorical(5));


