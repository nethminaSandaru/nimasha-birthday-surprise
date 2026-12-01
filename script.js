const screens = [...document.querySelectorAll(".screen")];
const heartRain = document.getElementById("heart-rain");
let rainTimer;
function showScreen(id){
  screens.forEach(s=>s.classList.toggle("active",s.id===id));
  window.scrollTo({top:0,behavior:"smooth"});
}
function makeHeart(){
  const h=document.createElement("span");
  h.className="rain-heart";
  h.textContent=["♥","♡","❤"][Math.floor(Math.random()*3)];
  h.style.left=Math.random()*100+"vw";
  h.style.fontSize=(12+Math.random()*22)+"px";
  h.style.animationDuration=(5+Math.random()*6)+"s";
  h.style.setProperty("--drift",(Math.random()*160-80)+"px");
  heartRain.appendChild(h);
  setTimeout(()=>h.remove(),11500);
}
function startRain(){if(!rainTimer)rainTimer=setInterval(makeHeart,230)}
function stopRain(){clearInterval(rainTimer);rainTimer=null;heartRain.innerHTML=""}
startRain();

const countdown=document.getElementById("countdown");
let count=3;
const countInterval=setInterval(()=>{
  count--;
  if(count>0)countdown.textContent=count;
  else{
    clearInterval(countInterval);
    countdown.textContent="♥";
    document.querySelector(".intro-title").classList.add("show");
    document.getElementById("continueIntro").classList.add("ready");
  }
},850);

document.getElementById("continueIntro").addEventListener("click",()=>showScreen("heartScreen"));
function fireworks(){
  const symbols=["✦","✧","♥","✺","❀"];
  for(let i=0;i<34;i++){
    const el=document.createElement("span");
    el.className="firework";
    el.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left=(8+Math.random()*84)+"vw";
    el.style.top=(12+Math.random()*65)+"vh";
    el.style.color=["#ffd5a4","#ff9fbe","#fff0d5","#eaa4d0"][i%4];
    el.style.setProperty("--x",(Math.random()*180-90)+"px");
    el.style.setProperty("--y",(Math.random()*180-90)+"px");
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),1500);
  }
}
document.getElementById("bigHeart").addEventListener("click",()=>{
  stopRain();fireworks();showScreen("celebration");
});
document.getElementById("heartHint").addEventListener("click",()=>document.getElementById("bigHeart").click());
document.getElementById("openBook").addEventListener("click",()=>{showScreen("bookScreen");updatePage()});

const pages=[...document.querySelectorAll(".page")];
let pageIndex=0;
const pageNames=["Cover","A little moment","A lovely smile","A birthday poem","Keep shining","A beautiful moment","A note from Sandaru"];
function updatePage(){
  pages.forEach((p,i)=>p.classList.toggle("current",i===pageIndex));
  document.getElementById("prevPage").disabled=pageIndex===0;
  document.getElementById("nextPage").textContent=pageIndex===pages.length-1?"Finish ♥":"Next →";
  document.getElementById("pageStatus").textContent=`${pageNames[pageIndex]} · ${pageIndex+1} / ${pages.length}`;
}
document.getElementById("prevPage").addEventListener("click",()=>{if(pageIndex>0){pageIndex--;updatePage()}});
document.getElementById("nextPage").addEventListener("click",()=>{
  if(pageIndex<pages.length-1){pageIndex++;updatePage()}
  else showScreen("finalScreen");
});
document.getElementById("replay").addEventListener("click",()=>{
  pageIndex=0;updatePage();startRain();showScreen("intro");
});
const musicToggle=document.getElementById("musicToggle");
const musicContent=document.getElementById("musicContent");
musicToggle.addEventListener("click",()=>{
  const opening=musicContent.hidden;
  musicContent.hidden=!opening;
  musicToggle.setAttribute("aria-expanded",String(opening));
});
