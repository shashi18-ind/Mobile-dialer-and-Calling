let one = document.getElementById('one');
let two = document.getElementById('two');
let three = document.getElementById('thre');
let four = document.getElementById('four');
let five = document.getElementById('five');
let six = document.getElementById('six');
let seven = document.getElementById('seve');
let eight = document.getElementById('eigh');
let nine = document.getElementById('nine');
let star = document.getElementById('str');
let zero = document.getElementById('zer');
let asha = document.getElementById('ash');
let input = document.querySelector('input');
let deletee = document.querySelector('.delete');
let call = document.querySelector('.call');
let screen = document.querySelector('.calling-screen');

function values(value) {
    input.value += value;
}
one.addEventListener('click', () => values('1'));
two.addEventListener('click', () => values('2'));
three.addEventListener('click', () => values('3'));
four.addEventListener('click', () => values('4'));
five.addEventListener('click', () => values('5'));
six.addEventListener('click', () => values('6'));
seven.addEventListener('click', () => values('7'));
eight.addEventListener('click', () => values('8'));
nine.addEventListener('click', () => values('9'));
star.addEventListener('click', () => values('*'));
zero.addEventListener('click', () => values('0'));
asha.addEventListener('click', () => values('#'));
deletee.addEventListener('click', () => {
    input.value = input.value.slice(0, -1);

});
let paly = new Audio('old-telephone-ringing-362034.mp3');

call.addEventListener('click', () => {

    if (input.value) {
        screen.style.opacity = 1;
        alert(`You calling this number ${input.value}`)
        paly.play();

    }
    else {
        alert("Enter the valid number");
    }
})

let reject = document.querySelector('.reject');

reject.addEventListener('click', () => {
    screen.style.opacity = 0;
    paly.pause();
})


