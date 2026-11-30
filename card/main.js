let left_button = document.querySelector("#left-btn");
let right_button = document.querySelector("#right-btn");
let card = document.querySelector(".cards");

let card_1 = document.querySelector(".card-1");
let card_2 = document.querySelector(".card-2");
let card_3 = document.querySelector(".card-3");
let card_4 = document.querySelector(".card-4");
let card_5 = document.querySelector(".card-5");
let card_6 = document.querySelector(".card-6");

let x = 0;
let cwc = 0;

left_button.addEventListener("click",()=>{
    x -= 1;
    cwc -= 900;
    if(x > -6){
        card.style.left = cwc + "px";
    }
    
})
right_button.addEventListener("click",()=>{

    x += 1;
    cwc += 900;
    if(x < 6){
        card.style.left = cwc + "px";
        console.log(x);
    }
})