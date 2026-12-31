const state = {
  page: location.hash.slice(1) || "home",
  role: localStorage.getItem("one-home-role") || "full",
  tab: "all"
};

const navItems = [
  { id:"home", label:"Home", icon:"⌂", full:true },
  { id:"projects", label:"Projects", icon:"▦", full:true },
  { id:"clients", label:"Clients", icon:"◎", full:true },
  { id:"finance", label:"Finance", icon:"$", full:true },
  { id:"hiring", label:"Hiring", icon:"♙", full:true },
  { id:"sales", label:"Sales", icon:"↗", full:true },
  { id:"call", label:"Client call", icon:"◷", full:true },
  { id:"system", label:"Design system", icon:"◇", full:true }
];

const data = {
  client: {
    name:"Northstar Coffee",
    initials:"NC",
    account:"Acme Group",
    owner:"Maya Chen",
    contact:"Rina Patel · Brand Director",
    lastSaid:"“The launch date is fixed. We can move the packaging review, but the campaign concept needs to be locked by Friday.”",
    lastMeta:"Rina Patel · 9:42 am today · Email",
    call:"10:00",
    callIn:"in 10 minutes"
  },
  attention:[
    {part:"Projects", count:3, title:"3 decisions waiting", detail:"Brand film rescope · Northstar packaging · Atlas launch", tone:"red", page:"projects"},
    {part:"Clients", count:5, title:"5 client replies needed", detail:"Northstar, Atlas, Cedar, Loom and Field", tone:"amber", page:"clients"},
    {part:"Finance", count:2, title:"2 invoices overdue", detail:"Cedar Studio · $8,400  |  Field & Co. · $3,200", tone:"blue", page:"finance"},
    {part:"Hiring", count:4, title:"4 interview actions", detail:"2 debriefs, 1 offer approval, 1 candidate reply", tone:"purple", page:"hiring"},
    {part:"Sales", count:2, title:"2 proposals due", detail:"Atlas renewal · Cedar campaign expansion", tone:"green", page:"sales"}
  ],
  waitingClient:[
    {source:"Projects", title:"Packaging review", text:"Northstar needs to approve the revised dieline before production can start."},
    {source:"Finance", title:"Purchase order", text:"A $12,000 PO is still required for the winter campaign."},
    {source:"Sales", title:"Scope confirmation", text:"Confirm whether the social cutdowns are included in the renewal."}
  ],
  waitingUs:[
    {source:"Projects", title:"Campaign concept", text:"Our creative team needs to send three routes before Friday."},
    {source:"Clients", title:"Meeting notes", text:"Send the action summary and owners from Tuesday's workshop."},
    {source:"Finance", title:"Invoice draft", text:"Draft the revised invoice after the scope change."},
    {source:"Sales", title:"Renewal proposal", text:"Add the approved media plan and send the updated proposal."}
  ],
  timeline:[
    {date:"Today · 9:42", title:"Rina replied by email", text:"Launch date is fixed; packaging review can move, but concept must lock Friday."},
    {date:"Today · 8:15", title:"Maya added a note", text:"Confirm the concept deadline in the call and protect the production handoff."},
    {date:"Yesterday · 16:20", title:"Invoice draft updated", text:"Scope change added to the Northstar winter campaign invoice."},
    {date:"Tuesday · 14:00", title:"Workshop completed", text:"Northstar aligned on campaign story, audience and launch channels."}
  ],
  projects:[
    ["Northstar winter campaign","In progress","75%","Creative + production","Due Fri"],
    ["Northstar packaging","Waiting on client","40%","Packaging","Review Thu"],
    ["Atlas brand refresh","In review","90%","Brand","Due Tue"],
    ["Cedar launch film","Blocked","55%","Production","Due 18 Dec"]
  ],
  clients:[
    ["Northstar Coffee","Rina Patel","Northstar winter campaign","Reply needed"],
    ["Atlas Labs","Sam Ortiz","Brand refresh","On track"],
    ["Cedar Studio","Ivy Brooks","Launch film","Blocked"],
    ["Loom House","Dev Shah","Spring catalog","Reply needed"]
  ],
  finance:[
    ["Northstar Coffee","Invoice #1048","$12,000","Draft","Due 14 Dec"],
    ["Cedar Studio","Invoice #1042","$8,400","Overdue","Due 02 Dec"],
    ["Field & Co.","Invoice #1039","$3,200","Overdue","Due 28 Nov"],
    ["Atlas Labs","Invoice #1051","$18,500","Sent","Due 20 Dec"]
  ],
  hiring:[
    ["Senior motion designer","Final interview","Alex + Maya","Today 14:00"],
    ["Producer","Debrief","Hiring team","Today 11:30"],
    ["Account director","Offer approval","Leadership","Due today"],
    ["Brand designer","Candidate reply","Maya","Reply expected"]
  ],
  sales:[
    ["Atlas Labs renewal","$48,000","Proposal","Due Fri"],
    ["Cedar expansion","$26,500","Discovery","Due Tue"],
    ["Field annual retainer","$72,000","Negotiation","In review"],
    ["Loom spring campaign","$34,000","Qualified","Next week"]
  ]
};

