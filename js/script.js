const $=id=>document.getElementById(id);
let accounts=[
 {name:"Alex Smith",email:"alex@college.edu",role:"Student",active:true},
 {name:"Sam Lee",email:"tech@college.edu",role:"Technician",active:true},
 {name:"Sarah Brown",email:"lecturer@college.edu",role:"Lecturer",active:true},
 {name:"Priya Nair",email:"priya@college.edu",role:"Technician",active:true},
 {name:"Daniel Cho",email:"daniel@college.edu",role:"Technician",active:true},
 {name:"Jordan Taylor",email:"admin@college.edu",role:"Administrator",active:true}];
try{const x=JSON.parse(localStorage.getItem("td-users"));if(Array.isArray(x)&&x.length)accounts=x}catch(e){}
const acct=email=>accounts.find(a=>a.email==email);
const I=d=>`<svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const menu=[["Dashboard","M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"],
["My Tickets","M3 7h18v3a2 2 0 000 4v3H3v-3a2 2 0 000-4zM14 7v10"],
["Submit Ticket","M12 5v14M5 12h14"],
["My Profile","M12 11a4 4 0 100-8 4 4 0 000 8M4 21a8 8 0 0116 0"],
["Settings","M4 6h10M18 6h2M16 4v4M4 12h3M11 12h9M9 10v4M4 18h10M18 18h2M16 16v4"]];
let u=null;
const P="Pending",G="In Progress",R="Resolved";
const T=(n,title,cat,pri,date,st,tech,desc,note)=>({id:"TK-"+String(n).padStart(3,"0"),title,cat,pri,date,st,tech,desc,note});
const seed=[
T(1,"Wi-Fi Issue","Network","High","15 Dec 2026",P,"","Wi-Fi keeps disconnecting every few minutes in the Library.",""),
T(2,"Printer Error","Printer","Medium","14 Dec 2026",G,"Sam Lee","The Staff Room printer shows a paper jam error, but no paper is stuck.","Checking the feed sensor."),
T(3,"Computer Error","Hardware","High","12 Dec 2026",R,"Sam Lee","PC 14 in Computer Lab 1 shows a blue screen on startup.","Replaced a faulty RAM module and tested the PC."),
T(4,"Projector has no signal","Hardware","Urgent","10 Dec 2026",P,"","The projector in Lecture Hall A does not detect my laptop.",""),
T(5,"MATLAB licence expired","Software","Medium","9 Dec 2026",G,"Sam Lee","MATLAB says the licence has expired when I open it.","Renewal requested from the vendor."),
T(6,"Cannot access student portal","Software","High","7 Dec 2026",P,"","The student portal returns an error after I sign in.",""),
T(7,"Keyboard not working","Hardware","Low","4 Dec 2026",R,"Sam Lee","Several keys do not respond on PC 6, Computer Lab 2.","Replaced the keyboard."),
T(8,"Slow network in lab","Network","Medium","2 Dec 2026",R,"Daniel Cho","Downloads are very slow in Computer Lab 2.","Replaced a damaged cable at the switch."),
T(9,"Printer out of toner","Printer","Low","28 Nov 2026",R,"Priya Nair","The Library printer produces faded pages.","Installed a new toner cartridge."),
T(10,"Email not syncing","Software","Medium","24 Nov 2026",R,"Daniel Cho","College email has not synced to my phone for two days.","Re-added the account with the updated settings."),
T(11,"Speaker crackling","Hardware","Low","19 Nov 2026",R,"Sam Lee","Speakers in Lecture Hall A crackle during videos.","Replaced the audio cable."),
T(12,"Locker code reset","Other","Low","16 Nov 2026",R,"Priya Nair","The digital locker in the Library does not accept my code.","Reset the locker code.")];
let tickets=seed;
try{const x=JSON.parse(localStorage.getItem("td-tickets"));if(Array.isArray(x)&&x.length)tickets=x}catch(e){}
const esc=t=>String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const pill=st=>`<span class="pill ${{[P]:"p",[G]:"g",[R]:"r"}[st]}">${st}</span>`;
function card(t){
 const done=t.st==R?4:t.st==G?3:t.tech?2:1;
 const steps=["Submitted","Assigned","In Progress","Resolved"].map((x,i)=>`<li class="${i<done?(i==3?'ok res':'ok'):''}">${x}</li>`).join("");
 return `<article class="tk"><div>
  <div><span class="id">${esc(t.id)}</span><h3>${esc(t.title)}</h3></div>
  <div><span class="lb">Description</span><p class="d">${esc(t.desc)}</p></div>
  <div class="meta"><div><span class="lb">Category</span><b>${esc(t.cat)}</b></div><div><span class="lb">Priority</span><b>${esc(t.pri)}</b></div>${t.loc?`<div><span class="lb">Location</span><b>${esc(t.loc)}</b></div>`:""}<div><span class="lb">Submitted date</span><b>${esc(t.date)}</b></div></div>
 </div><div>
  <div class="head2"><div class="tech"><span class="lb">Assigned technician</span><b>${esc(t.tech||"Not assigned yet")}</b></div><div><span class="lb">Current status</span>${pill(t.st)}</div></div>
  <ol class="steps">${steps}</ol>
  <div><span class="lb">Resolution notes</span><p class="note">${esc(t.note||"No notes yet.")}</p></div>
 </div></article>`}
function renderList(){
 const q=$("q").value.trim().toLowerCase(),f=$("st").value;
 const rows=tickets.filter(t=>(!f||t.st==f)&&(!q||[t.id,t.title,t.desc,t.cat,t.tech].join(" ").toLowerCase().includes(q)));
 $("count").textContent=rows.length+(rows.length==1?" ticket":" tickets");
 $("list").innerHTML=rows.length?rows.map(card).join(""):'<p class="none">No tickets match. Try a different search or status.</p>';
}
function renderDash(){
 const n=x=>tickets.filter(t=>t.st==x).length;
 $("n-t").textContent=tickets.length;$("n-p").textContent=n(P);$("n-g").textContent=n(G);$("n-r").textContent=n(R);
 $("recent").innerHTML=tickets.slice(0,3).map(t=>`<tr><td>${esc(t.id)}</td><td>${esc(t.title)}</td><td>${pill(t.st)}</td></tr>`).join("");
}
let ME="Sam Lee";
const tmenu=[["Dashboard",menu[0][1]],["Assigned Tickets",menu[1][1]],
["Urgent Issues","M12 3l10 18H2zM12 10v5M12 18h.01"],
["Ticket History","M12 21a9 9 0 100-18 9 9 0 000 18M12 7v5l3 2"],["My Profile",menu[3][1]]];
const mine=()=>tickets.filter(t=>!t.tech||t.tech==ME);
const urgent=t=>t.st!=R&&(t.pri=="Urgent"||t.pri=="High");
let tn=0,tf="";
function ttable(title,rows,none){return `<section class="panel ttable"><h2>${title}</h2>${rows.length?`<div class="scroll"><table><thead><tr><th>Ticket ID</th><th>Issue</th><th>Category</th><th>Priority</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(t=>`<tr><td>${esc(t.id)}</td><td>${esc(t.title)}</td><td>${esc(t.cat)}</td><td class="${t.pri=='Urgent'?'urg':''}">${esc(t.pri)}</td><td>${pill(t.st)}</td><td><button class="btn" data-open="${esc(t.id)}">${t.st==R?'View':'Manage'}</button></td></tr>`).join("")}</tbody></table></div>`:`<p class="none">${none}</p>`}</section>`}
function techView(n,filter){
 tn=n;tf=filter||"";
 $("nav").innerHTML=tmenu.map((m,i)=>`<button data-go="${i}" class="${i==n?'on':''}">${I(m[1])}${m[0]}</button>`).join("");
 $("notes").hidden=true;
 ["dash","tickets","tf","empty"].forEach(i=>{$(i).hidden=true});$("dash").style.display="none";
 $("tech").hidden=false;
 const all=mine(),c=x=>all.filter(t=>t.st==x).length;
 const card=(k,num,label,col,bg,d)=>`<button class="stat" data-stat="${k}" style="--t:${bg};--c:${col}"><span class="ic">${I(d)}</span><span><b>${num}</b><span>${label}</span></span></button>`;
 let h="";
 if(n==0)h=`<section class="stats">${card("",all.length,"Assigned Tickets","#2563EB","#DBEAFE",tmenu[1][1])}${card(P,c(P),"Pending Tickets","#A16207","#FEF3C7",tmenu[3][1])}${card(G,c(G),"In Progress","#6D28D9","#EDE9FE","M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5")}${card(R,c(R),"Resolved Tickets","#16A34A","#DCFCE7","M5 12l5 5 9-10")}</section>`+ttable("Urgent issues",all.filter(urgent),"No urgent issues right now.")+ttable("Open tickets",all.filter(t=>t.st!=R),"You're all caught up.");
 if(n==1)h=ttable(tf?"Assigned Tickets: "+tf:"Assigned Tickets",all.filter(t=>!tf||t.st==tf),"No tickets with this status.");
 if(n==2)h=ttable("Urgent Issues",all.filter(urgent),"No urgent issues right now.");
 if(n==3)h=ttable("Ticket History",all.filter(t=>t.st==R),"Resolved tickets will appear here.");
 if(n==4)h=`<section class="panel"><h2>My Profile</h2><div class="meta"><div><span class="lb">Name</span><b>${ME}</b></div><div><span class="lb">Role</span><b>Technician</b></div><div><span class="lb">Email</span><b>${esc(u.email)}</b></div></div></section>`;
 $("tech").innerHTML=h;
}
function manage(id,saved){
 const t=tickets.find(x=>x.id==id),by=t.by||{name:"Alex Smith",role:"Student",email:"alex@college.edu"};
 const f=(l,v)=>`<div><span class="lb">${l}</span><b>${esc(v)}</b></div>`;
 $("tech").innerHTML=`<button class="btn ghost back" data-go="${tn}">← Back to ${tmenu[tn][0]}</button>
 <div class="mg"><div>
  <div class="blk"><h3>Ticket information</h3><div><span class="id lb">${esc(t.id)}</span><b>${esc(t.title)}</b></div><div class="meta">${f("Submitted date",t.date)}${f("Location",t.loc||"See description")}<div><span class="lb">Current status</span>${pill(t.st)}</div></div></div>
  <div class="blk"><h3>User details</h3><div class="meta">${f("Name",by.name)}${f("Role",by.role)}${f("Email",by.email)}</div></div>
  <div class="blk"><h3>Problem description</h3><p style="white-space:pre-line">${esc(t.desc)}</p></div>
  <div class="blk"><h3>Category and priority</h3><div class="meta">${f("Category",t.cat)}${f("Priority",t.pri)}</div></div>
 </div>
 <form id="mf" novalidate>
  <h3>Update ticket</h3>
  <div>${f("Assigned technician",t.tech||"Unassigned (assigned to you when you update)")}</div>
  <label class="field" for="m-st">Status<select id="m-st">${[P,G,R].map(x=>`<option${x==t.st?' selected':''}>${x}</option>`).join("")}</select></label>
  <label class="field" for="m-note">Resolution notes<textarea id="m-note" placeholder="Add troubleshooting steps or how the issue was fixed.">${esc(t.note)}</textarea></label>
  <p class="msg" id="m-msg" role="status" hidden></p>
  <div><button class="btn">Update Ticket</button></div>
 </form></div>`;
 const m=$("m-msg"),say=(x,ok)=>{m.textContent=x;m.className="msg"+(ok?" ok":"");m.hidden=false};
 if(saved)say("Changes saved. "+t.id+" is now "+t.st+".",1);
 $("mf").onsubmit=e=>{e.preventDefault();
  const st=$("m-st").value,note=$("m-note").value.trim();
  if(st==R&&!note){say("Add resolution notes explaining the fix before marking this ticket as Resolved.");$("m-note").focus();return}
  t.st=st;t.note=note;t.tech=ME;
  try{localStorage.setItem("td-tickets",JSON.stringify(tickets))}catch(e){}
  manage(id,true);
 };
 scrollTo(0,0);
}
const amenu=[["Dashboard",menu[0][1]],["All Tickets",menu[1][1]],
["User Management",menu[3][1]],
["Technician Management","M14.5 5.5a5 5 0 00-6.3 6.3L3 17l4 4 5.2-5.2a5 5 0 006.3-6.3l-3 3-3.5-.5-.5-3.500z"],
["Reports & Analytics","M4 20V10M10 20V4M16 20v-7M22 20H2"]];
let an=0;
const save=()=>{try{localStorage.setItem("td-tickets",JSON.stringify(tickets));localStorage.setItem("td-users",JSON.stringify(accounts))}catch(e){}};
const techs=()=>accounts.filter(a=>a.role=="Technician");
const CATS=[["Hardware","#257de0"],["Software","#f47230"],["Network","#00b894"],["Printer","#f2a600"],["Other","#ee7fac"]];
const STS=[[P,"#D97706"],[G,"#7C3AED"],[R,"#16A34A"]];
function charts(){
 const cc=CATS.map(([k,c])=>[k,c,tickets.filter(t=>t.cat==k).length]),mx=Math.max(1,...cc.map(x=>x[2]));
 let off=0;const N=tickets.length||1,C=2*Math.PI*60;
 const arcs=STS.map(([k,c])=>{const n=tickets.filter(t=>t.st==k).length,l=n/N*C,h=n?`<circle cx="80" cy="80" r="60" fill="none" stroke="${c}" stroke-width="22" stroke-dasharray="${Math.max(0,l-(n==N?0:2))} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 80 80)"><title>${k}: ${n} (${Math.round(n/N*100)}%)</title></circle>`:"";off+=l;return h}).join("");
 const months=["Jul","Aug","Sep","Oct","Nov","Dec"],sample=[6,4,10,9];
 const mv=months.map((m,i)=>i<4?sample[i]:tickets.filter(t=>t.date.includes(" "+m)&&t.date.endsWith("2026")).length),mm=Math.max(1,...mv);
 return `<div class="cols">
 <section class="panel"><h2>Tickets by Category</h2>${cc.map(([k,c,n])=>`<div class="hb" title="${k}: ${n}"><span>${k}</span><span><i style="width:${n/mx*100}%;background:${c}"></i></span><b>${n}</b></div>`).join("")}</section>
 <section class="panel"><h2>Tickets by Status</h2><div class="donut"><svg viewBox="0 0 160 160" role="img" aria-label="Tickets by status">${arcs}<text x="80" y="84" text-anchor="middle" font-size="34" font-weight="600" fill="#0F172A">${tickets.length}</text><text x="80" y="104" text-anchor="middle" font-size="12" fill="#5B6B83">tickets</text></svg>
  <div class="lg">${STS.map(([k,c])=>`<i style="background:${c}"></i><span>${k}</span><b>${tickets.filter(t=>t.st==k).length}</b>`).join("")}</div></div></section>
 <section class="panel wide"><h2>Monthly Ticket Overview</h2><div class="mo">${mv.map((v,i)=>`<div title="${months[i]} 2026: ${v} tickets"><span>${v}</span><i style="height:${v/mm*145}px"></i></div>`).join("")}</div><div class="mox">${months.map(m=>`<span>${m}</span>`).join("")}</div><p class="cap">July to October are sample figures. November and December are counted from the tickets in this prototype.</p></section>
 </div>`}
function atable(title,rows,assign,head){return `<section class="panel atable">${head||`<h2>${title}</h2>`}${rows.length?`<div class="scroll"><table><thead><tr><th>Ticket ID</th><th>Issue</th><th>Priority</th><th>Status</th><th>Technician</th></tr></thead><tbody>${rows.map(t=>`<tr><td>${esc(t.id)}</td><td>${esc(t.title)}<span class="sm">${esc(t.cat)} · ${esc(t.date)}</span></td><td class="${t.pri=='Urgent'?'urg':''}">${esc(t.pri)}</td><td>${pill(t.st)}</td><td>${assign&&t.st!=R?`<select data-assign="${esc(t.id)}" aria-label="Assign ${esc(t.id)}"><option value="">Unassigned</option>${techs().filter(a=>a.active).map(a=>`<option${a.name==t.tech?' selected':''}>${esc(a.name)}</option>`).join("")}</select>`:esc(t.tech||"Unassigned")}</td></tr>`).join("")}</tbody></table></div>`:'<p class="none">No tickets to show.</p>'}</section>`}
function workload(){return `<section class="panel atable"><h2>${an==3?"Technician Management":"Technician Workload"}</h2><div class="scroll"><table><thead><tr><th>Technician</th><th>Account</th><th>Pending</th><th>In Progress</th><th>Resolved</th></tr></thead><tbody>${techs().map(a=>{const c=x=>tickets.filter(t=>t.tech==a.name&&t.st==x).length;return `<tr><td>${esc(a.name)}<span class="sm">${esc(a.email)}</span></td><td>${upill(a)}</td><td>${c(P)}</td><td>${c(G)}</td><td>${c(R)}</td></tr>`}).join("")}</tbody></table></div>${an==3?'<p class="cap">Assign open tickets from All Tickets. Add or deactivate technicians from User Management.</p>':''}</section>`}
const upill=a=>`<span class="pill ${a.active?'on':'off'}">${a.active?'Active':'Inactive'}</span>`;
function stats(list){return `<section class="stats">${list.map(([v,l,c,b,d])=>`<div class="stat" style="--t:${b};--c:${c}"><span class="ic">${I(d)}</span><div><b>${v}</b><span>${l}</span></div></div>`).join("")}</section>`}
function userRows(){
 const q=$("uq").value.trim().toLowerCase(),rows=accounts.filter(a=>!q||[a.name,a.email,a.role,a.active?"active":""].join(" ").toLowerCase().includes(q));
 $("ub").innerHTML=rows.length?rows.map(a=>`<tr><td>${esc(a.name)}<span class="sm">${esc(a.email)}</span></td><td>${esc(a.role)}</td><td>${upill(a)}</td><td><div class="rowact"><button class="btn ghost" data-edit="${esc(a.email)}">Edit User</button>${a.email==u.email?'':`<button class="btn grey" data-toggle="${esc(a.email)}">${a.active?'Deactivate Account':'Reactivate Account'}</button>`}</div></td></tr>`).join(""):'<tr><td colspan="4" class="none">No users match your search.</td></tr>';
}
function adminView(n){
 an=n;
 $("nav").innerHTML=amenu.map((m,i)=>`<button data-go="${i}" class="${i==n?'on':''}">${I(m[1])}${m[0]}</button>`).join("");
 $("notes").hidden=true;
 ["dash","tickets","tf","empty","tech"].forEach(i=>{$(i).hidden=true});$("dash").style.display="none";
 const open=tickets.filter(t=>t.st!=R);
 let h="";
 if(n==0)h=stats([[tickets.length,"Total Tickets","#172B4D","#E8EDF6",menu[1][1]],[open.length,"Open Tickets","#2563EB","#DBEAFE",tmenu[3][1]],[tickets.length-open.length,"Resolved Tickets","#16A34A","#DCFCE7","M5 12l5 5 9-10"],[techs().filter(a=>a.active).length,"Total Technicians","#6D28D9","#EDE9FE",amenu[3][1]]])+charts()+atable("Recent Support Requests",tickets.slice(0,5))+workload()+atable("Urgent Tickets",tickets.filter(urgent),true);
 if(n==1)h=atable("All Tickets",tickets,true);
 if(n==2)h=`<section class="panel atable"><div class="ph"><h2>User Management</h2><input id="uq" type="search" placeholder="Search users" aria-label="Search users"><button class="btn" data-edit="">+ Add New User</button></div><div class="scroll"><table><thead><tr><th>Name</th><th>Role</th><th>Status</th><th></th></tr></thead><tbody id="ub"></tbody></table></div></section>`;
 if(n==3)h=workload();
 if(n==4)h=charts()+workload();
 $("admin").innerHTML=h;
 if(n==2){$("uq").oninput=userRows;userRows()}
}
function editUser(email){
 const a=email?acct(email):null,self=a&&a.email==u.email,d=$("dlg");
 d.innerHTML=`<form id="uf" novalidate><h3>${a?"Edit User":"Add New User"}</h3>
 <label class="field" for="u-name">Full name<input id="u-name" value="${a?esc(a.name):""}"></label>
 <label class="field" for="u-email">Email address<input id="u-email" type="email" value="${a?esc(a.email):""}" ${self?"disabled":""}></label>
 <label class="field" for="u-role">Role<select id="u-role" ${self?"disabled":""}>${["Student","Lecturer","Technician","Administrator"].map(r=>`<option${a&&a.role==r?' selected':''}>${r}</option>`).join("")}</select></label>
 ${a?"":'<p class="msg info">In this prototype, new users sign in with the password demo123.</p>'}
 <p class="msg" id="u-msg" role="alert" hidden></p>
 <div class="foot"><button type="button" class="btn grey" id="u-x">Cancel</button><button class="btn">${a?"Save Changes":"Add User"}</button></div></form>`;
 $("u-x").onclick=()=>d.close();
 $("uf").onsubmit=e=>{e.preventDefault();
  const name=$("u-name").value.trim(),em=$("u-email").value.trim().toLowerCase(),role=$("u-role").value;
  const bad=t=>{$("u-msg").textContent=t;$("u-msg").hidden=false};
  if(!name)return bad("Enter the user's full name.");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))return bad("Enter a valid email address, like name@college.edu.");
  if(accounts.some(x=>x!==a&&x.email==em))return bad("Another user already has that email address.");
  if(accounts.some(x=>x!==a&&x.name.toLowerCase()==name.toLowerCase()))return bad("Another user already has that name. Add a middle name or initial.");
  if(a){if(a.role=="Technician")tickets.forEach(t=>{if(t.tech==a.name){if(role=="Technician")t.tech=name;else if(t.st!=R)t.tech=""}});
   if(self){u.full=name;u.name=name.split(" ")[0];$("uname").textContent=u.name;$("av").textContent=u.name[0];$("hello").textContent="Good morning, "+u.name+"!"}
   Object.assign(a,{name,email:em,role})}
  else accounts.push({name,email:em,role,active:true});
  save();d.close();adminView(2)};
 d.showModal();
}
function toggleUser(email){
 const a=acct(email),d=$("dlg");
 if(!a.active){a.active=true;save();return adminView(2)}
 d.innerHTML=`<form id="uf"><h3>Deactivate ${esc(a.name)}?</h3><p>They won't be able to sign in until the account is reactivated.${a.role=="Technician"?" Their open tickets will become unassigned.":""}</p><div class="foot"><button type="button" class="btn grey" id="u-x">Cancel</button><button class="btn" style="background:#DC2626;border-color:#DC2626">Deactivate Account</button></div></form>`;
 $("u-x").onclick=()=>d.close();
 $("uf").onsubmit=e=>{e.preventDefault();a.active=false;
  if(a.role=="Technician")tickets.forEach(t=>{if(t.tech==a.name&&t.st!=R)t.tech=""});
  save();d.close();adminView(2)};
 d.showModal();
}
document.addEventListener("click",e=>{if(!u||u.kind!="admin")return;
 const x=e.target.closest("[data-edit]");if(x)return editUser(x.dataset.edit);
 const y=e.target.closest("[data-toggle]");if(y)toggleUser(y.dataset.toggle)});
