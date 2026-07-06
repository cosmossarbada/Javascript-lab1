console.log("Hello, World!");
let z=7;
if(z%2==0){
    console.log("The number is even.");
}
else{
    console.log("The number is odd.");
}

let a=7,   b=3, c=10;
if(a>b && a>c){
    console.log("a is the largest number.");   
}
else if(b>a && b>c){
    console.log("b is the largest number.");
}
else{
    console.log("c is the largest number.");
}

let num=5;
for (i=1; i<=10; i++){
    console.log(num + " x " + i + " = " + (num*i));
}
let t=[2,3,4,5,6];
let total=0;
for (i=0; i<t.length; i++){
    total+=t[i];
}
console.log("The total is: " + total); 
 let u=[6,7,4,8,9];
 let largest=u[0];
for (i=1; i<u.length; i++){
    if(u[i]>largest){
        largest=u[i];
    }
}
console.log("The largest number is: " + largest);
let v={name:"John", age:20, faculty:"BEIT", semester:2};
console.log("Name: " + v.name);
console.log("Age: " + v.age);
console.log("Faculty: " + v.faculty);
console.log("Semester: " + v.semester);
let factNum = 3;
let factorial = 1;
for (let i = 1; i <= factNum; i++) {
    factorial *= i;
}
console.log("The factorial of " + factNum + " is: " + factorial);
let eight=[2,5,4,7,8,9,10,17,19];
let evenCount=0;
for (let i=0; i<eight.length; i++){
    if(eight[i]%2==0){  
        evenCount++;
    }
}
console.log("The number of even numbers in the array is: " + evenCount);