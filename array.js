// Creating Arrays
let marks = [99, 85, 93, 76, 62];
let names = ["Apple", "Mango", "Banana", "Grapes"];
// Mixed array 
let info = ["Aman", 25, 6.4];
// Empty array 
let newArr = [];
console.log(marks);
console.log(marks[2]);
console.log(marks.length);
console.log(names);
console.log(names[0]);
console.log(names[0].length);
console.log(names[0][0]);
console.log(info);
console.log(info[1]);
console.log(info.length);
console.log(newArr);
console.log(newArr.length);
console.log([1,2,3,4,5].length);


// Arrays are mutable
let fruits = ["Orange", "Papaya", "watermilon"];
console.log(fruits);
fruits[1] = "Banana";
console.log(fruits);
fruits[10] = "Apple";
console.log(fruits);


// Arrays Methods
// 1. push() : add to end. 
// 2. unshift() : add to start. 
// 3. pop() : delete from end & returns it. 
// 4. shift() : delete from start & return it. 
let cars = ["audi", "bmw", "xuv", "maruti"];
console.log(cars);
cars.push("thar");
console.log(cars);
cars.unshift("defender");
console.log(cars);
let last = cars.pop();
console.log(last);
console.log(cars);
let start = cars.shift();
console.log(start);
console.log(cars);

// 5. indexOf() : returns index of something
// 6. includes() : search for a value 
let primary = ["red", "yellow", "blue"];
console.log(primary.indexOf("yellow"));
console.log(primary.indexOf("green"));
console.log(primary.indexOf("Yellow"));

console.log(primary.includes("red"));
console.log(primary.includes("green"));

// 7. concat() : merge two arrays
let primary1 = ["red", "yellow", "blue"];
let secondary = ["orange", "green", "black"];
console.log(secondary.concat(primary1));

// 8. reverse() : reverse an array 
console.log(primary1.reverse());

// 9. slice() : copies a portion of an array 
let colors = ["red", "yellow", "blue", "orangr", "pink", "white"];
console.log(colors.slice())
console.log(colors.slice(2))
console.log(colors.slice(2,3))
console.log(colors.slice(-2))

// 10. splice() : removes / replaces / add elements in place 
//    splice(start, deleteCount, item0....itemN)
console.log(colors.splice(4));
console.log(colors);
console.log(colors.splice(0,1));
console.log(colors);
console.log(colors.splice(0,1,"black","grey"));
console.log(colors);

// 11. sort() : sorts an array
let name = ["Ram", "Shyam", "Mohan", "Rohan"];
console.log(name.sort());

let number = [99,58,63,21,78,10,58];
console.log(number.sort());


// Constant Array 
const arr = [1,2,3,4];
console.log(arr);
arr.push(5);
console.log(arr);
arr.pop();
console.log(arr);
// hum constant ke case mai ye nahi kar sakte hai 
// kyoki hum array ke case mai address change nahi kar sakte hai
// arr = [5,6,8,9];
// arr = number;


// Nested Arrays : array of arrays 
let nums = [[2,4],[3,6,9],[4,8]];
console.log(nums);
console.log(nums[0][1]);
console.log(nums[1][2]);

