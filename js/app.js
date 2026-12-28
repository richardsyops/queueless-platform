const LAB_CONFIG={mode:"auto",owner:"richardsyops",hubRepository:"december-projects-hub",pagesRoot:"https://richardsyops.github.io/",localSiblingPath:"../"};
const local=location.protocol==="file:"||["localhost","127.0.0.1"].includes(location.hostname);
document.querySelectorAll("[data-lab-home]").forEach(a=>a.href=(local?LAB_CONFIG.localSiblingPath:LAB_CONFIG.pagesRoot)+LAB_CONFIG.hubRepository+"/");
const $=s=>document.querySelector(s),root=document.documentElement,themeButton=$(".theme-toggle");
function setTheme(value){root.dataset.theme=value;themeButton.setAttribute("aria-label",value==="dark"?"Switch to light theme":"Switch to dark theme");themeButton.innerHTML='<i data-lucide="'+(value==="dark"?"sun":"moon")+'"></i>';try{localStorage.setItem("queueless-theme-v2",value)}catch(e){}if(window.lucide)lucide.createIcons()}
let theme="light";try{theme=localStorage.getItem("queueless-theme-v2")||"light"}catch(e){}setTheme(theme==="dark"?"dark":"light");themeButton.addEventListener("click",()=>setTheme(root.dataset.theme==="light"?"dark":"light"));
const services=[
{id:"A",name:"General Enquiries",desc:"Get help and find the right service desk.",icon:"info",wait:9,line:3,next:16},
{id:"B",name:"Registration & Records",desc:"New registrations, records and information updates.",icon:"clipboard-list",wait:5,line:2,next:31},
{id:"C",name:"Payments & Collections",desc:"Payments, receipts and collection services.",icon:"wallet",wait:14,line:6,next:42},
{id:"D",name:"Customer Support",desc:"Speak with a staff member about your request.",icon:"headset",wait:10,line:4,next:12}
];
const KEY="queueless-ogb-v3";
const BRANCHES=["LAUTECH Teaching Hospital (OPD)","Ogbomoso North Secretariat","Taki Commercial Bank Branch","Under G Service Hub"];
const sampleTicket={service:"A",number:"A-019",position:3,startPosition:3,waitEach:3,branch:BRANCHES[0]};
const sampleHistory=[{number:"B-014",service:"Registration & Records",serviceId:"B",branch:BRANCHES[1],date:"2026-12-10T10:20:00.000Z",status:"Completed"},{number:"C-031",service:"Payments & Collections",serviceId:"C",branch:BRANCHES[2],date:"2026-12-06T09:10:00.000Z",status:"Left queue"},{number:"A-008",service:"General Enquiries",serviceId:"A",branch:BRANCHES[0],date:"2026-11-29T11:45:00.000Z",status:"Completed"}];
const defaultState=()=>({ticket:{...sampleTicket},branch:BRANCHES[0],history:sampleHistory.map(item=>({...item}))});
function validTicket(ticket){
 if(!ticket||typeof ticket!=="object"||Array.isArray(ticket)||!services.some(service=>service.id===ticket.service))return false;
 return typeof ticket.number==="string"&&new RegExp("^"+ticket.service+"-[0-9]{3}$").test(ticket.number)&&Number.isInteger(ticket.position)&&ticket.position>=0&&Number.isInteger(ticket.startPosition)&&ticket.startPosition>0&&ticket.position<=ticket.startPosition&&Number.isInteger(ticket.waitEach)&&ticket.waitEach>0&&BRANCHES.includes(ticket.branch)&&(ticket.status===undefined||ticket.status==="Completed");
}
function validVisit(visit){
 return !!visit&&typeof visit==="object"&&!Array.isArray(visit)&&typeof visit.number==="string"&&/^[A-D]-[0-9]{3}$/.test(visit.number)&&services.some(service=>service.id===visit.serviceId)&&typeof visit.service==="string"&&BRANCHES.includes(visit.branch)&&typeof visit.date==="string"&&!Number.isNaN(Date.parse(visit.date))&&["Completed","Left queue"].includes(visit.status);
}
function normalizeState(saved){
 const base=defaultState();
 if(!saved||typeof saved!=="object"||Array.isArray(saved))return base;
 base.branch=BRANCHES.includes(saved.branch)?saved.branch:base.branch;
 base.ticket=saved.ticket===null?null:validTicket(saved.ticket)?{...saved.ticket,branch:BRANCHES.includes(saved.ticket.branch)?saved.ticket.branch:base.branch}:null;
 base.history=Array.isArray(saved.history)?saved.history.filter(validVisit).slice(0,30):base.history;
 return base;
}
let state=defaultState();
try{state=normalizeState(JSON.parse(localStorage.getItem(KEY)||"null"))}catch(e){state=defaultState()}
let countdown=45,timer=null,toastTimer;
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){notify("Browser storage is unavailable.")}}
function notify(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200)}
function serviceFor(id){return services.find(s=>s.id===id)}
function barcode(){return '<svg viewBox="0 0 150 42" role="img" aria-label="Decorative queue barcode"><path d="M2 2v38M6 2v38M12 2v38M17 2v38M21 2v38M29 2v38M33 2v38M38 2v38M45 2v38M49 2v38M54 2v38M61 2v38M66 2v38M70 2v38M77 2v38M82 2v38M88 2v38M92 2v38M99 2v38M104 2v38M109 2v38M116 2v38M120 2v38M127 2v38M132 2v38M139 2v38M145 2v38" stroke="currentColor" stroke-width="2"/></svg>'}
function renderServices(){const host=$("#service-list");host.replaceChildren();services.forEach(service=>{const card=document.createElement("article");card.className="service-card";card.innerHTML='<span class="service-icon"><i data-lucide="'+service.icon+'"></i></span><div class="service-info"><h3></h3><p></p><div class="service-meta"><span>~<b>'+service.wait+'</b> min wait</span><span>· <b>'+service.line+'</b> in line</span></div></div><button class="join-button" type="button">Get ticket</button>';card.querySelector("h3").textContent=service.name;card.querySelector(".service-info p").textContent=service.desc;const button=card.querySelector("button");button.disabled=!!state.ticket&&state.ticket.service===service.id;button.textContent=state.ticket?(state.ticket.service===service.id?"Current service":"Switch service"):"Get ticket";button.addEventListener("click",()=>join(service.id));host.append(card)});if(window.lucide)lucide.createIcons()}
function renderTicket(){const t=state.ticket,controls=$("#ticket-controls"),service=t?serviceFor(t.service):null;$("#ticket-branch").textContent=state.branch;$("#branch-name").textContent=state.branch;controls.hidden=!t;
 if(!t){$("#ticket-service").textContent="Choose a service to join";$("#ticket-service-sub").textContent="Your next visit starts here.";$("#ticket-number").textContent="— — —";$("#queue-position").textContent="No active ticket · Choose a service to join";$("#progress-copy").textContent="Waiting for ticket";$("#progress-fill").style.width="0%";$("#ticket-wait").textContent="—";$("#countdown-copy").textContent="Join a service to receive a ticket.";$("#pass-status").innerHTML="<i></i> Ready";$("#ticket-barcode").innerHTML=barcode()+'<small>QueueLess · sample ticket</small>'}
 else{const ahead=Math.max(0,t.position-1),called=t.position===0,wait=ahead*t.waitEach;$("#ticket-service").textContent=service.name;$("#ticket-service-sub").textContent=service.desc;$("#ticket-number").textContent=t.number;$("#queue-position").textContent=called?"Your turn · Please proceed":ahead+" people ahead · ~"+wait+" mins";$("#progress-copy").textContent=called?"You're up next":Math.round((1-t.position/t.startPosition)*100)+"% of the queue cleared";$("#progress-fill").style.width=Math.max(0,Math.min(100,(1-t.position/t.startPosition)*100))+"%";$("#ticket-wait").textContent=called?"Now":wait+" min";$("#countdown-copy").textContent=called?"Please proceed to the counter":"Next queue movement in "+String(countdown).padStart(2,"0")+" sec";$("#pass-status").innerHTML=called?"<i></i> Your turn":"<i></i> In queue";$("#ticket-barcode").innerHTML=barcode()+"<small>"+t.number+" · QueueLess pass</small>";$("#next-call").disabled=called}
 renderServices();if(window.lucide)lucide.createIcons()}
