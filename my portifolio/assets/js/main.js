// =============================
// MOBILE MENU
// =============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.onclick=()=>{

        navLinks.classList.remove("active");

    }

});


// =============================
// TYPING EFFECT
// =============================

const words=[

"Full Stack Developer",
"UI / UX Designer",
"Graphic Designer",
"IT Specialist"

];

let wordIndex=0;
let letterIndex=0;
let currentWord="";
let isDeleting=false;

const typing=document.getElementById("typing");

function type(){

    currentWord=words[wordIndex];

    if(!isDeleting){

        typing.textContent=currentWord.substring(0,letterIndex++);

        if(letterIndex>currentWord.length){

            isDeleting=true;

            setTimeout(type,1500);

            return;

        }

    }

    else{

        typing.textContent=currentWord.substring(0,letterIndex--);

        if(letterIndex<0){

            isDeleting=false;

            wordIndex=(wordIndex+1)%words.length;

        }

    }

    setTimeout(type,isDeleting?60:120);

}

type();
/* ==========================
   ANIMATE SKILL BARS
========================== */

const bars = document.querySelectorAll(".progress-bar");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.width = entry.target.dataset.width;

        }

    });

},{
    threshold:0.5
});

bars.forEach(bar => observer.observe(bar));
/* ==========================
   PROJECT FILTER
========================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(card => {

            if (filter === "all" || card.classList.contains(filter)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});