document.addEventListener("change",e=>{const id=e.target.dataset&&e.target.dataset.assign;if(!id||!u||u.kind!="admin")return;
 tickets.find(t=>t.id==id).tech=e.target.value;save();adminView(an)});
function view(n){
 $("admin").hidden=u.kind!="admin";
 if(u.kind=="admin")return adminView(n);
 if(u.kind=="tech")return techView(n);
 $("tech").hidden=true;
 const user=u.kind=="user", items=user?menu:menu.slice(0,1);
 $("nav").innerHTML=items.map((m,i)=>`<button data-go="${i}" class="${i==n?'on':''}">${I(m[1])}${m[0]}</button>`).join("");
 $("notes").hidden=true;
 const show=user&&n==0;
 $("dash").hidden=!show;$("dash").style.display=show?"grid":"none";
 $("tickets").hidden=!(user&&n==1);$("tf").hidden=!(user&&n==2);
 $("empty").hidden=user&&n<3;
 $("done").hidden=true;
 if(user){renderDash();if(n==1){$("q").value="";$("st").value="";renderList()}}
 if(!user){$("et").textContent=u.role+" Dashboard";$("ep").textContent="You were redirected here because this account has the "+u.role+" role. This dashboard hasn't been designed yet.";$("eb").textContent="Back to login";$("eb").onclick=logout}
 else if(n){$("et").textContent=menu[n][0];$("ep").textContent="This page hasn't been built yet. It can be added in the next step.";$("eb").textContent="Back to Dashboard";$("eb").onclick=()=>view(0)}
}
function enter(email){
 const ac=acct(email);
 u={name:ac.name.split(" ")[0],full:ac.name,role:ac.role,email,kind:{Technician:"tech",Administrator:"admin"}[ac.role]||"user"};
 if(u.kind=="tech")ME=ac.name;
 $("app").classList.toggle("isadmin",u.kind=="admin");
 $("app").classList.toggle("istech",u.kind=="tech");
 $("hello").textContent="Good morning, "+u.name+"!";
 $("subline").textContent=u.kind=="user"?"Here's what's happening with your support requests.":u.kind=="tech"?"Here are the support requests that need your attention.":"Signed in as "+u.role+".";
 $("uname").textContent=u.name;$("urole").textContent=u.role;$("av").textContent=u.name[0];
 $("notes").innerHTML=u.kind=="user"?"<b>Notifications</b><span>TK-002 Printer Error is now In Progress.</span><span>TK-003 Computer Error was marked Resolved.</span>":"<b>Notifications</b><span>No new notifications.</span>";
 $("login").hidden=true;$("app").hidden=false;view(0);scrollTo(0,0);
}
function logout(){$("admin").hidden=true;$("tech").hidden=true;u=null;try{localStorage.removeItem("td")}catch(e){}$("pass").value="";$("msg").hidden=true;$("app").hidden=true;$("login").hidden=false}
function say(t,info){const m=$("msg");m.textContent=t;m.className="msg"+(info?" info":"");m.hidden=false}
$("f").addEventListener("submit",e=>{e.preventDefault();
 const em=$("email").value.trim().toLowerCase(),p=$("pass").value;
 if(!em||!p)return say("Enter your email address and password.");
 if(acct(em)&&p=="demo123"&&!acct(em).active)return say("This account has been deactivated. Contact an administrator.");
 if(!acct(em)||p!="demo123")return say("That email or password is incorrect. Try one of the demo accounts below.");
 try{$("rem").checked?localStorage.setItem("td",em):localStorage.removeItem("td")}catch(e){}
 enter(em);});
