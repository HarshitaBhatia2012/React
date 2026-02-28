console.log("Hello world");

//write a program to create an array of squares of all numbers from arr usig map function
//expected output=[1,4,9,16]
//hint- map takes a callback

let arr=[1,2,3,4];
let squaredarr=arr.map((x)=> x*x );
console.log(squaredarr);