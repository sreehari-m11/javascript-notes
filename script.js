// let a = 25;
// console.log(a);

// let firstName = "Alex";
// console.log(firstName);

// let num = 229804390924820985245098209520n;
// console.log(num + 2n);

// let b = undefined;
// console.log(b);

// let c = null;
// console.log(c);

// const isLoggedIn = true;
// console.log(isLoggedIn);

// let first = Symbol(a);
// let second = Symbol(a);
// console.log(first);
// console.log(second);


//Function Scope:
var words = "Outside function var"
console.log(words);

function greet() {
    var words = "Inside function var";
    console.log(words);
}
greet();
console.log(words);

//Block Scope:
let words2 = "Outside Block let";
const words3 = "Outside Block const";
var words4 = "Outside block var";

console.log("OUTSIDE BLOCK SECTION:")
console.log(words2);
console.log(words3);
console.log(words4);
{
    console.log("INSIDE BLOCK SECTION:")

    let words2 = "Inside Block let";
    console.log(words2);

    const words3 = "Inside Block const";
    console.log(words3);

    var words4 = "Inside block var";
    console.log(words4);
}

console.log("OUTSIDE BLOCK AGAIN:")

console.log(words2);
console.log(words3);
console.log(words4);



//HOISTING:
// console.log(word);
// // console.log(letter);
// // console.log(age);

// let letter = 'S';
// const age = 20;
// var word = "Dream";

// console.log(word);
// console.log(letter);
// console.log(age);   