function join(id){if(state.ticket&&state.ticket.service===id)return notify("This is already your selected service.");if(state.ticket)recordVisit("Left queue");const s=serviceFor(id);state.ticket={service:id,number:id+"-"+String(s.next+s.line).padStart(3,"0"),position:s.line,startPosition:s.line,waitEach:Math.max(1,Math.round(s.wait/s.line)),branch:state.branch};countdown=45;save();renderTicket();startClock();notify("Ticket "+state.ticket.number+" is ready. You're in line.")}
function recordVisit(status){if(!state.ticket)return;state.history=Array.isArray(state.history)?state.history:[];state.history.unshift({number:state.ticket.number,service:serviceFor(state.ticket.service)?.name||state.ticket.service,serviceId:state.ticket.service,branch:state.branch,date:new Date().toISOString(),status});state.history=state.history.slice(0,30)}
function advance(){if(!state.ticket||state.ticket.position<=0)return;state.ticket.position=Math.max(0,state.ticket.position-1);const s=serviceFor(state.ticket.service);s.line=Math.max(0,s.line-1);s.wait=Math.max(0,s.wait-state.ticket.waitEach);if(state.ticket.position===0){state.ticket.status="Completed";recordVisit("Completed")}countdown=45;save();renderTicket();notify(state.ticket.position===0?"Your turn. Please proceed to the counter.":"The queue moved forward one place.")}
function leave(){if(!state.ticket)return;recordVisit("Left queue");state.ticket=null;countdown=45;clearInterval(timer);timer=null;save();renderTicket();notify("You left the queue. Your ticket has been released.")}
function startClock(){clearInterval(timer);timer=setInterval(()=>{if(!state.ticket||state.ticket.position<=0){clearInterval(timer);timer=null;return}countdown--;if(countdown<=0){advance();return}const copy=$("#countdown-copy");if(copy)copy.textContent="Next queue movement in "+String(countdown).padStart(2,"0")+" sec"},1000)}
$("#next-call").addEventListener("click",advance);$("#leave-queue").addEventListener("click",leave);
$("#branch").addEventListener("change",event=>{state.branch=event.target.value;save();$("#branch-name").textContent=state.branch;$("#ticket-branch").textContent=state.branch;if(state.ticket){state.ticket.branch=state.branch;save()}notify("Branch changed to "+state.branch+".")});
$("#branch").value=state.branch;$("#branch-name").textContent=state.branch;$("#ticket-branch").textContent=state.branch;
renderTicket();if(state.ticket){countdown=45;startClock()}