$("show").onclick=()=>{const p=$("pass"),h=p.type=="password";p.type=h?"text":"password";$("show").textContent=h?"Hide":"Show"};
$("forgot").onclick=()=>say("Password reset isn't connected yet. It will need the backend.",1);
document.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>{$("email").value=b.dataset.e;$("pass").value="demo123";$("msg").hidden=true});
document.addEventListener("click",e=>{
 const o=e.target.closest("[data-open]");if(o&&u)return manage(o.dataset.open);
 const c=e.target.closest("[data-stat]");if(c&&u)return techView(1,c.dataset.stat);const b=e.target.closest("[data-go]");if(b&&u)view(+b.dataset.go)});
$("bell").onclick=()=>{$("notes").hidden=!$("notes").hidden;$("bell").setAttribute("aria-expanded",!$("notes").hidden)};
$("out").onclick=logout;
$("q").oninput=renderList;$("st").onchange=renderList;
const F=["t-title","t-cat","t-pri","t-loc","t-desc"];
function clearForm(){$("tf").reset();$("t-msg").hidden=true;F.forEach(i=>$(i).removeAttribute("aria-invalid"))}
$("t-cancel").onclick=()=>{clearForm();view(0)};
$("tf").addEventListener("submit",e=>{e.preventDefault();
 let first=null;
 F.forEach(i=>{const bad=!$(i).value.trim();$(i).setAttribute("aria-invalid",bad);if(bad&&!first)first=$(i)});
 if(first){$("t-msg").textContent="Please fill in the fields outlined in red.";$("t-msg").hidden=false;first.focus();return}
 const v=i=>$(i).value.trim();
 const t=T(Math.max(...tickets.map(x=>+x.id.slice(3)))+1,v("t-title"),v("t-cat"),v("t-pri"),new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),P,"",v("t-desc"),"");
 t.loc=v("t-loc");t.by={name:u.full,role:u.role,email:u.email};
 tickets=[t,...tickets];
 try{localStorage.setItem("td-tickets",JSON.stringify(tickets))}catch(e){}
 clearForm();view(1);scrollTo(0,0);
 $("done").textContent=t.id+" was submitted. You can track its progress here.";$("done").hidden=false;
});
try{const s=localStorage.getItem("td");if(s&&acct(s)&&acct(s).active)enter(s)}catch(e){}
