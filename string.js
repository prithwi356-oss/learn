
// // rules for naming literals 
// let name ;
// let Name;
// let _name1;
// let first$name;

// let first_name

// // invalid 

// // let 3name 
// // let name first ='denger'
// // let const='pi' cant use predefine names 

// let collegeName;


// // json
// {
//     "name"="roy"
//     "age"=19

// } 

// string 
/*let message='hello'
let message2="hello hoe r u"

// Backticks -string literal 
let ms3=    `hello how are you 
history
given gob` // option + ₹

console.log(ms3)
// string object -using new keyword 
let str=new String('j1')
console.log(str);

let name ="gojo"
let anime="jujutshu kaisen"
console.log("my name is "+name+ " anime is "+anime)
console.log(`my name is ${name} anime is ${anime}  cal ${67+90}`)

// string manipulation 

let str1="sachin"
console.log(str1[1])
console.log(str1.length)
console.log(str1.charAt(4))
console.log(str1.charCodeAt(2))// to get the char ascii value input is index of char

// start-with 

let web="www.google.com"
console.log(web.startsWith('google'))
console.log(web.startsWith('www'))
console.log(web.startsWith('W')) // case-sensative
console.log(web.startsWith('google',4))
console.log(web.startsWith('g',4)) // check single character as well
console.log(web.startsWith('going',4)) //false

// end-with 

let filename="notes.pdf"
console.log(filename.endsWith('notes',5))
console.log(filename.endsWith('p',7)) //where the word or char is completing we have to write c0mpleting index +1  


// indexof 

let name11="hello answar"
console.log(name11.indexOf('y')) // return -1 if char is not exis 
console.log(name11.indexOf('w'))
console.log(name11.indexOf(' '))
console.log(name11.indexOf('ello'))   */



let st='javascript'
console.log(st.slice(0,4))
console.log(st.slice(-1,))

console.log(st.slice(-3,-6))

// substr -depretiated
console.log(st.substr(2,6))


// substring 

console.log(st.substring(4,8))

console.log(st.substring(8,4))
// negative indexing doesnt work ikn substring 

// split() -convert a string to an array 
st1='heltlow itm rtoy'
console.log(st1.split(" "))
console.log(st1.split("-"))
console.log(st1.split("t"))

let d='java,mava,kava,hava,fava'
console.log(d.split(',',4))//4 indecates the number of elements we need 


// trim()- remove spaces in string 
let username='. vishal@gmail.com.  '
console.log(username.trim())

// match
let stre='pwioi565356446'
console.log(stre.match(/\d/g)) //give all the digit
console.log(stre.match(/[a-z]/g))

// type conversion 
let num1=89
console.log(String(num1))

let num3="567"
console.log(Number(567))

console.log(Boolean(567))
console.log(Boolean(0))
// parse - only read the first numbers of the string 
console.log(parseInt("56.78ghggbgb")) // only gives the integer value
console.log(parseFloat("ghg563.644764664gbgb"))


// short-circuiting

let haveid=false
let haveadmitcard=true
console.log(haveadmitcard && "yes u can enter ") 

//bitwise operator
console.log(5&3) //101 * 011

// xor
console.log(5^3) //if different then 1 or else 0

//left shift
console.log(5<<2) //5<<1 = 10 and 10*2 = 20

//right shift
console.log(8>>3) //1000

console.log(typeof(200))

let item=[]
console.log( 5 instanceof Number)//true 


// delete -delete key from an object

let obj={
    name:'roy',
    age:69
}
console.log(obj)
delete obj.age
console.log(obj)

// in -check whether a property exist or not 
console.log('name' in obj) //true
console.log('address 'in obj) //false

// condition statement 

let age=49
if (age>50){
    console.log("eligible for voting ")
}
else{
    console.log('not eligible for voting ')

}

// for multiple conditional statement javascrpit follows java syntax for it ...if ...elseif...else

//nested if
let age1=23
let havedrivinglicense =true
if(age>18){
    if (havedrivinglicense){
        console.log('go ahead ')
    }
}

let mark=97
let scholarship=true
if(mark>90){

    console.log('topper and scholarship')
}

else if(mark<90){
 scholarship=false
 if(scholarship)
    console.log('topper')
}

else if(mark>80){

    console.log('not a topper')
}

else{
    console.log('fail')
}

scholarship=!scholarship
console.log(!  scholarship) // return boolean ...true  
console.log(mark ? 'result:pass' :"result:fail")


let present=true
console.log(!present) //false

//switch
let course='ai'
switch(course){
    case 'frontend':
      console.log('hello')
      break;

     case 'backend':
      console.log('he')
      break;
    
     case 'ai':
      console.log('h')
      break;
    
     case 'ml':
      console.log('ho ho')
      break;

}
