// exception handling

const { update } = require("three/examples/jsm/libs/tween.module.js")

try{
    let sum =5/0
    console.log(sum) //infinity

}
catch (error){
    console.log(error.name)
}
finally{
console.log('code run')
}

try{
    let sum =5/0
    console.log(su) //ReferenceError means variable not found 

}
catch (error){
    console.log(error.name)
}
finally{
console.log('code run')
}

// create your own error using throw 

let age =12
try{
    if(age<18){
        throw new Error ('u r not eligible ')
    }
    console.log('u r eligible')
}
catch(error){
    console.log(`${error.name}: ${error.message} `)
}
finally{
    console.log('execution completed')
}


for (let i=2 ;i<=100;i+=2){
    console.log(i)
}

// for-in loop

let student={
    name:'roy',
    age:19,
    course:'btech'

}
for (let key in student){ // to get the keys 
    console.log(key)

}
for(let key in student){ // to get the values 
    console.log(student[key])
}

let fruits=['apple','orange','cheries','pineapple']
for (let i in fruits){
    console.log(i) // gives index 
    console.log(fruits[i])
}

// for -of loop
for (let fruit of fruits){
    console.log(fruit)
}

// function - DRY  (dont repeat yourself)

/*function functionname(parameter){
    // code 
}
functionname()*/

function sum1(num1,num2){
    let sum=num1+num2
    console.log(sum)

}sum1(67,78)

function sum1(num1,num2){
    let sum=num1+num2
    return (sum)

}
let Result=(sum1(67,78))
console.log(Result)

let sum3=function(num1,num2){
    return num1+num2

}
console.log(sum3(45,45))

// arrow function

let sum5=(num1,num3) => {
    return num1+num2
}
let sumexp=(num1,num2) => num1+num2
console.log(sumexp(50,50))


// default parameter
function greet(name='hoo'){
    console.log('hello '+name)
}
greet()
greet('roy')

// REST PARAMETERS -allows function to accept n number of args 
function add(...numbers){
    let sum=0
    for (i in numbers){
    

    }
    return i // return index
    
}
console.log(add(1,2,3))

function add1(...numbers){
    let sum=0
    for (i of numbers){
    
 sum+=i
    }
    return sum // return sum of the numbers
    
}
console.log(add1(1,2,3))

function cal(discount, ...expense){
let total=0
for (let price of expense ){
    total+=price
}
return total - discount
}
console.log(cal(45,50,50,50))

// spread operator 

const cities=['pune','kolkata','mumbai','delhi'] // array 
console.log(...cities) 

const arr1=[10,20]
const arr2=[30,40]

// merge 2 arrays in a resultant array using spread operator 
const arr3 =[...arr1,...arr2]
console.log(arr3, typeof( arr3)) // array type is object in js 


const user={
    name:'narendra',
    age:67
}
const updateuser={
    ...user,
    city:'delhi'
}
console.log(user)
console.log(updateuser)

// scope chaining 


// closure
function counter(){
    let count=0
    return function(){
        count++
        console.log(count)
    }
}
let counter1=counter() // we are string a function in counter1 so we need to call counter1 
console.log(counter1())

// hoisting - js knows about variable and function declaration before 