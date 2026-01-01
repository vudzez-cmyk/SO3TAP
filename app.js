let gold=0,energy=5500;
const g=document.getElementById("gold"),e=document.getElementById("energyFill"),o=document.getElementById("orb");
function save(){render();}
function render(){g.textContent=gold;e.style.width=(energy/5500*100)+"%";}
render();
function tap(auto=false){
 if(energy<=0)return;
 energy--;
 let gain=Date.now()<boost2xUntil?2:1;
 gold+=gain;
 save();
 if(!auto)haptic();
}
o.onclick=()=>tap();
setInterval(()=>{energy=Math.min(5500,energy+1);render()},1000);
function setScreen(s,b){
 document.querySelectorAll(".panel").forEach(p=>p.classList.add("hidden"));
 if(s==="boosts")document.getElementById("boosts").classList.remove("hidden");
 if(s==="withdraw")document.getElementById("withdraw").classList.remove("hidden");
 document.querySelectorAll(".menu button").forEach(x=>x.classList.remove("active"));
 if(b)b.classList.add("active");
}
function openBonus(){document.getElementById("dailyBonus").classList.remove("hidden");}
function claimBonus(){gold+=10;document.getElementById("dailyBonus").classList.add("hidden");save();}
function withdraw(){document.getElementById("withdrawStatus").textContent="Request sent ✔";}