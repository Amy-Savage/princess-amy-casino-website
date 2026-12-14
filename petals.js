// Falling pink petals + December Christmas trees. Decorative only.
(function(){
"use strict";
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
// Animated logo everywhere it is shown: pink petals fall over
// every logo (hero, header, footer) with a breathing pink glow
// from CSS. Reduced-motion above turns all of it off.
document.querySelectorAll(".logo-wrap").forEach(function(wrap){
 var layer=document.createElement("span");layer.className="logo-petals";
 layer.setAttribute("aria-hidden","true");
 for(var i=0;i<16;i++){var p=document.createElement("i");
  p.style.left=(4+Math.random()*90)+"%";
  p.style.animationDuration=(4.5+Math.random()*4.5)+"s";
  p.style.animationDelay=(-Math.random()*8)+"s";
  var sc=.55+Math.random()*.8;p.style.width=(14*sc)+"px";p.style.height=(9*sc)+"px";
  layer.appendChild(p)}
 wrap.appendChild(layer)});
var c=document.createElement("canvas");c.id="petals";c.setAttribute("aria-hidden","true");
document.body.appendChild(c);
var x=c.getContext("2d"),W,H,items=[];
var now=new Date(),m=now.getMonth(),d=now.getDate();
var christmas=(m===11)||(m===0&&d<=6);
function resize(){W=c.width=innerWidth;H=c.height=innerHeight}
addEventListener("resize",resize);resize();
function spawn(tree){return{tree:tree,x:Math.random()*W,y:-40-Math.random()*H,
 s:tree?14+Math.random()*10:5+Math.random()*7,v:.35+Math.random()*.8,
 ph:Math.random()*6.28,sw:.4+Math.random()*.9,rot:Math.random()*6.28,vr:(Math.random()-.5)*.02}}
for(var i=0;i<26;i++){var p=spawn(false);p.y=Math.random()*H;items.push(p)}
if(christmas)for(var j=0;j<8;j++){var t=spawn(true);t.y=Math.random()*H;items.push(t)}
var lights=["#ff00fa","#ffd35c","#00e5ff","#ff5252","#ffffff"];
function petal(p,t){x.save();x.translate(p.x+Math.sin(t/900+p.ph)*18*p.sw,p.y);x.rotate(p.rot);
 x.globalAlpha=.75;x.fillStyle="#ff5df2";x.shadowColor="#ff00fa";x.shadowBlur=6;
 x.beginPath();x.moveTo(0,-p.s);x.quadraticCurveTo(p.s,-p.s*.2,0,p.s);
 x.quadraticCurveTo(-p.s,-p.s*.2,0,-p.s);x.fill();x.restore()}
function tree(p,t){x.save();x.translate(p.x+Math.sin(t/1100+p.ph)*12,p.y);x.globalAlpha=.9;
 x.fillStyle="#7a4a21";x.fillRect(-2,p.s*.7,4,p.s*.45);
 for(var k=0;k<3;k++){var w=p.s*(1-k*.24),yy=p.s*.75-k*p.s*.55;
  x.fillStyle=k%2?"#1e8a4c":"#146c3a";x.beginPath();
  x.moveTo(-w/2,yy);x.lineTo(w/2,yy);x.lineTo(0,yy-p.s*.75);x.closePath();x.fill()}
 x.fillStyle="#ffd35c";x.shadowColor="#ffd35c";x.shadowBlur=8;
 x.beginPath();x.arc(0,-p.s*1.05,3,0,6.29);x.fill();x.shadowBlur=0;
 for(var n=0;n<9;n++){var lx=Math.sin(n*2.4+p.ph)*p.s*.32,ly=p.s*.55-n*p.s*.17;
  x.globalAlpha=.55+.45*Math.sin(t/240+n*1.7+p.ph);x.fillStyle=lights[n%5];
  x.beginPath();x.arc(lx,ly,2.1,0,6.29);x.fill()}
 x.restore()}
var last=0;
function frame(t){requestAnimationFrame(frame);if(t-last<33)return;last=t;
 x.clearRect(0,0,W,H);
 items.forEach(function(p){p.y+=p.v;p.rot+=p.vr;
  if(p.y>H+50){Object.assign(p,spawn(p.tree));p.y=-50}
  p.tree?tree(p,t):petal(p,t)})}
requestAnimationFrame(frame);
})();
