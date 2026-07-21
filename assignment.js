// Question 1. Write a JavaScript program to get the first n elements of an array 
let arr = [7, 9, 0, -2];
let n = 3;
console.log(arr.slice(0,n));

// Question 2. Write a JavaScript program to get the last n elements of an array 
let arr1 = [7, 9, 0, -2];
let n1 = 3;
console.log(arr1.slice(arr1.length - n));

// Question 3. Write a JavaScript program to check whether a string is blank or not 
let str = "";
if(str.length !== 0){
    console.log("String is not blank");
}else{
    console.log("string is blank");
}

// Question 4. Write a JavaScript program to test whether the character at the given index is lower case.
let strr = "Hello";
let idx = 3;
if(strr[3] === strr[3].toLowerCase()){
    console.log("character is lowercase");
}
else{
    console.log("character is not lowercase");
}

// Question 5. Write a JavaScript program to strip leading and trailing spaces from a string. 
let st = "  Krishna  ";
console.log(`original string = ${st}`);
console.log(` string without spaces = ${st.trim()}`);


// Question 6. Write a JavaScript program to check if an element exists in an array or not. 
let arr2 = [25, 45, 87, 98, 56];
let element = 41;
if(arr2.indexOf(element) != -1){
    console.log("Element is exists");
}
else{
    console.log("element is not exists");
}