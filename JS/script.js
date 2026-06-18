// var a; //declaration
// a = 10;//initialization
// var a = 10;//Re -declaration and re -initialization
// console.log(a);
// let b;//Decalaration
// b = 20;//Initialization
// b = 30;//Re - Initialization
// console.log(b);
// const c = 30; // Decalaration and Initialization

// console.log(c)

// var num =10;
// var str ="orange";
// var bool = true;
// var undef;
// var nll = null;
// var symbol = Symbol('li');
// var bigInt = 123456789;
// var arr =[1,2,3,4,5,6,7,8,9];
// var obj= { 
//     name:"bharani"
// }
// console.log(typeof num);
// console.log(typeof str);
// console.log(typeof bool);
// console.log(typeof undef);
// console.log(typeof nll);
// console.log(typeof symbol);
// console.log(typeof bigInt);
// console.log(typeof arr);
// console.log(typeof obj);

// //Arithmetic operator

// var x = 10;
// var y ="20";
// console.log(x+y);
// console.log(x-y);
// console.log(x*y);
// console.log(x/y);
// console.log(x%y);
// console.log(x**y);

// // conditional operator (>,>=,<,<=,==,!=)
// var x = 1;
// var y ="1";
// console.log(x > y);
// console.log(x >= y);
// console.log(x < y);
// console.log(x <= y);
// console.log(x == y);
// console.log(x != y);
// console.log(x === y);
// console.log(x !== y);

// Logical operator (&&, ||, |)
// console.log(true && false);
// console.log(true && false);
// console.log(false && true);
// console.log(false && true);

// console.log(true || false);
// console.log(true || false);
// console.log(false || true);
// console.log(false || true);

// console.log(!true);
// console.log(!false);

// // Assignment operator (=,+=,-=,/=,%=,*=,**=)

// var x = 10;
// var y = 20;
// console.log(x);
// x -= y;
// console.log(x)


//Conditional statements
// if(condition){
//   //statement
// }

// var x = 10; 
// if(x%2===){
//     console.log("Even")
// }

// var mark = 30;
// if(mark>=90){
//     console.log("O GRADE");
// }
// else if(mark>=80){
//     console.log("A GRADE")
// }
// else if(mark>=70){
//     console.log("A+ GRADE")
// }
// else if(mark<=50){
//     console.log("POOR GRADE")
// } 

//Terinary Operator
// var x = 2;
// //Condition ? true statement : false statement
// var result = x%2===0 ? "Even" : "Odd";
// console.log(result);


// var mark = 90;

// var grade = mark>=90 ? "O GRADE" :
//             mark>=80 ? "A+ GRADE" :
//             mark>=70 ? "A GRADE" :
//             mark>=60 ? "B+ GRADE" :
//             mark>=50 ? "B GRADE" :
//             mark>=35 ? "PASS" : "FAIL";
// console.log(grade);


// var day = 8
// switch(day){
//     case 1:{
//         console.log("SUNDAY");
//         break;
// }
// case 2:{
//     console.log("MONDAY");
//     break;
// }
// case 3:{
//     console.log("TUESDAY");
//     break;
// }
// case 4:{
//     console.log("WEDNESDAY");
//     break;
// }
// case 5:{
//     console.log("THURSDAY");
// }
// case 6:{
//     console.log("FRIDAY");
//     break;
// }
// case 7:{
//     console.log("SATURDAY");
//     break;
// }
//     default:{
//         console.log("NO DATA FOUND");
//         break;
//     }
// }


//For loop - useful when you know how many times the loop should run
// for (let i = 1; i <= 5; i++) {
//      console.log("For Loop iteration: " + i);
//  }


// // While loop - useful when you want to loop as long as a condition is true
// let count = 1;
// while (count <= 5) {
//      console.log("While Loop count: " + count);
//      count++;
//  }


// Do while loop - similar to while, but always runs at least once
// let num = 1;
//  do {
//      console.log("Do...While Loop number: " + num);
//      num++;
//  } while (num <= 5);



// Unary Operators (++, --, +, -, !)
// let a = 5;
// console.log("Original a:", a); // Output: Original a: 5

// var x = 1;
// console.log("x+++");
// console.log("++x");

// var x = 1;
// console.log(x--);
// console.log(--x);

// var a = 1;
// var b = 1;
// var c = 0;
// var result =a++ + --b + ++c - ++a  + ++b + c++ + b++ + a;
// console.log(result);

// function add(){
//     console.log(10+20);
//     }
// add();
// add();
// add();

// function add(a, b){
//     console.log(a+b);
// }    
// add(10,20);
// add();
// add();

// function add(a=10, b=15){
//     console.log(a+b);
// }    
// add(10,20);
// add(15,25);
// add(20);
// add();

// var add = ()=>{
//     console.log(10+20);
//    }
//    add();

// var sum  = () => {
//        console.log("Arrow function");
//    }
//    sum();
// var arr = [1,2,3,4,5];
// var square = arr.map((val)=>(val**2))
// console.log(square)

// var even = arr.filter((val)=>(val%2===0));
// e.log(even);
// //           reduse((prev,curr)=>(calculation),initialvalue);
// m = arr.reduce((total,val)=>(total+val),0);
// console.log(sum);