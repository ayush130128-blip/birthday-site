// countdown

const birthday=new Date("March 18 2026 00:00:00").getTime();

setInterval(()=>{

let now=new Date().getTime();

let diff=birthday-now;

let d=Math.floor(diff/(1000*60*60*24));
let h=Math.floor((diff%(1000*60*60*24))/(1000*60*60));
let m=Math.floor((diff%(1000*60*60))/(1000*60));
let s=Math.floor((diff%(1000*60))/1000);

document.getElementById("days").innerHTML=d;
document.getElementById("hours").innerHTML=h;
document.getElementById("minutes").innerHTML=m;
document.getElementById("seconds").innerHTML=s;

},1000);


// open envelope

function openLetter(){

document.getElementById("envelopeSection").style.display="none";

document.getElementById("messageSection").style.display="block";

startBalloons();

typeMessage();

}


// back button

function goBack(){

document.getElementById("messageSection").style.display="none";

document.getElementById("envelopeSection").style.display="block";

}


// balloons animation

function startBalloons(){

for(let i=0;i<15;i++){

let balloon=document.createElement("div");

balloon.innerHTML="🎈";

balloon.style.position="fixed";

balloon.style.left=Math.random()*100+"%";

balloon.style.bottom="-50px";

balloon.style.fontSize="35px";

balloon.style.animation="floatUp 6s linear";

document.body.appendChild(balloon);

setTimeout(()=>{
balloon.remove();
},6000);

}

}


// typing message

const message=`happy birthday bubu 🥺💝🧿

tum mere life ke besst Insaan ho🥺

hmesa mera sth diya h kbhi akela nhi chhoda muje 🥹🥺

i will promise you ki me apke sth hmesa rhugi 💗

han bs thoda thoda gusaa dilugi pr hmesa apka sth dugi🤭

i love you soo much🥺🫶`;

let i=0;

function typeMessage(){

let target=document.getElementById("typing");

target.innerHTML="";

i=0;

let typing=setInterval(()=>{

target.innerHTML+=message.charAt(i);

i++;

if(i>=message.length){

clearInterval(typing);

}

},40);

}
