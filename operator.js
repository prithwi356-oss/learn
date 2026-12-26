//operator
let a=10
a++
console.log(a)

let ispresent=true
console.log(!ispresent)

//binary
console.log(10+20)
console.log(30+50)

//ternary -conditional ? ifTrue: iffalse
let age =21
console.log(age>18 ? "eligible for vote ": "not eligible")


console.log("100"+30) // remember this bro
console.log(10+"400")
console.log(90+30+"50") //remember this as well bro 

console.log(80+"50"-70) // 8050-70
console.log(80+"50"*2)// 80+(50*2) 

console.log(10=="10")//true 
//double equals check only values
console.log(10==="10") // 
// triple equalsto checks values and data type also 

console.log(10 !="10") // false here 10 is equals to '10' because values are same
console.log(10 !=='10') //here data type is different

// Nullish coalishing 
let username="Prithwi"
let displayname=username ?? "guest"
console.log(`welcome, ${displayname}`)

//logical operator
console.log(10>5 && 5>3)
console,log(10>5 && 5>9)
console.log(10>50 || 5>30)