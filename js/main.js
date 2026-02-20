document.addEventListener("DOMContentLoaded", function(){

let typing = document.querySelector(".typing");

let words = [
"Research Oriented Learner",
"Tech Enthusiast",
"Problem Solver",
"Frontend Developer",
"Continuous Learner"
];

let i = 0;
let j = 0;
let current = "";
let isDeleting = false;

function type(){

if(i < words.length){

if(!isDeleting && j <= words[i].length){
current = words[i].substring(0,j);
typing.innerHTML = current;
j++;
}

else if(isDeleting && j >= 0){
current = words[i].substring(0,j);
typing.innerHTML = current;
j--;
}

if(j == words[i].length){
isDeleting = true;
setTimeout(type,1000);
return;
}

if(j == 0){
isDeleting = false;
i++;
}

}

setTimeout(type,100);
}

type();

});
