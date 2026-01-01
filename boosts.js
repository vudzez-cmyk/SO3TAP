let boost2xUntil=0,autoTapUntil=0;
function buyBoost2x(){if(gold<50)return;gold-=50;boost2xUntil=Date.now()+30000;save();}
function buyAutoTap(){if(gold<100)return;gold-=100;autoTapUntil=Date.now()+60000;save();}
setInterval(()=>{if(Date.now()<autoTapUntil)tap(true)},2000);