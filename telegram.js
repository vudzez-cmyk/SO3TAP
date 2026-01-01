document.addEventListener("DOMContentLoaded",()=>{
let p=0;const e=document.getElementById("loadPercent");
const t=setInterval(()=>{
 p+=5;
 if(p>=100){clearInterval(t);
 document.querySelector(".loader").style.display="none";
 const app=document.getElementById("app");
 app.classList.remove("hidden");
 setTimeout(()=>app.classList.add("show"),50);}
 e.textContent=p;
},80);
});
function haptic(){if(window.Telegram?.WebApp?.HapticFeedback){Telegram.WebApp.HapticFeedback.impactOccurred("light")}}