(()=>{"use strict";
if(document.querySelector(".swarm-cursors"))return;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const agents=[
 {name:"DESIGNER",color:"#f0442e",delay:0},
 {name:"BUILDER",color:"#234be7",delay:900},
 {name:"IDEAS",color:"#ffbd2e",delay:1700},
 {name:"CGX30",color:"#171717",delay:2400}
];
const layer=document.createElement("div");
layer.className="swarm-cursors";
layer.setAttribute("aria-hidden","true");
document.body.appendChild(layer);
const pointer='<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M2 2.2 21.5 18l-8.2 1.1-4.1 8.1L2 2.2Z" fill="currentColor" stroke="#171717" stroke-width="1.5" stroke-linejoin="round"/></svg>';
const nodes=agents.map((agent,index)=>{
 const el=document.createElement("div");
 el.className="swarm-cursor";
 el.style.setProperty("--agent-color",agent.color);
 el.style.setProperty("--agent-index",index);
 el.innerHTML=pointer+'<span class="swarm-cursor-label"></span>';
 el.querySelector("span").textContent=agent.name;
 layer.appendChild(el);
 return {el,agent,index};
});
const candidates=()=>Array.from(document.querySelectorAll("a,button,.project,.principle,.section-heading,h1,.kicker"))
 .filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>75&&r.top<innerHeight-25&&r.right>0&&r.left<innerWidth});
function move(item){
 const list=candidates();
 let x,y;
 if(list.length&&Math.random()>.18){
  const target=list[Math.floor(Math.random()*list.length)];
  const r=target.getBoundingClientRect();
  x=Math.max(12,Math.min(innerWidth-18,r.left+r.width*(.25+Math.random()*.5)));
  y=Math.max(85,Math.min(innerHeight-25,r.top+r.height*(.25+Math.random()*.5)));
 }else{
  x=innerWidth*(.12+Math.random()*.76);
  y=85+Math.random()*Math.max(80,innerHeight-145);
 }
 item.el.style.setProperty("--cursor-x",x+"px");
 item.el.style.setProperty("--cursor-y",y+"px");
 item.el.classList.add("is-moving");
 if(!reduce)item.el.style.transitionDuration=(2.1+Math.random()*1.5)+"s";
}
nodes.forEach(item=>{
 item.el.style.setProperty("--cursor-x",(innerWidth*(.18+item.index*.2))+"px");
 item.el.style.setProperty("--cursor-y",(innerHeight*(.25+item.index*.12))+"px");
});
if(reduce)return;
nodes.forEach(item=>{
 setTimeout(()=>{
  move(item);
  setInterval(()=>move(item),3200+item.index*430);
 },item.agent.delay);
});
addEventListener("resize",()=>nodes.forEach(move),{passive:true});
addEventListener("scroll",()=>{if(Math.random()>.62)nodes.forEach((item,i)=>{if(Math.random()>.45)setTimeout(()=>move(item),i*120)})},{passive:true});
})();