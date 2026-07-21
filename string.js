// String are Immutable in JS 
//    -> No Change can be made to strings
    //   -> Whenever we do try to make a change, a new String is created and old one remains same.         


// 1. trim() method --> remove space from start and end of the string but no remove space between of the string 
let str = "  Hello  Krishna  ";
console.log(str);
console.log(str.trim());


// let password = prompt("set your password");
// let newPass = password.trim();
// console.log(newPass);


// 2. toUpperCase() and toLowerCase() Method 
let str1 = "Hare Krishna";
console.log(str1.toUpperCase());
console.log(str1.toLowerCase());


// 3. indexOf() method --> Returns the first index of occurrence of some value in String. Or gives -1 if not found. 
let str2 = "ILoveCoding";
console.log(str2.indexOf("Love"));
console.log(str2.indexOf("J"));
console.log(str2.indexOf("o"));


// 4. Method Chaining --> Using one method after another method. Order of execution will be left to right. 
let str3 = "  Hare Krishna  ";
console.log(str3.toUpperCase().trim());


// 5. slice() method --> Returns a part of the original string as a new string. 
let str4 = "ILoveCoding";
console.log(str4.slice(5));
console.log(str4.slice(1,4));
// str4.length-2 = 9;
console.log(str4.slice(-2));


// 6. replace() and replaceAll() method --> Searches a value in the string & returns a new string with the value replaced. 
let str5 = "ILoveCoding";
console.log(str5.replace("Love", "do"));
console.log(str5.replace("o", "x"));
console.log(str5.replaceAll("o", "x"));


// 7. repeat() method --> Returns a string with the number of copies of a string
let str6 = "Apple";
console.log(str6.repeat(3));
console.log(str6.repeat(2));
console.log(str6.repeat(1));