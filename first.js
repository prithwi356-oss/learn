function external(){
    window.print()
}

var age=45
console.log(age);

var name ='prithwi'
console.log(name)

age=56
age=67
console.log(age)

// using let 

let food='vada pav'
food='biriyani'
console.log(food)

// let food=' puri poli' cant be redeclared can be only declared one time 

const college='pw ioi'
// college='iit bombay' cant reassign and declared 

console.log(college)


if(true){
    let city ='pune'
    console.log(city);
}
// console.log(city);  cant print city outside the if 

function great(){
    const name='rohit bhai'
    console.log('good morning ' + name);
}
great()

// function greet2(){  remember this code we cant print city 
//     if(true){
//         let city='kolkata'
//     }
//     console.log('good morning '+city);
// }
// greet2() 


function greet2(){
    let city='mumbai'
    if(true){
        console.log('gm '+city)
    }
}
greet2()




// var is a function scope
function greet3(){
    
    if(true){
        var  city='mumbai'
        console.log('gm '+city)
    }
}
greet3()


function greet4(){
    
    if(true){
        var  city='mumbai'
       
    }
     console.log('gm '+city)
}

greet4()



function greet5(){
    
    if(true){
        let  city ='mumbai'
       
    }
    if(true){
        city='kolkata'
    }
    console.log('gm '+city)
}

greet5()

// numbers 
let price =9.67
console.log(price);
console.log(typeof price)

// strings 
let college1 ="ioi"

console.log(college1 , typeof college1)

// boolean true false 

let present=true;
console.log(present,typeof present)

// undefined 
let num;
console.log(num,typeof num)

// null
let null1=null
console.log(null1 , typeof null1) // type is object 


// bigint
let large=4275479547n;
console.log(large,typeof large )

// symbol 

let id1 =Symbol('id')
let id2=Symbol('id')
console.log(id1==id2)

// non-primitive 
// 1.object 
let student={
    name:'rahul',
    age:34,
    college:'pw ioi',
    city: 'pune' 
}
console.log(student ,typeof student)

// array 

let number =[1,3,4,5,6]
console.log(number ,typeof number)

// function 

function add(){
    console.log(typeof function)
}
