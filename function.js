// problem 1
// check number positive,negative and zero

function myFunction(num) {
  if (num > 0) {
    console.log(`${num} is positive`);
  } else if (num < 0) {
    console.log(`${num} is Negative`);
  } else {
    console.log(`${num} is Zero`);
  }
}

myFunction(1200);

// problem 2
// check number even or odd

function functionEven(num) {
  if (num % 2 == 0) {
    console.log(`${num} is Even number`);
  } else {
    console.log(`${num} is Odd Number`);
  }
}

functionEven(13);

// problem 3
// finds the largest 3numbers

function functionLargest(num1, num2, num3) {
  if (num1 > num2 && num1 > num3) {
    console.log(`${num1} is Largest number`);
  } else if (num2 > num1 && num2 > num3) {
    console.log(`${num2} is Largest Number`);
  } else {
    console.log(`${num3} is Largest Number`);
  }
}

functionLargest(10, 20, 30);

// problem 4
// check age adult or child

function functionAdult(age) {
  if (age > 18) {
    console.log(`Adult`);
  } else {
    console.log(`Child`);
  }
}
functionAdult(15);

// problem 5
//check leap year

function functionYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    console.log(`${year} is leap year`);
  } else {
    console.log(`${year} is not leap year`);
  }
}

functionYear(2022);


// problem 7
// check smallest number


function functionSmall(num1,num2){
    if(num1 <num2){
        console.log(`${num1} is smallest number`);
    }else{
        console.log(`${num2} is smallest number`);
    }
}

functionSmall(20,10);


// problem 8
// check divisible 5 and 10


function functionDivition(num){
    if(num %5 == 0 && num % 10 == 0){
        console.log(`${num} Divisible by 5 and 10`);
    }else{
        console.log(`${num} not Divisible by 5 and 10`);
    }
}
functionDivition(50);


// problem 9
// sum two number

function functionSum(a,b){
  return sum =  a+b
}
functionSum(50,10);
console.log(sum);

// problem 10
//length of string

function functionString(str){
    return string =  str.length 
}
functionString("KamoleshMohanta");
console.log(string);


// problem 11
// check number is prime


// function functionPrime(num) {
//   if(num > 1 && num === 2 && num %2 !==0){
//   for(let i=3; i<= num ; i= i+2){
//     if(num % i ===0){
//       console.log(`${num} is not prime number`);
//     }
//   }
// console.log(`${num} is  prime number`);
// }
// }

// functionPrime(7);


// problem 12
// first character check


function functionCharacter(str){
   if(str.length === 0){
    console.log(`null`);
  }else{
    console.log(`${str[0]}`);
  }
}
functionCharacter("Kamolesh");



// problem 13
// check object 


const obj = {
  name:"Kamolesh Mohanta",
  age: 22,
  email:"Kamoleshmohanto2004@gmail.com",
  address:"Rangpur Sador",

}


const {name, age, email} = obj;
console.log(obj.email);



// problem 14
//object properties check


const obj1 = {
  name: "Kamolesh Mohanta",
  age: 22,
  email: "Kamoleshmohanto2004@gmail.com",
  address: "Rangpur Sador",
};
const obj2 = {
  name2: "Sapon Das",
  age2: 23,
  email2: "sapondas183772@gmail.com",
  address2: "Rangpur",
};

const person = { ...obj, ...obj2 };
console.log(person);


// problem 15
// square number


function functionSquare(num){
  let result = num *num;
  console.log(`${num} square = ${result}`);
}

functionSquare(3);


// problem 16
// reverse word

function functionReverse(str){

  return result =  str.split(" ").reverse();
  

}
functionReverse("You Love I");
console.log(result);


// problem 17
// array average 

const array = [10,10,10,10,10];


function functionArr(arr) {

    let result = arr.reduce((acc,num) => acc + num);
    return sum = result / arr.length;

    
  
}
functionArr(array);
console.log("Average:", sum);


//problem 18
// String to uppercase


function functionUppercase(string) {

  return result = string.toUpperCase();
  
}
functionUppercase("kamolesh mohanta");
console.log(result);



// problem 19
// area rectangle

function functionArea(width,height){
   console.log(width* height);

}
functionArea (20,30);


// problem 20
// check string 

function functionJavaScript(string) {
  
  if(string === "JavaScript"){
    console.log("True");
  }else{
    console.log("False");
  }
}

functionJavaScript("JavaScript");