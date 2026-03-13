const links = document.querySelectorAll("nav a");

for (const link of links) {

link.addEventListener("click", smoothScroll);

}

function smoothScroll(e){

e.preventDefault();

const href = this.getAttribute("href");

document.querySelector(href).scrollIntoView({

behavior:"smooth"

});

}



const text = [
"Computer Instructor",
"Digital Skills Trainer",
"BBA Student"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type(){

if(count === text.length){
count = 0;
}

currentText = text[count];
letter = currentText.slice(0, ++index);

document.querySelector(".typing").textContent = letter;

if(letter.length === currentText.length){

count++;
index = 0;

setTimeout(type, 1000);

}else{

setTimeout(type, 100);

}

}

type();