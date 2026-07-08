/* ===========================================
   LOADING SCREEN
=========================================== */

const loading = document.getElementById("loading");
const countdown = document.getElementById("countdown");
const title = document.getElementById("loadingTitle");
const text = document.getElementById("loadingText");

let number = 3;

const timer = setInterval(() => {

    countdown.innerHTML = number;

    number--;

    if(number < 0){

        clearInterval(timer);

        countdown.innerHTML = "❤️";

        title.innerHTML = "I Have Something";

        text.innerHTML = "Special For You...";

        setTimeout(()=>{

            title.innerHTML = "My Beautiful Princess";

            text.innerHTML = "Nanda Putri Aulia ❤️";

        },2000);

        setTimeout(()=>{

            title.innerHTML = "🎂 Happy Birthday";

            text.innerHTML = "May Allah Always Protect You";

        },4500);

        setTimeout(()=>{

            loading.style.opacity = "0";

        },7000);

       setTimeout(()=>{

    loading.style.display="none";

    const music=document.getElementById("music");

    music.play().catch(()=>{

        console.log("Browser meminta user klik Play terlebih dahulu.");

    });

    document.getElementById("disc").classList.add("rotate");

},8000);

    }

},1000);


/* ===========================================
   LETTER
=========================================== */

function openLetter(){

    document.getElementById("letterPopup").style.display="flex";

}

function closeLetter(){

    document.getElementById("letterPopup").style.display="none";

}


/* ===========================================
   MUSIC
=========================================== */

function openMusic(){

    document.getElementById("musicPopup").style.display="flex";

}

function closeMusic(){

    document.getElementById("musicPopup").style.display="none";

    pauseMusic();

}

function playMusic(){

    const music=document.getElementById("music");

    const disc=document.getElementById("disc");

    music.play();

    disc.classList.add("rotate");

}

function pauseMusic(){

    const music=document.getElementById("music");

    const disc=document.getElementById("disc");

    music.pause();

    disc.classList.remove("rotate");

}

/* ===========================================
   GALLERY
=========================================== */

const photos = [

    "img/WhatsApp Image 2026-07-07 at 21.20.48 (1).jpeg",
    "img/WhatsApp Image 2026-07-07 at 21.20.48.jpeg",
    "img/WhatsApp Image 2026-07-07 at 21.20.48 (2).jpeg",
    "img/WhatsApp Image 2026-07-07 at 21.20.48 (3).jpeg",
    "img/WhatsApp Image 2026-07-07 at 21.20.48 (4).jpeg"

];

const captions = [

    "Our First Memory ❤️",
    "You Are So Beautiful 🌸",
    "The Happiest Day 💕",
    "My Favorite Person 🤍",
    "Forever With You ❤️"

];

let current = 0;

function showGallery(){

    document.getElementById("galleryPopup").style.display = "flex";

    document.getElementById("galleryImage").src = photos[current];

    document.getElementById("caption").innerHTML = captions[current];

}

function closeGallery(){

    document.getElementById("galleryPopup").style.display = "none";

}

function nextPhoto(){

    current++;

    if(current>=photos.length){

        current=0;

        closeGallery();

        setTimeout(()=>{

            openEnding();

        },600);

        return;

    }

    document.getElementById("galleryImage").src=photos[current];

    document.getElementById("caption").innerHTML=captions[current];

}

function prevPhoto(){

    current--;

    if(current < 0){

        current = photos.length - 1;

    }

    document.getElementById("galleryImage").src = photos[current];

    document.getElementById("caption").innerHTML = captions[current];

}


/* ===========================================
   CLOSE POPUP WHEN CLICK BACKGROUND
=========================================== */

window.onclick = function(e){

    const letter = document.getElementById("letterPopup");
    const music = document.getElementById("musicPopup");
    const gallery = document.getElementById("galleryPopup");

    if(e.target == letter){

        closeLetter();

    }

    if(e.target == music){

        closeMusic();

    }

    if(e.target == gallery){

        closeGallery();

    }

};


/* ===========================================
   ESC TO CLOSE POPUP
=========================================== */

document.addEventListener("keydown",function(e){

    if(e.key === "Escape"){

        closeLetter();

        closeMusic();

        closeGallery();

    }

});

/* ===========================================
   AUTO SLIDESHOW GALLERY
=========================================== */

let autoSlide = setInterval(() => {

    const gallery = document.getElementById("galleryPopup");

    if(gallery.style.display === "flex"){

        nextPhoto();

    }

},4000);


/* ===========================================
   MUSIC AUTO STOP
=========================================== */

const music = document.getElementById("music");

music.addEventListener("ended",function(){

    document.getElementById("disc").classList.remove("rotate");

});


/* ===========================================
   FADE IN PAGE
=========================================== */

window.addEventListener("load",()=>{

    document.body.style.opacity="0";

    setTimeout(()=>{

        document.body.style.transition="opacity 1.2s";

        document.body.style.opacity="1";

    },100);

});


/* ===========================================
   CARD HOVER SOUND (OPTIONAL)
=========================================== */

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-18px) scale(1.05)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});


/* ===========================================
   TYPING EFFECT TITLE
=========================================== */

const subtitle=document.querySelector(".subtitle");

if(subtitle){

    subtitle.style.opacity="0";

    setTimeout(()=>{

        subtitle.style.transition="1.5s";

        subtitle.style.opacity="1";

    },1200);

}


/* ===========================================
   LOVE BUTTON EFFECT
=========================================== */

const buttons=document.querySelectorAll(".love-btn");

buttons.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="scale(1.08)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="scale(1)";

    });

});


/* ===========================================
   WELCOME MESSAGE
=========================================== */

setTimeout(()=>{

    console.log("❤️ Happy Birthday Nanda Putri Aulia ❤️");

},1000);

/*=====================================
      OPEN GIFT
======================================*/

const openGift=document.getElementById("openGift");

openGift.addEventListener("click",()=>{

    const music=document.getElementById("music");

    music.play();

    document.getElementById("disc").classList.add("rotate");

    loading.style.opacity="0";

    setTimeout(()=>{

        loading.style.display="none";

    },900);

});

/* ===========================================
   ENDING POPUP
=========================================== */

function openEnding(){

    document.getElementById("endingPopup").style.display="flex";

}

function closeEnding(){

    document.getElementById("endingPopup").style.display="none";

}