// var name = "ziyan";
// alert(name)




// var firstNum = 56
// var secNum = 10;
// var calc = firstNum + secNum;
// alert(calc);


// var value = 5;
// var newValue = value++
// alert(value)




// var a = 5;
// var b = a++;   
// var c = ++a; 
// console.log(a);


// var totalCost = 1 + 3 * 4;
// console.log(totalCost);


// var uerName = "Ziyan"

// alert("Thanks " + uerName + "!")


// var uerName = prompt("enter your name");
// alert(uerName);


// var userName = prompt("enter your name");

// if (userName === "ziyan") {
//     console.log("wellcome ziyan");
    
// }else{
//     console.log("sorry you are not ziyan");
    
// }
// 1. User se character input lo
// var char = prompt("Enter a single character");

// // 2. Character ka ASCII code nikaalo
// var code = char.charCodeAt(0);

// // 3. Check karo type
// if (code >= 48 && code <= 57) {
//     alert("You entered a number");
// } 
// else if (code >= 65 && code <= 90) {
//     alert("You entered an uppercase letter");
// } 
// else if (code >= 97 && code <= 122) {
//     alert("You entered a lowercase letter");
// } 
// else {
//     alert("You entered a special character or symbol");
// }



var num1  = Number(prompt("enter 1st number"))
var num2  = Number(prompt("enter 2nd number"));

if (num1 > num2) {
    alert("your first number greater then second number")
}
else if (num2 > num1) {
    alert("your second number greater then first number")
}
else if (num1 === num2) {
    alert("your number are equel")
}
