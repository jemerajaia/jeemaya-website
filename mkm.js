const photos=[
"lf.jpg",
"ns.jpg",
"lf2.jpg"
];

const feed=document.getElementById("photoFeed");

/* CREATE PHOTO CONTAINERS */
photos.forEach((src,index)=>{

const card=document.createElement("div");
card.className="photo-card fade";

const img=document.createElement("img");
img.src=src;

const caption=document.createElement("div");
caption.className="caption";


card.appendChild(img);
card.appendChild(caption);
feed.appendChild(card);

});

//button

const noBtn=document.getElementById("noBtn");
const yesBtn=document.getElementById("yesBtn");
const heartBurst=document.getElementById("heartBurst");

let noClicks=0;
let yesScale=1;

/* NO BUTTON CLICK */
noBtn.addEventListener("click",()=>{

noClicks++;
yesScale+=0.15;

yesBtn.style.transform=`scale(${yesScale})`;

/* RANDOM POSITION ANYWHERE */
noBtn.style.position="fixed";

const maxX=window.innerWidth-120;
const maxY=window.innerHeight-60;

const randomX=Math.random()*maxX;
const randomY=Math.random()*maxY;

noBtn.style.left=randomX+"px";
noBtn.style.top=randomY+"px";

/* AFTER 10 CLICKS */
if(noClicks>=10){

noBtn.style.display="none";

yesBtn.textContent="YES (This is your only choice)";
yesBtn.style.transform="scale(1.6)";

}

});


/* HEART BURST FUNCTION */
function heartOutburst(originX,originY){

for(let i=0;i<30;i++){

const heart=document.createElement("div");
heart.className="heart";
heart.textContent="💚";

/* START POSITION */
heart.style.left=originX+"px";
heart.style.top=originY+"px";

/* RANDOM DIRECTION */
const randomX=(Math.random()-0.5)*400+"px";
const randomY=(Math.random()-0.5)*400+"px";

heart.style.setProperty("--x",randomX);
heart.style.setProperty("--y",randomY);

document.body.appendChild(heart);

/* REMOVE AFTER ANIMATION */
setTimeout(()=>{
heart.remove();
},1200);

}
}


/* YES BUTTON */
yesBtn.addEventListener("click",(e)=>{

const rect=yesBtn.getBoundingClientRect();

/* HEART EXPLOSION */
heartOutburst(
rect.left + rect.width/2,
rect.top + rect.height/2
);

/* DELAY REDIRECT FOR CINEMATIC EFFECT */
setTimeout(()=>{
window.location.href="foryoumkm.html";
},1200);

});




/* ROMANTIC SCROLL FADE */
const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
});

document.querySelectorAll(".fade").forEach(el=>{
observer.observe(el);
});
