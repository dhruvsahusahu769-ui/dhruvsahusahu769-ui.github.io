(function(){
 var c=(window.BR_STATS||{}).goatcounter;
 if(!c||!/^[a-z0-9-]{2,40}$/i.test(c)||location.protocol!=="https:")return;
 var app=false;
 try{app=matchMedia("(display-mode: standalone)").matches||String(document.referrer).indexOf("android-app://")===0}catch(e){}
 try{if(sessionStorage.getItem("br-hit"))return;sessionStorage.setItem("br-hit","1")}catch(e){}
 var u="https://"+c+".goatcounter.com/count?p="+encodeURIComponent(app?"/installed-app":"/")+"&t="+encodeURIComponent("Rain Radar")+"&r="+encodeURIComponent(app?"":document.referrer)+"&s="+screen.width+","+screen.height+",1";
 new Image().src=u})();
