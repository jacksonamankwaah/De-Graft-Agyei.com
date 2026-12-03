/* ===== EDIT YOUR LINKS HERE. Empty values stay hidden. ===== */
const CONFIG={ linkedin:"", googleScholar:"", orcid:"", researchGate:"",
  researchDoc:"" /* e.g. "documents/research.pdf", put the file in the documents folder */ };
const CV_B64=""; /* leave empty: the CV button links to documents/De-Graft_Nana_Agyei_CV.pdf */
const $=s=>document.querySelector(s), reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Menu */
const mb=$(".menu-btn"), nav=$("#menu");
mb.addEventListener("click",()=>{const o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
nav.addEventListener("click",e=>{if(e.target.tagName==="A"){nav.classList.remove("open");mb.setAttribute("aria-expanded","false")}});

/* Light / dark switch (choice is remembered on this device) */
const root=document.documentElement, tb=$("#theme-btn");
function setTheme(t,save){
  root.dataset.theme=t;
  tb.setAttribute("aria-pressed",t==="dark");
  tb.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");
  if(save){try{localStorage.setItem("theme",t)}catch(e){}}
}
setTheme(root.dataset.theme==="dark"?"dark":"light",false);
tb.addEventListener("click",()=>{
  root.classList.add("theme-anim");
  tb.classList.remove("spin");void tb.offsetWidth;tb.classList.add("spin");
  setTheme(root.dataset.theme==="dark"?"light":"dark",true);
  setTimeout(()=>root.classList.remove("theme-anim"),450);
});

/* Professional links */
const names={linkedin:"LinkedIn",googleScholar:"Google Scholar",orcid:"ORCID",researchGate:"ResearchGate"};
Object.keys(names).forEach(k=>{const u=CONFIG[k];if(u&&u.startsWith("https://")){const a=document.createElement("a");a.className="pill alt";a.target="_blank";a.rel="noopener";a.href=u;a.innerHTML="<span></span>";a.firstChild.textContent=names[k];$("#links").appendChild(a)}});

/* Research document link */
const rd=$("#research-doc");
if(CONFIG.researchDoc){rd.href=CONFIG.researchDoc;rd.target="_blank";rd.rel="noopener"}
else rd.addEventListener("click",e=>{e.preventDefault();$("#doc-note").textContent="The research document has not been added yet."});

/* CV download */
$("#cv-btn").addEventListener("click",async e=>{
  if(!CV_B64)return;
  e.preventDefault();
  try{
    const d=await window.claude.use("downloads");
    if(!d)throw 0;
    const bin=atob(CV_B64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
    await d.save({filename:"De-Graft_Nana_Agyei_CV.pdf",data:u});
  }catch(err){ if(err&&err.code==="declined")return; $("#cv-note").textContent="Download is not available in this view. Open the page in a browser to save the CV."}
});

/* Scroll reveal with stagger */
const items=document.querySelectorAll(".sec h2,.sec .orn,.sec .lead,.sec .prose,.tl div,.chips,.card,.list li,.big div,.pill,.mail,.hero-text>*");
items.forEach(el=>{el.classList.add("reveal");const i=Array.prototype.indexOf.call(el.parentNode.children,el);el.style.setProperty("--d",Math.min((i%6)*.09,.45)+"s")});
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});items.forEach(el=>io.observe(el))}else items.forEach(el=>el.classList.add("in"));

/* Progress bar, hero parallax, active menu link */
const bar=$("#progress"),hi=$(".hero-img"),secs=[...document.querySelectorAll("main section[id]")],links=[...nav.querySelectorAll("a")];
let tk=false;
function onScroll(){const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(m>0?scrollY/m:0)+")";
  if(!reduce&&hi&&scrollY<innerHeight)hi.style.translate="0 "+scrollY*.12+"px";
  let cur="top";const y=scrollY+120;secs.forEach(s=>{if(s.offsetTop<=y)cur=s.id||"top"});
  links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+(cur==="top"?"top":cur)));tk=false}
addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();