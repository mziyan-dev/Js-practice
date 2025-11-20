
// const head = document.querySelector("#h1");
// const btn = document.querySelector(".ebtn");
// btn.addEventListener('click', () => {
//    head.style.color = 'blue';
// });

// document.querySelector('input').addEventListener('keypress', () => {
//    console.log("Key pressed!");
// })

// document.querySelector('input').addEventListener('keydown', () => {
//    console.log("Key pressed!");
// })

// document.querySelector('input').addEventListener('keyup', (e) => {
//    console.log(e.key,"Key pressed!");
   
// });

// head.addEventListener('mouseover', () => {
//    alert("You clicked the heading!");
// });



const allpara = document.querySelectorAll('p');
allpara.forEach(para =>{
   para.addEventListener('click', (e) => {
    
    //   console.log(e.currentTarget.innerText);
        e.target.style.backgroundColor = 'green';
      
})    
});

document.querySelector('button').addEventListener('click', (e) => {
 e.currentTarget.parentElement.style.backgroundColor = 'black';
 e.currentTarget.parentElement.style.color = 'white';           
})