const $ = (s) => document.querySelector(s);
const main = $("#main");
const esc = (v) => String(v).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const tag = (text,tone="") => `<span class="tag ${tone}">${esc(text)}</span>`;
const btn = (text,kind="") => `<button class="btn ${kind}" type="button">${esc(text)}</button>`;
let toastTimer;
function toast(message){
  const el=$("#toast");
  el.textContent=message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove("show"),2800);
}
function openDialog(title){
  $("#dialog-title").textContent=title;
  $("#dialog-input").value="";
  $("#dialog-notes").value="";
  $("#quick-dialog").showModal();
  setTimeout(()=>$("#dialog-input").focus(),0);
}
async function copyText(text,message){
  try{
    await navigator.clipboard.writeText(text);
    toast(message);
  }catch{
    const area=document.createElement("textarea");
    area.value=text;
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    toast(message);
  }
}

function visibleNav() {
  return state.role === "editor"
    ? navItems.filter(x => ["home","projects","clients","call","system"].includes(x.id))
    : navItems;
}
function renderNav() {
  const items = visibleNav();
  const groups = state.role === "editor"
    ? [{label:"Workspace", ids:["home","projects","clients"]},{label:"Quick access",ids:["call","system"]}]
    : [{label:"Workspace",ids:["home","projects","clients","finance","hiring","sales"]},{label:"Quick access",ids:["call","system"]}];
  $("#main-nav").innerHTML = groups.map(g => `<p class="nav-label">${g.label}</p>` + items.filter(x => g.ids.includes(x.id)).map(x => `<a class="nav-link ${state.page===x.id?"active":""}" href="#${x.id}" ${state.page===x.id?'aria-current="page"':''}><span class="nav-icon">${x.icon}</span>${x.label}</a>`).join("")).join("");
  $("#mobile-nav").innerHTML = items.filter(x => ["home","projects","clients","call","system"].includes(x.id)).map(x => `<a class="${state.page===x.id?"active":""}" href="#${x.id}"><span>${x.icon}</span>${x.id==="system"?"System":x.label}</a>`).join("");
  $("#role").value = state.role;
  $("#role-note").textContent = state.role === "editor" ? "Editor view: only Projects, Clients and quick access appear." : "All five parts are available.";
}

