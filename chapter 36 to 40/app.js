// function syHello() {
//     console.log("hello bro");
    
// }
// syHello();


// function calcTot(merchTot) {
//   var orderTot;
//   if (merchTot >= 100) {
//     orderTot = merchTot;
//   } else if (merchTot < 50.01) {
//     orderTot = merchTot + 5;
//   } else {
//     orderTot = merchTot + 5 + (.03 * (merchTot - 50));
//   }
  
//   return orderTot; // Ye value calling code ko wapas bhej raha hai
  
// }
// calcTot(100)



// var dayOfWk = "Sun"; // Yahan "Sat", "Sun", "Mon" bhi try kar sakte ho

// // Switch statement
// switch(dayOfWk) {
//   case "Sat":
//   case "Sun":
//     alert("Whoopee! It's weekend!");
//     break;
//   case "Fri":
//     alert("TGIF!"); 
//     break;
//   default:
//     alert("Shoot me now! It's a weekday.");
// }



 // User se din puchho
//   var dayOfWk = prompt("Enter a day of the week (e.g., Mon, Tue, Wed, Thu, Fri, Sat, Sun):");

//   switch(dayOfWk) {
//     case "Mon":
//       alert("Monday: Time to get back to work!");
//       break;
//     case "Tue":
//       alert("Tuesday: Keep going, you got this!");
//       break;
//     case "Wed":
//       alert("Wednesday: Halfway through the week!");
//       break;
//     case "Thu":
//       alert("Thursday: Almost Friday!");
//       break;
//     case "Fri":
//       alert("Friday: TGIF! Party time!");
//       break;
//     case "Sat":
//     case "Sun":
//       // Fall-through: dono cases same code run karenge
//       alert("Weekend: Relax and enjoy!");
//       break;
//     default:
//       alert("Invalid day! Please enter a correct day abbreviation.");
//   }

//   alert("Thanks for checking your weekly plan!");