// var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// var now = new Date();
// var theDay = now.getDay();
// var nameOfToday = dayNames[theDay];


// document.write("Today is " + nameOfToday);
// document.write("<br>");
// document.write("Date: " + now.getDate());
// document.write("<br>");
// document.write("Month: " + (now.getMonth() + 1));
// document.write("<br>");
// document.write("Year: " + now.getFullYear());







// var d = new Date();

// // Extract individual parts
// var month = d.getMonth();           // 0-11
// var day = d.getDate();              // 1-31
// var year = d.getFullYear();         // 4-digit year
// var hours = d.getHours();           // 0-23
// var minutes = d.getMinutes();       // 0-59
// var seconds = d.getSeconds();       // 0-59
// var milliseconds = d.getMilliseconds(); // 0-999
// var timeSince1970 = d.getTime();    // milliseconds since Jan 1, 1970

// // Month number ko readable month name mein convert karo
// var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", 
//                   "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// var monthName = monthNames[month];

// // Browser mein display karo
// document.write("Current Date: " + day + " " + monthName + ", " + year + "<br>");
// document.write("Current Time: " + hours + ":" + minutes + ":" + seconds + "<br>");
// document.write("Milliseconds: " + milliseconds + "<br>");
// document.write("Milliseconds since Jan 1, 1970: " + timeSince1970);