function layout(content, title, subtitle, actions="") {
  return `<div class="page-shell"><div class="topline"><div><p class="eyebrow">${esc(title)}</p><h1>${esc(subtitle)}</h1></div><div class="header-actions">${actions}</div></div>${content}</div>`;
}
function home() {
  const cards = data.attention.map(a => `<article class="card attention-card clickable ${a.tone}" data-page="${a.page}"><span class="arrow">→</span><div class="card-title"><h3>${a.part}</h3></div><div class="metric">${a.count}</div><div class="detail"><strong>${a.title}</strong><br>${a.detail}</div></article>`).join("");
  return layout(`<section class="grid-4">${cards}</section>
    <section class="section"><div class="section-head"><div><h2>What needs your attention today</h2><p>Across Projects, Clients, Finance, Hiring and Sales.</p></div>${btn("Review all","ghost")}</div>
    <div class="grid-2">
      <div class="card"><div class="card-title"><h3>Waiting on clients</h3>${tag("5 replies","amber")}</div><div class="waiting-item"><span class="source">Projects</span><strong>Northstar packaging review</strong><p>Rina needs to approve the revised dieline.</p></div><div class="waiting-item"><span class="source">Sales</span><strong>Scope confirmation</strong><p>Atlas needs to confirm social cutdowns are in the renewal.</p></div></div>
      <div class="card"><div class="card-title"><h3>Waiting on us</h3>${tag("7 actions","red")}</div><div class="waiting-item"><span class="source">Projects</span><strong>Northstar concept routes</strong><p>Three routes are due to Rina before Friday.</p></div><div class="waiting-item"><span class="source">Finance</span><strong>Northstar invoice draft</strong><p>Revised invoice after the scope change.</p></div></div>
    </div></section>
    <section class="section"><div class="section-head"><div><h2>Today</h2><p>Important moments and decisions.</p></div></div><div class="grid-3">
      <div class="card"><div class="card-title"><h3>10:00</h3>${tag("In 10 min","red")}</div><strong>Northstar Coffee call</strong><p class="muted">Before the client call · Pulls every part into one page.</p>${btn("Open prep","primary small")}</div>
      <div class="card"><div class="card-title"><h3>11:30</h3>${tag("Hiring","purple")}</div><strong>Producer debrief</strong><p class="muted">Review candidate feedback and decide next step.</p></div>
      <div class="card"><div class="card-title"><h3>14:00</h3>${tag("Hiring","purple")}</div><strong>Senior motion designer</strong><p class="muted">Final interview · Alex and Maya.</p></div>
    </div></section>`,
    "Home","What needs my attention today?",`${btn("Open client call","primary")} ${btn("Add task","ghost")}`);
}
function callPage() {
  const c=data.client;
  return layout(`<div class="call-banner"><div><p class="eyebrow">Before the client call</p><h2>${c.name} · ${c.contact}</h2></div><div class="call-time"><strong>${c.call}</strong><span>${c.callIn}<br>Join call</span></div></div>
    <div class="client-hero"><div><div class="client-name"><span class="client-logo">${c.initials}</span><div><h1>${c.name}</h1><div class="client-meta"><span>${c.account}</span><span>·</span><span>Owner: ${c.owner}</span><span>·</span><span>Active client</span></div></div></div></div><div>${btn("Open full client","ghost")}</div></div>
    <div class="last-said"><p class="eyebrow">Last thing the client said</p><div class="quote">${c.lastSaid}</div><div class="quote-meta">${c.lastMeta}</div></div>
    <section class="section"><div class="section-head"><div><h2>What is waiting?</h2><p>Clear ownership before the call starts.</p></div></div><div class="waiting-grid">
      <div class="waiting-col client"><h2>Waiting on the client</h2>${data.waitingClient.map(x=>`<div class="waiting-item"><span class="source">${x.source}</span><strong>${x.title}</strong><p>${x.text}</p></div>`).join("")}</div>
      <div class="waiting-col us"><h2>Waiting on us</h2>${data.waitingUs.map(x=>`<div class="waiting-item"><span class="source">${x.source}</span><strong>${x.title}</strong><p>${x.text}</p></div>`).join("")}</div>
    </div></section>
    <section class="section grid-2"><div class="card"><div class="card-title"><h3>From every part</h3>${tag("One client","blue")}</div><div class="grid-2">
      <div><span class="source">Projects</span><strong>Winter campaign</strong><p class="muted">75% · 3 open decisions</p></div><div><span class="source">Finance</span><strong>$12,000 invoice</strong><p class="muted">Draft · PO needed</p></div><div><span class="source">Hiring</span><strong>No open roles</strong><p class="muted">No hiring activity</p></div><div><span class="source">Sales</span><strong>Renewal</strong><p class="muted">Proposal · $48k</p></div>
    </div></div><div class="card"><div class="card-title"><h3>Recent activity</h3></div><div class="timeline">${data.timeline.map(x=>`<div class="timeline-item"><span class="timeline-dot"></span><div><strong>${x.title}</strong><time>${x.date}</time><p>${x.text}</p></div></div>`).join("")}</div></div></section>`,
    "Before the client call","Northstar Coffee prep",`${btn("Copy call notes","ghost")} ${btn("Open call","primary")}`);
}
function modulePage(id) {
  const map={
    projects:{title:"Projects",sub:"Work in motion across the studio.",rows:data.projects,head:["Project","Status","Progress","Team","Due"],side:"Active projects"},
    clients:{title:"Clients",sub:"Relationships, requests and account context.",rows:data.clients,head:["Client","Contact","Active work","Status"],side:"Client health"},
    finance:{title:"Finance",sub:"Invoices, payments and client commitments.",rows:data.finance,head:["Client","Invoice","Amount","Status","Due"],side:"Cash view"},
    hiring:{title:"Hiring",sub:"Candidates, interviews and approval actions.",rows:data.hiring,head:["Role","Stage","Owner","Timing"],side:"This week"},
    sales:{title:"Sales",sub:"Pipeline, proposals and renewal opportunities.",rows:data.sales,head:["Opportunity","Value","Stage","Timing"],side:"Pipeline"}
  };
  const m=map[id];
  const rows=m.rows.map((r,i)=>`<div class="module-row" data-row="${i}" data-text="${esc(r.join(" ").toLowerCase())}"><div><strong>${r[0]}</strong><p>${r.slice(1).join(" · ")}</p></div>${r[1]?.includes("%")?`<div style="width:90px"><div class="progress"><span style="width:${r[1]}"></span></div></div>`:tag(r[r.length-1],r[r.length-1]?.includes("Blocked")?"red":"")}</div>`).join("");
  return layout(`<div class="module-page"><div><div class="tabs"><button class="tab active">All</button><button class="tab">Needs action</button><button class="tab">Recently updated</button></div><div class="module-list">${rows}</div></div><aside><div class="card"><div class="card-title"><h3>${m.side}</h3></div><div class="metric">${id==="finance"?"$31k":id==="sales"?"$180k":m.rows.length}</div><p class="metric-copy">${id==="finance"?"overdue":id==="sales"?"open pipeline":"active records"}</p><div class="alert warning" style="margin-top:16px"><strong>Needs attention</strong>${id==="finance"?"Two overdue invoices need follow-up.":id==="sales"?"Two proposals are due this week.":"Three items need a decision."}</div></div></aside></div>`,
    m.title,m.sub,`${btn("Filter","ghost")} ${btn("Create new","primary")}`);
}
function systemPage() {
  const colors=[["Ink","#20221f"],["Accent","#2f5d50"],["Blue","#356a88"],["Amber","#9a6115"],["Red","#b43b31"],["Purple","#675080"]];
  return layout(`<section><div class="section-head"><div><h2>Colours</h2><p>Shared semantic palette for every part.</p></div></div><div class="grid-4">${colors.map(c=>`<div><div class="design-swatch" style="background:${c[1]};color:${["#20221f","#2f5d50","#356a88","#9a6115","#b43b31","#675080"].includes(c[1])?"white":"#20221f"}"><span>${c[0]}</span></div><p class="type-small">${c[1]}</p></div>`).join("")}</div></section>
    <section class="section"><div class="section-head"><div><h2>Type scale</h2><p>One hierarchy, from page title to supporting text.</p></div></div><div class="card grid-2"><div><div class="type-display">Display 42</div><p class="type-small">Page title · 42/1.0 · 760</p></div><div><div class="type-h2">Heading 22</div><p class="type-small">Section heading · 22/1.2 · 730</p></div><div><div class="type-body">Body 14. Clear, calm interface copy for dense work.</div><p class="type-small">Body · 14/1.55 · 400</p></div><div><div class="type-small">Small 11. Metadata and labels.</div><p class="type-small">Small · 11/1.4 · 700</p></div></div></section>
    <section class="section"><div class="section-head"><div><h2>Spacing</h2><p>Eight-point spacing scale.</p></div></div><div class="card spacing-row">${[4,8,12,16,24,32,48,64].map(n=>`<div><div class="space-block" style="width:${n}px;height:${n}px"></div><p class="type-small">${n}px</p></div>`).join("")}</div></section>
    <section class="section"><div class="section-head"><div><h2>Core components</h2><p>Eight reusable components used across all five parts.</p></div></div><div class="grid-2">
      <div class="card component-demo"><h3>Button + input</h3>${btn("Primary","primary")} ${btn("Secondary","ghost")}<div class="field"><label>Client name</label><input class="input" placeholder="Type a client name"></div></div>
      <div class="card component-demo"><h3>Table row</h3><table class="table"><tbody><tr><td><span class="table-row-main">Northstar winter campaign</span><span class="table-row-sub">Projects · In progress</span></td><td>${tag("In progress","green")}</td></tr></tbody></table></div>
      <div class="card component-demo"><h3>Status tag</h3>${tag("Waiting","amber")} ${tag("Approved","green")} ${tag("Blocked","red")} ${tag("In review","blue")}</div>
      <div class="card component-demo"><h3>Card</h3><div class="card soft"><strong>Northstar Coffee</strong><p class="muted">Active client · Owner Maya Chen</p></div></div>
      <div class="card component-demo"><h3>Tabs</h3><div class="tabs"><button class="tab active">All</button><button class="tab">Needs action</button><button class="tab">Archived</button></div></div>
      <div class="card component-demo"><h3>Empty state</h3><div class="empty"><div class="empty-icon">○</div><h3>No tasks here</h3><p>When a task appears, it will show up in this list.</p>${btn("Create task","primary small")}</div></div>
      <div class="card component-demo"><h3>Alert</h3><div class="alert warning"><strong>Needs attention</strong>Rina has not approved the dieline.</div><div class="alert danger"><strong>Blocked</strong>Production cannot start until approval arrives.</div></div>
      <div class="card component-demo"><h3>More components</h3><p class="muted">The system also uses semantic status dots, avatars, progress bars and call banners. These are composed from the same colour, spacing and type tokens.</p></div>
    </div></section>`,
    "Design system","One simple system for five parts",`${btn("Copy tokens","ghost")}`);
}
function render() {
  renderNav();
  const page = state.page;
  if(page==="home") main.innerHTML=home();
  else if(page==="call") main.innerHTML=callPage();
  else if(page==="system") main.innerHTML=systemPage();
  else if(["projects","clients","finance","hiring","sales"].includes(page)) main.innerHTML=modulePage(page);
  else { state.page="home"; location.hash="home"; render(); return; }
  main.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:"instant"});
}

window.addEventListener("hashchange",()=>{ state.page=location.hash.slice(1)||"home"; render(); });
$("#role").addEventListener("change",e=>{
  state.role=e.target.value;
  localStorage.setItem("one-home-role",state.role);
  if(state.role==="editor" && ["finance","hiring","sales"].includes(state.page)){ state.page="home"; location.hash="home"; }
  render();
});
document.addEventListener("click",e=>{
  if(e.target.closest(".dialog-close") || e.target.closest(".dialog-actions .btn.ghost")){
    e.preventDefault();
    $("#quick-dialog").close();
    return;
  }
  const button=e.target.closest(".btn");
  const text=button?.textContent.trim();
  if(text==="Add task" || text==="Create new" || text==="Create task") openDialog(text==="Add task"?"Add task":"Create new");
  if(text==="Review all"){
    const target=document.querySelector(".section");
    target?.scrollIntoView({behavior:"smooth",block:"start"});
  }
  if(text==="Open full client") location.hash="clients";
  if(text==="Open call") toast("Call workspace ready. Join link would connect here.");
  if(text==="Copy call notes") copyText("Northstar Coffee call notes\n\nClient: Rina Patel\nLaunch date fixed.\nPackaging review can move.\nConcept must lock Friday.\nConfirm concept deadline and protect production handoff.","Call notes copied.");
  if(text==="Copy tokens") copyText(":root { --ink:#20221f; --accent:#2f5d50; --blue:#356a88; --amber:#9a6115; --red:#b43b31; --purple:#675080; }","Design tokens copied.");
  if(text==="Primary" || text==="Secondary") toast(`${text} button is working.`);
  if(text==="Filter"){
    const list=document.querySelector(".module-list");
    if(list){
      const existing=document.querySelector(".module-filter");
      if(existing){ existing.remove(); return; }
      const wrap=document.createElement("div");
      wrap.className="module-filter";
      wrap.innerHTML='<input class="input" type="search" placeholder="Filter this module" aria-label="Filter this module"><button class="btn ghost" type="button">Clear</button>';
      list.before(wrap);
      const input=wrap.querySelector("input");
      input.addEventListener("input",()=>{
        document.querySelectorAll(".module-row").forEach(row=>row.hidden=!row.dataset.text.includes(input.value.toLowerCase()));
      });
      wrap.querySelector("button").addEventListener("click",()=>{
        input.value="";
        document.querySelectorAll(".module-row").forEach(row=>row.hidden=false);
      });
      input.focus();
    }
  }
  const tab=e.target.closest(".tab");
  if(tab){
    document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===tab));
    const rows=[...document.querySelectorAll(".module-row")];
    const actionTerms=["waiting","blocked","reply","overdue","approval","proposal","debrief","final","offer","draft"];
    rows.forEach((row,i)=>{
      const text=row.dataset.text;
      if(tab.textContent.trim()==="All") row.hidden=false;
      else if(tab.textContent.trim()==="Needs action") row.hidden=!actionTerms.some(term=>text.includes(term));
      else row.hidden=i>1;
    });
  }
  const card=e.target.closest("[data-page]");
  if(card){ location.hash=card.dataset.page; }
  const prep=e.target.closest(".card");
  if(prep && prep.querySelector(".call-time")) location.hash="call";
  if(e.target.closest(".btn") && e.target.closest(".btn").textContent.includes("Open client call")) location.hash="call";
  if(e.target.closest(".btn") && e.target.closest(".btn").textContent.includes("Open prep")) location.hash="call";
});
$("#quick-form").addEventListener("submit",e=>{
  if(e.submitter?.value==="create"){
    e.preventDefault();
    const title=$("#dialog-input").value.trim();
    if(!title) return;
    $("#quick-dialog").close();
    toast(`Created: ${title}`);
  }
});
document.addEventListener("pointermove",e=>{
  document.documentElement.style.setProperty("--spot-x", `${e.clientX}px`);
  document.documentElement.style.setProperty("--spot-y", `${e.clientY}px`);
  const card=e.target.closest(".card");
  if(card){
    const rect=card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX-rect.left}px`);
    card.style.setProperty("--my", `${e.clientY-rect.top}px`);
  }
}, {passive:true});
render();
