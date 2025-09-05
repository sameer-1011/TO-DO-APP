let student = ["Sameer","Naman","Riya","Khushi"]

console.log(student)
console.log(student[0])
console.log(student[3])
// console.log(student[-1])
// let x = length(student)
// console.log(x)
student[1]="Naman Dubey"
console.log(student[1])

student.push("Don")
console.log(student)

student.pop()
console.log(student)

student.unshift("Don")
console.log(student)

student.shift()
console.log(student)

console.log(student.slice(1,3))
console.log(student.splice(1,4))
console.log(student)


console.log("Map Function")

let numbers=[1,2,3,4,5,6]
let doubled = numbers.map(num=>num*2)
console.log(doubled)
console.log(numbers)

let even = numbers.filter(num=>num%2==0)
console.log(even)

let sum = numbers.reduce((acc,num)=>acc+num,0)
console.log(sum)