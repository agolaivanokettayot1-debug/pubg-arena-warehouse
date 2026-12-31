const $=id=>document.getElementById(id);
const canvas=$("game"),ctx=canvas.getContext("2d");
let W,H;function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight}addEventListener("resize",resize);resize();

$("startBtn").onclick=()=>{
  $("lobby").classList.add("hidden");
  $("loading").classList.remove("hidden");
  let p=0;
  const t=setInterval(()=>{
    p+=2;$("loadBar").style.width=p+"%";$("loadText").textContent="Loading... "+p+"%";
    if(p>=100){clearInterval(t);$("loading").classList.add("hidden");canvas.classList.remove("hidden");$("hud").classList.remove("hidden");startGame();}
  },100);
};

const map=[
"1111111111111111",
"1000000000000001",
"1001100000110001",
"1001100000110001",
"1000000110000001",
"1000000110000001",
"1001100000110001",
"1001100000110001",
"1000000000000001",
"1000000110000001",
"1001100110011001",
"1001100000110001",
"1000000000000001",
"1000000000000001",
"1111111111111111"];
const MW=16,MH=15;
const wall=(x,y)=>x<0||y<0||x>=MW||y>=MH||map[y|0][x|0]=="1";

let player,bots,keys={},joy={x:0,y:0},scope=1,fpp=false,blue=0,red=0,playing=false,last=
  #game{pointer-events:none}
#lobby{position:fixed;inset:0;z-index:50}
#startBtn{position:relative;z-index:60}
