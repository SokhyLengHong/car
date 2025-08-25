// GET ALL ELEMENTS WITH ELEMENT SELECTOR
const car = document.getElementById("car");
const leftBtn = document.getElementById("left-btn");
const rightBtn = document.getElementById("right-btn");
const lightBtn = document.getElementById("light-btn");
const headlight = document.getElementById("head-light");
// LOGIC FOR CAR MOVE LEFT
let distance = 20;

leftBtn.addEventListener("click", () => {
    distance -= 100;
    car.style.transform = `translateX(${distance}px)`;
})

rightBtn.addEventListener("click", () => {
    distance += 100;
    car.style.transform = `translateX(${distance}px)`;
})


// LOGIC FOR CAR MOVE RIGHT


// LOGIC FOR HEADLIGHT TOGGLING
let isLightOn = false;
lightBtn.addEventListener("click", () => {
    if(isLightOn){
        headlight.style.display = "none"
        isLightOn = false;
    }else{
        headlight.style.display = "block"
        isLightOn = true;
    }
})