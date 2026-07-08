
const PASSWORD = "2912004";
const lockScreen = document.getElementById("lockScreen");
const giftScreen = document.getElementById("giftScreen");
const input = document.getElementById("password");
const error = document.getElementById("error");
const btn = document.getElementById("unlockBtn");
const musicBtn = document.getElementById("musicBtn");
const audio = document.getElementById("audio");

function unlock(){
  if(input.value.trim() === PASSWORD){
    lockScreen.classList.remove("active");
    giftScreen.classList.add("active");
    window.scrollTo(0,0);
    confettiHearts(38);
  } else {
    error.textContent = "الباسورد مش صح يا ندى 😅 جرّبي تاني";
    input.animate([{transform:"translateX(0)"},{transform:"translateX(-10px)"},{transform:"translateX(10px)"},{transform:"translateX(0)"}], {duration:260});
  }
}

btn.addEventListener("click", unlock);
input.addEventListener("keydown", e => { if(e.key === "Enter") unlock(); });

musicBtn.addEventListener("click", async () => {
  try{
    await audio.play();
    musicBtn.textContent = "الميوزك شغالة 💗";
  }catch(e){
    musicBtn.textContent = "حط ملف song.mp3 الأول 🎵";
  }
});

function makeHeart(){
  const h = document.createElement("div");
  h.className = "heart";
  h.textContent = Math.random() > .5 ? "♥" : "♡";
  h.style.left = Math.random()*100 + "vw";
  h.style.fontSize = (14 + Math.random()*18) + "px";
  h.style.animationDuration = (5 + Math.random()*5) + "s";
  h.style.animationDelay = (Math.random()*1.5) + "s";
  document.getElementById("hearts").appendChild(h);
  setTimeout(()=>h.remove(), 11000);
}
setInterval(makeHeart, 550);

function confettiHearts(n){
  for(let i=0;i<n;i++) setTimeout(makeHeart, i*45);
}
