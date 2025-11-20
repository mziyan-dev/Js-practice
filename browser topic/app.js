//   // Show current URL details
//   document.getElementById("fullUrl").textContent = window.location.href;
//   document.getElementById("domain").textContent = window.location.hostname;
//   document.getElementById("path").textContent = window.location.pathname;
//   document.getElementById("anchor").textContent = window.location.hash;

//   // Button to go to home page
//   document.getElementById("goHome").onclick = function() {
//     window.location.href = "https://" + window.location.hostname;
//   };

//   // Button to go to a specific anchor on current page
//   document.getElementById("goSection").onclick = function() {
//     window.location.href = window.location.href.split('#')[0] + "#section1";
//   };


// // <!-- Anchor example -->
// function goAssign() {
//   window.location.assign("https://example.com#section1");
// }

// function goReplace() {
//   window.location.replace("https://example.com#section1");
// }

// function reloadPage() {
//   window.location.reload(true)
// };


// function goBack() {
//     history.back();
//     console.log("go back function runing");
    
// }

// function goForward() {
//     history.forward();
//     console.log("go forword function runing");

// }

// function goTwoBack() {
//     history.go(-2);
//     console.log("go twoback function runing");

// }



    // let popupWindow; // handle for the pop-up

    //     document.getElementById("openPopup").addEventListener("click", function() {
    //         // Open a new window (popup)
    //         popupWindow = window.open("", "popup", "width=400,height=300");

    //         // Content for the pop-up
    //         let content = `
    //             <h1>Capuchin Monkey</h1>
    //             <img src="https://upload.wikimedia.org/wikipedia/commons/7/70/Capuchin_monkey.jpg" width="200">
    //             <p>The word "Capuchin" comes from a group of friars wearing brown robes with hoods.</p>
    //             <button onclick="window.close()">Close this Window</button>
    //         `;

    //         // Write the content inside the pop-up
    //         popupWindow.document.write(content);
    //     }); 


    //    function checkForPopBlocker() {
    //         // Small popup open karne ki koshish
    //         var testPop = window.open("", "", "width=100,height=100");

    //         // Check agar popup blocked ho (normal + IE)
    //         if (testPop === null || typeof(testPop) === "undefined") {
    //             alert("Please disable your popup blocker!");
    //         } else {
    //             // Popup khula hai, turant close karo
    //             testPop.close();
    //         }
    //     }


//  function checkForLastName() {
//     var targetField = document.getElementById("lastNameField"); // field ko variable me store kar liya

//     if (targetField.value.length === 0) { // check karo ke kuch likha hai ya nahi
//         alert("Please enter your last name"); // alert show karo
//         targetField.focus(); // cursor ko us field me le aao
//         targetField.style.background = "yellow"; // background color yellow kar do
//         return false; // form submit rok do
//     }

//     targetField.style.background = "white"; // agar filled ho gaya to background wapas white
// }

function validateRadios() {
    
    var radios = document.getElementsByName("r1"); // saare radio buttons ka group get kiya

    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) { // agar koi button checked hai
            return true; // form submit ho jaye
        }
    }

    alert("Please check one."); // agar koi selected nahi hai, alert dikhao
    return false; // form submit nahi hoga
}

