// function doubleText() {
//     var par = document.getElementsByTagName("p");

//     for (var i = 0; i < par.length; i++) {
//         par[i].style.fontSize = "2em";
//     }
// }


// function shortText() {
//     var par = document.getElementsByTagName("p");

//     for (var i = 0; i < par.length; i++) {
//         par[i].style.fontSize = "1em";
//     }
     
// }



// var e = document.querySelector("body");
// let isblack  = false;

// function changeRules() {
//   if (isblack === true) {
//      e.style.backgroundColor = "black";
//     isblack  = false

//   }else{
//     e.style.backgroundColor = "white";
//     isblack  = true 

//   } 
  
  
// }
// changeRules()

// function defaultRules() {
//     // var e = document.getElementById("rules");
// var e = document.querySelector("body");
//      e.style.backgroundColor = "white";
  
     
//     // var paragraphs = e.getElementsByTagName("p");

//     // for (var i = 0; i < paragraphs.length; i++) {
//     //     paragraphs[i].style.color = "black";
//     // }
// }


   // for (var i = 0; i < paragraphs.length; i++) {
    //     paragraphs[i].style.color = "green";
    // }
    // var paragraphs = e.getElementsByTagName("p");


//     function resizeImages() {
//     var pics = document.getElementsByTagName("img");

//     for (var i = 0; i < pics.length; i++) {
//         pics[i].style.width = "200px";
//     }
// }

// function colorCells() {
//     var t = document.getElementById("table9");
//     var cells = t.getElementsByTagName("td");

//     for (var i = 0; i < cells.length; i++) {
//         cells[i].style.backgroundColor = "pink";
//     }
// }


// function readParagraph() {
//   var d = document.getElementById("ny");
//   var p = d.childNodes[1];   // second child (actual <p>)

//   alert(p.innerHTML); // Show text of 2nd p
// }



// let plan1 = {
//     name : "shoes",
//     price : 50,
//     color : "black"
// }


// var plan1 = {
//   name: "Basic",
//   price: 3.99,
//   space: 100,
//   transfer: 1000,
//   pages: 10,
//   discountMonths: [6, 7] // July = 6, August = 7 (0 se counting)
// }


// plan1.name = "hat";
// plan1.price = 100;
// plan1.size = "medium";
// console.log(plan1);

// function calcAnnual() {
//   var bestPrice = plan1.price;
//   var currDate = new Date();
//   var thisMo = currDate.getMonth();

//   for (var i = 0; i < plan1.discountMonths.length; i++) {
//     if (plan1.discountMonths[i] === thisMo) {
//       bestPrice = plan1.price * 0.8; // 20% discount
//       break;
//     }
//   }

//   return bestPrice * 12; // annual price
// }

// var annualPrice = calcAnnual();

// function Plan(name, price, space, transfer, pages, discountMonths) {
//   this.name = name;
//   this.price = price;
//   this.space = space;
//   this.transfer = transfer;
//   this.pages = pages;
//   this.discountMonths = discountMonths;
// }

// let plan1 = new Plan("shoes", 3.99, 100, 1000, 10, [6, 7]);
// let plan2 = new Plan("wallets", 3.99, 100, 1000, 10, [6, 7]);
// let plan3 = new Plan("watches", 3.99, 100, 1000, 10, [6, 7]);
// console.log(plan1,plan2,plan3);




// function Plan(name, price, space, transfer, pages, discountMonths) {
//   this.name = name;
//   this.price = price;
//   this.space = space;
//   this.transfer = transfer;
//   this.pages = pages;
//   this.discountMonths = discountMonths;

//   this.calcAnnual = function(percentIfDisc) {
//     var bestPrice = this.price;
//     var currDate = new Date();
//     var thisMo = currDate.getMonth();

//     for (var i = 0; i < this.discountMonths.length; i++) {
//       if (this.discountMonths[i] === thisMo) {
//         bestPrice = this.price * percentIfDisc;
//         break;
//       }
//     }

//     return bestPrice * 12;
//   };
// }




//  // 1️⃣ Create the object
//     var plan1 = {
//       name: "Basic",
//       price: 3.99,
//       space: 100,
//       transfer: 1000,
//       pages: 10,
//       discountMonths: [6, 7],
//       calcAnnual: function(percentIfDisc) {
//         var bestPrice = this.price;
//         var currDate = new Date();
//         var thisMo = currDate.getMonth();
//         for (var i = 0; i < this.discountMonths.length; i++) {
//           if (this.discountMonths[i] === thisMo) {
//             bestPrice = this.price * percentIfDisc;
//             break;
//           }
//         }
//         return bestPrice * 12;
//       }
//     };

//     // 2️⃣ Check if property exists (in)
//     console.log('"price" in plan1:', "price" in plan1);           // true
//     console.log('"location" in plan1:', "location" in plan1);     // false
//     console.log('"calcAnnual" in plan1:', "calcAnnual" in plan1); // true (method is also property)

//     // 3️⃣ List all properties (including method)
//     var allProps = [];
//     for (var prop in plan1) {
//       allProps.push(prop);
//     }
//     console.log("All properties (including methods):", allProps);

//     // 4️⃣ List only own properties (omit prototype)
//     var ownProps = [];
//     for (var prop in plan1) {
//       if (plan1.hasOwnProperty(prop)) {
//         ownProps.push(prop);
//       }
//     }
//     console.log("Own properties only:", ownProps);

//     // 5️⃣ Check a single own property
//     console.log('Does plan1 own "price"?', plan1.hasOwnProperty("price"));   // true
//     console.log('Does plan1 own "calcAnnual"?', plan1.hasOwnProperty("calcAnnual")); // true

//     // 6️⃣ Call the method
//     var annualCost = plan1.calcAnnual(0.8); // 20% discount if current month is discount month
//     console.log("Annual cost (with discount if applicable):", annualCost.toFixed(2));



    // var itemsArray = [
    //         {name: "juice", price: 50, quantity: 3},
    //         {name: "cookie", price: 30, quantity: 9},
    //         {name: "shirt", price: 880, quantity: 1},
    //         {name: "pen", price: 100, quantity: 2}
    //     ];

    //     var resultsDiv = document.getElementById("results");

    //     // Har item ka total aur grand total ek sath calculate
    //     var grandTotal = itemsArray.reduce((accumulator, item) => {
    //         var total = item.price * item.quantity;
    //         resultsDiv.innerHTML += `<p>${item.name}: ${item.price} x ${item.quantity} = ${total}</p>`;
    //         return accumulator + total;
    //     }, 0); // 0 is initial value of accumulator

    //     resultsDiv.innerHTML += `<h2>Grand Total: ${grandTotal}</h2>`;

