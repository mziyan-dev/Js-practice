// Create Function FullName ;

// accept two parametres "fullName" , "lastName"




// function fullName(firstName,lastName){
//   var firstName;
//   var lastName;
//   console.log(`hi my name is ${firstName} ${lastName}`.toUpperCase());
  
// }
// fullName("muhammad","ziyan")


const globalNumber = 5;

function add(num1,num2){
  const result  = num1 + num2 + globalNumber;
  return result
}
console.log(add(3,4));

