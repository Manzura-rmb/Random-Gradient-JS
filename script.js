const body = document.querySelector('body');
const container = document.querySelector('.container');
const grcolor = document.querySelector('.grcolor');

const value = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'f'];

function getGradient() {
    let clr ='#';
    for( let i=0; i<6; i++){
       const rndmNum =  Math.trunc(Math.random() * value.length);
       clr += value[rndmNum];
    }
    return clr;
}

function setColor() {
    const clr1 = getGradient();
    const clr2 = getGradient();
    const rndmDeg = Math.trunc(Math.random() * 360);
    const bgColor = `linear-gradient(${rndmDeg}deg, ${clr1}, ${clr2})`;
    body.style.background = bgColor;
    grcolor.textContent = bgColor;
}
setColor();

container.addEventListener('click', setColor);