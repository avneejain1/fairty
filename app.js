/* Fairty — everyone brings one thing, everyone pays the same.
   Single-page mobile web app. All data is stored in this browser (localStorage). */

const KEY = 'fairty_v1';
const ME = 'me';
const DAY = 864e5;

/* ---------- templates (5 pre-loaded party types) ---------- */
const TEMPLATES = {
  tailgate:   { label:'Tailgate', emoji:'🏈', color:'#E8F0FF', target:15, items:[
    ['Burgers & buns','🍔',28,'Meijer'],['Hot dogs','🌭',14,'Meijer'],['Chips & dip','🥨',12,'Kroger'],
    ['Drinks & mixers','🥤',24,'Kroger'],['Ice + cooler','🧊',8,'7-Eleven'],['Paper plates & cups','🍽️',9,'Target'],
    ['Charcoal & lighter','🔥',15,'Home Depot'],['Speaker','🔊',0,'Bring your own']]},
  friendsgiving:{ label:'Friendsgiving', emoji:'🦃', color:'#FFF1E6', target:18, items:[
    ['Turkey','🦃',35,'Meijer'],['Mac & cheese','🧀',14,'Kroger'],['Mashed potatoes','🥔',10,'Kroger'],
    ['Stuffing','🍞',8,'Meijer'],['Pie','🥧',16,'Bakery'],['Rolls','🥐',6,'Kroger'],['Drinks','🍷',22,'Kroger']]},
  birthday:   { label:'Birthday', emoji:'🎂', color:'#FFE9F1', target:20, items:[
    ['Cake','🎂',32,'Bakery'],['Balloons & decor','🎈',18,'Party City'],['Pizza','🍕',40,'Domino\'s'],
    ['Drinks','🥤',20,'Kroger'],['Gift (group)','🎁',50,'Online'],['Candles & plates','🕯️',8,'Target']]},
  gamenight:  { label:'Game night', emoji:'🎲', color:'#E9FBF3', target:10, items:[
    ['Snacks','🍿',14,'Kroger'],['Pizza','🍕',30,'Domino\'s'],['Drinks','🥤',16,'Kroger'],
    ['Board games','🎲',0,'Bring your own'],['Candy','🍬',8,'CVS']]},
  potluck:    { label:'Potluck', emoji:'🥘', color:'#FEF6DD', target:12, items:[
    ['Main dish','🥘',22,'Meijer'],['Salad','🥗',10,'Kroger'],['Dessert','🍪',12,'Bakery'],
    ['Drinks','🥤',15,'Kroger'],['Bread','🥖',6,'Kroger'],['Plates & napkins','🍽️',8,'Target']]},
};
const FRIENDS = ['Kai','Maya','Alex','Riya','Sam','Jake','Lena','Priya','Noah','Cassidy'];
const AV_COLORS = ['#5B3FE0','#FF7A59','#14B886','#F5A524','#E0457B','#2F80ED','#8A5CF6','#0FA3B1','#D9512F','#6B7280'];

/* ---------- seed data: 6 pre-loaded parties ---------- */
function mkItems(tpl, overrides={}) {
  return TEMPLATES[tpl].items.map((it,i)=>({ id:tpl.slice(0,2)+i, name:it[0], emoji:it[1], est:it[2], store:it[3], ...(overrides[i]||{}) }));
}
function seed() {
  const now = Date.now();
  const d = n => new Date(now + n*DAY).toISOString().slice(0,10);
  const tg = mkItems('tailgate'), fg = mkItems('friendsgiving'), bd = mkItems('birthday'),
        gn = mkItems('gamenight'), pl = mkItems('potluck'), hp = mkItems('tailgate');
  return {
    v:1, onboarded:false, me:'', venmo:'', reminders:true,
    parties:[
      { id:'p1', code:'TAIL26', name:'MSU Tailgate vs. Michigan', type:'tailgate', date:d(6), time:'11:00 AM', place:'Lot 63, Spartan Stadium',
        host:ME, guests:[ME,'Kai','Maya','Alex','Riya','Sam','Jake','Lena'], target:15, items:tg, stage:'picking',
        picks:{ Kai:['ta4','ta1','ta2'], Maya:['ta0','ta3','ta5'], Alex:'easy', Riya:['ta2','ta5','ta1'], Sam:['ta6','ta0','ta4'] },
        nudged:{}, assign:{}, accepted:{}, bought:{}, paid:{}, swaps:[] },
      { id:'p2', code:'TURKEY', name:'Friendsgiving at the House', type:'friendsgiving', date:d(3), time:'6:00 PM', place:'Maya\'s house',
        host:'Maya', guests:['Maya',ME,'Kai','Riya','Priya','Noah','Sam'], target:18, items:fg, stage:'assigned',
        picks:{}, assign:{ fr0:'Maya', fr1:ME, fr2:'Kai', fr3:'Riya', fr4:'Priya', fr5:'Noah', fr6:'Sam' },
        accepted:{ Maya:1, Kai:1, Riya:1, Priya:1, Sam:1 }, bought:{ fr0:38.5 }, paid:{}, swaps:[] },
      { id:'p3', code:'RIYA23', name:'Riya\'s Birthday Dinner', type:'birthday', date:d(12), time:'7:30 PM', place:'Riya\'s apartment',
        host:'Riya', guests:['Riya',ME,'Maya','Lena','Cassidy','Kai'], target:20, items:bd, stage:'picking',
        picks:{ Maya:['bi0','bi1','bi3'], Lena:['bi1','bi5','bi3'], Cassidy:['bi2','bi3','bi0'] }, nudged:{}, assign:{}, accepted:{}, bought:{}, paid:{}, swaps:[] },
      { id:'p4', code:'GAMES1', name:'Game Night', type:'gamenight', date:d(1), time:'8:00 PM', place:'My place',
        host:ME, guests:[ME,'Alex','Jake','Noah','Cassidy'], target:10, items:gn, stage:'assigned',
        picks:{}, assign:{ ga0:'Alex', ga1:ME, ga2:'Jake', ga3:'Noah', ga4:'Cassidy' },
        accepted:{ Alex:1, [ME]:1, Jake:1, Noah:1, Cassidy:1 }, bought:{ ga0:13.4, ga2:17.25 }, paid:{}, swaps:[] },
      { id:'p5', code:'HOUSE9', name:'End of Semester House Party', type:'potluck', date:d(-2), time:'9:00 PM', place:'The Grove house',
        host:ME, guests:[ME,'Kai','Maya','Sam','Lena','Priya'], target:12, items:pl, stage:'settle',
        picks:{}, assign:{ po0:ME, po1:'Kai', po2:'Maya', po3:'Sam', po4:'Lena', po5:'Priya' },
        accepted:{ [ME]:1, Kai:1, Maya:1, Sam:1, Lena:1, Priya:1 }, bought:{ po0:31, po1:9.5, po2:14, po3:19.75, po4:5.25, po5:7.5 },
        paid:{ 'Priya>me':1 }, swaps:[] },
      { id:'p6', code:'BOO31', name:'Halloween Party', type:'tailgate', emoji:'🎃', date:d(-29), time:'10:00 PM', place:'Sam\'s basement',
        host:'Sam', guests:['Sam',ME,'Kai','Alex','Jake','Riya'], target:15, items:hp.slice(0,6), stage:'done',
        picks:{}, assign:{ ta0:'Sam', ta1:ME, ta2:'Kai', ta3:'Alex', ta4:'Jake', ta5:'Riya' },
        accepted:{ Sam:1,[ME]:1,Kai:1,Alex:1,Jake:1,Riya:1 }, bought:{ ta0:30, ta1:13, ta2:11, ta3:26, ta4:7, ta5:9 },
        paid:{ 'me>Sam':1,'Kai>Sam':1,'Jake>Alex':1,'Riya>Sam':1,'Jake>Sam':1 }, swaps:[] },
    ],
    /* a party you haven't joined yet — open it from the Join tab with code SWEATER */
    invites:{ SWEATER:{ id:'p7', code:'SWEATER', name:'Ugly Sweater Party', type:'potluck', emoji:'🎄', date:d(18), time:'8:00 PM', place:'Lena\'s apartment',
      host:'Lena', guests:['Lena','Priya','Noah','Alex'], target:12, items:mkItems('potluck'), stage:'picking',
      picks:{ Priya:['po2','po0','po1'], Noah:'easy' }, nudged:{}, assign:{}, accepted:{}, bought:{}, paid:{}, swaps:[] } }
  };
}

/* ---------- state ---------- */
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) } catch(e) {}
if (!S || S.v !== 1) S = seed();
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)) } catch(e) {} }

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nm = x => x === ME ? 'You' : x;
const meName = () => S.me || 'You';
const money = n => { n = Math.round(n*100)/100; return '$' + (Number.isInteger(n) ? n : n.toFixed(2)); };
const P = id => S.parties.find(p => p.id === id);
const isHost = p => p.host === ME;
const emojiOf = p => p.emoji || TEMPLATES[p.type].emoji;
const colorOf = p => TEMPLATES[p.type].color;
const today0 = () => { const t = new Date(); t.setHours(0,0,0,0); return t.getTime(); };
const dateOf = p => new Date(p.date + 'T12:00:00');
const isPast = p => p.stage === 'done' || dateOf(p).getTime() < today0();
const fmtDate = p => dateOf(p).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
function daysAway(p){ const n = Math.round((dateOf(p).getTime() - today0() - 12*36e5)/DAY);
  return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n > 1 ? `In ${n} days` : n === -1 ? 'Yesterday' : `${-n} days ago`; }
function avatar(name, cls=''){
  const label = name === ME ? (S.me||'Y')[0] : name[0];
  let h = 0; for (const c of name) h = (h*31 + c.charCodeAt(0)) >>> 0;
  const col = name === ME ? '#17142B' : AV_COLORS[h % AV_COLORS.length];
  return `<div class="av ${cls}" style="background:${col}" title="${esc(nm(name))}">${esc(label.toUpperCase())}</div>`;
}
const item = (p, id) => p.items.find(i => i.id === id);
const itemsOf = (p, who) => p.items.filter(i => p.assign[i.id] === who);
const cost = (p, i) => p.bought[i.id] != null ? p.bought[i.id] : i.est;
const total = p => p.items.reduce((s,i) => s + cost(p,i), 0);
const estTotal = p => p.items.reduce((s,i) => s + i.est, 0);
const responded = p => p.guests.filter(g => p.picks[g]);
const icon = {
  back:'<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
};

function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(()=>t.classList.remove('show'), 2200); }
function sheet(html){ $('#sheetBody').innerHTML = '<div class="grab"></div>' + html; $('#sheet').classList.add('show'); }
function closeSheet(){ $('#sheet').classList.remove('show'); }
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });

/* ---------- fairness engine ---------- */
/* Round-robin: every guest gets the same number of parts (±1). Each round, guests with
   ranked picks go first and get their highest-ranked open item; "I'm easy" guests and
   people who never answered fill whatever is least wanted. Order rotates each round. */
function assignFairly(p){
  const open = new Set(p.items.map(i => i.id));
  const demand = {}; p.items.forEach(i => demand[i.id] = 0);
  Object.values(p.picks).forEach(pk => Array.isArray(pk) && pk.forEach((id,r) => { if (demand[id] != null) demand[id] += 3 - r; }));
  const pickers = p.guests.filter(g => Array.isArray(p.picks[g]));
  const easy = p.guests.filter(g => !Array.isArray(p.picks[g]));
  const assign = {}; let round = 0; const gotTop = {};
  while (open.size){
    const rot = pickers.length ? round % pickers.length : 0;
    const order = [...pickers.slice(rot), ...pickers.slice(0, rot), ...easy];
    for (const g of order){
      if (!open.size) break;
      let choice = null;
      if (Array.isArray(p.picks[g])) choice = p.picks[g].find(id => open.has(id));
      if (!choice) choice = [...open].sort((a,b) => demand[a] - demand[b])[0];
      if (round === 0 && Array.isArray(p.picks[g]) && choice === p.picks[g][0]) gotTop[g] = 1;
      assign[choice] = g; open.delete(choice);
    }
    round++;
  }
  return { assign, gotTop: Object.keys(gotTop).length, pickers: pickers.length };
}

/* Settle up: everyone's fair share = total / guests. Fewest payments to even out. */
function settlement(p){
  const n = p.guests.length, tot = total(p), share = tot / n;
  const spent = {}; p.guests.forEach(g => spent[g] = 0);
  p.items.forEach(i => { const g = p.assign[i.id]; if (g && spent[g] != null) spent[g] += cost(p,i); });
  const bal = p.guests.map(g => ({ g, b: Math.round((spent[g] - share)*100)/100 }));
  const debt = bal.filter(x => x.b < -0.009).map(x => ({...x, b:-x.b})).sort((a,b)=>b.b-a.b);
  const cred = bal.filter(x => x.b > 0.009).sort((a,b)=>b.b-a.b);
  const pays = []; let i = 0, j = 0;
  while (i < debt.length && j < cred.length){
    const amt = Math.min(debt[i].b, cred[j].b);
    pays.push({ from:debt[i].g, to:cred[j].g, amt: Math.round(amt*100)/100 });
    debt[i].b -= amt; cred[j].b -= amt;
    if (debt[i].b < 0.01) i++; if (cred[j].b < 0.01) j++;
  }
  return { tot, share, spent, pays };
}
const payKey = x => `${x.from}>${x.to}`;

/* What needs my attention for a party (shown as a tag + used by the "Needs action" filter) */
function action(p){
  if (p.stage === 'picking' && !p.picks[ME]) return isHost(p) ? 'Add your picks' : 'Pick what to bring';
  if (p.stage === 'picking' && isHost(p) && responded(p).length === p.guests.length) return 'Ready to assign';
  if (p.stage === 'assigned' && itemsOf(p,ME).length && !p.accepted[ME]) return 'Confirm your part';
  if (p.stage === 'assigned' && itemsOf(p,ME).some(i => p.bought[i.id] == null)) return 'Mark it bought';
  if (p.stage === 'assigned' && isHost(p) && isPast(p)) return 'Settle up';
  if (p.stage === 'settle'){
    const s = settlement(p);
    const owe = s.pays.filter(x => x.from === ME && !p.paid[payKey(x)]).reduce((a,x)=>a+x.amt,0);
    if (owe) return `You owe ${money(owe)}`;
    const get = s.pays.filter(x => x.to === ME && !p.paid[payKey(x)]).reduce((a,x)=>a+x.amt,0);
    if (get) return `Collect ${money(get)}`;
  }
  return null;
}
function stageTag(p){
  return { picking:'<span class="tag brand">Picking</span>', assigned:'<span class="tag amber">Parts out</span>',
           settle:'<span class="tag coral">Settling up</span>', done:'<span class="tag mint">✓ Settled</span>' }[p.stage];
}

/* ---------- router (each screen is its own page) ---------- */
let stack = [];
function go(name, arg, replace){ if (replace) stack.pop(); stack.push({name,arg}); render(); $('#app').scrollTop = 0; }
function back(){ if (stack.length > 1) { stack.pop(); render(); } else go('home', null, true); }
function tab(name){ stack = [{name}]; render(); $('#app').scrollTop = 0; }
const TABS = ['home','create','join','profile'];
document.querySelectorAll('.tabbar button').forEach(b => b.onclick = () => { if (b.dataset.tab === 'create') { draft = null; } tab(b.dataset.tab); });

function render(){
  const cur = stack[stack.length-1] || {name:'home'};
  const screen = SCREENS[cur.name] || SCREENS.home;
  const showTabs = TABS.includes(cur.name) && S.onboarded && !(cur.name==='create' && draft && draft.step>1);
  $('#tabbar').classList.toggle('hidden', !showTabs);
  document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === cur.name));
  $('#app').innerHTML = `<div class="screen ${showTabs?'':'no-tab'}">${screen(cur.arg)}</div>`;
  const ob = $('.ob'); if (ob) ob.parentElement.style.padding = '0';
}
const topbar = (title, right='') => `<div class="top"><button class="back" onclick="back()" aria-label="Back">${icon.back}</button><h1>${title}</h1>${right}</div>`;

/* ---------- screens ---------- */
const SCREENS = {};
let obStep = 0;

const LOGO = `<svg class="logo-mark" viewBox="0 0 48 48"><rect width="48" height="48" rx="14" fill="#5B3FE0"/>
  <path d="M24 11v24M15 35h18" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <path d="M10 17h28" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <path d="M10 17l-4 9h8zM38 17l-4 9h8z" fill="#FF7A59" stroke="#FF7A59" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="24" cy="11" r="3" fill="#FF7A59"/></svg>`;

SCREENS.onboard = () => {
  const slides = [
    { art:`<div style="text-align:center">
        <div style="margin:0 auto 26px;width:110px;height:110px">${LOGO.replace('class="logo-mark"','style="width:110px;height:110px;filter:drop-shadow(0 14px 28px rgba(91,63,224,.35))"')}</div>
        <div class="bubble" style="display:inline-block;font-size:15px;line-height:1.6">🎉 Everyone brings one thing.<br>💸 Everyone pays the same.</div></div>`,
      t:'Welcome to Fairty', s:'The party planner that makes sure nobody gets stuck doing — or paying — more than their share.' },
    { art:`<div style="width:100%;max-width:290px">
        <div class="bubble row" style="margin-bottom:10px">${avatar('Kai','sm')}<span class="grow">Kai picked <b>Ice + cooler</b></span><span class="tag mint">#1 pick</span></div>
        <div class="bubble row" style="margin:0 0 10px 26px">${avatar('Maya','sm')}<span class="grow">Maya picked <b>Burgers</b></span><span class="tag mint">#1 pick</span></div>
        <div class="bubble row">${avatar('Alex','sm')}<span class="grow">Alex tapped <b>I'm easy</b></span><span class="tag brand">😌</span></div></div>`,
      t:'Pick privately, split fairly', s:'Guests secretly pick their top 3. Fairty hands out parts evenly, so it\'s not first-come, first-served in the group chat.' },
    { art:`<div style="width:100%;max-width:290px">
        <div class="card" style="text-align:center;margin:0"><div class="muted">Everyone's share</div><div class="big" style="font-size:40px;color:var(--brand)">$12</div>
        <div class="split-bar"><i style="flex:3;background:#5B3FE0"></i><i style="flex:2;background:#FF7A59"></i><i style="flex:2;background:#14B886"></i><i style="flex:1;background:#F5A524"></i></div>
        <div class="row between" style="font-size:13px;margin-top:8px"><span>Jake → Maya</span><b>$4.50</b></div>
        <div class="row between" style="font-size:13px;margin-top:6px"><span>Lena → Sam</span><b>$2.25</b></div></div></div>`,
      t:'Settle up in one tap', s:'Log what you spent. Fairty finds the fewest payments so everyone pays the same, sends Venmo requests and reminds people who forget.' },
  ];
  const sl = slides[obStep];
  return `<div class="ob">
    <div class="row between"><div class="logo">${LOGO.replace('logo-mark','logo-mark" style="width:30px;height:30px')}<span style="font-size:19px">Fairty</span></div>
      ${obStep<2?`<button class="link" onclick="obStep=3;render()">Skip</button>`:''}</div>
    ${obStep < 3 ? `
    <div class="ob-art">${sl.art}</div>
    <div class="big" style="text-align:center">${sl.t}</div>
    <p class="sub" style="text-align:center;margin-top:10px">${sl.s}</p>
    <div class="ob-dots">${[0,1,2].map(i=>`<i class="${i===obStep?'on':''}"></i>`).join('')}</div>
    <button class="btn" onclick="obStep++;render()">${obStep<2?'Next':'Get started'}</button>`
    : `
    <div style="height:30px"></div>
    <div class="big">Let's set you up</div>
    <p class="sub" style="margin:8px 0 22px">Guests never need an account — this is just so your friends know who's hosting.</p>
    <div class="field"><label>Your first name</label><input id="obName" class="input" placeholder="e.g. Avnee" value="${esc(S.me)}" maxlength="20"></div>
    <div class="field"><label>Venmo username <span class="muted">(optional — for settling up)</span></label><input id="obVenmo" class="input" placeholder="@your-venmo" value="${esc(S.venmo)}" maxlength="30"></div>
    <div class="note brand">🔒 Fairty never holds your money. Payments go through Venmo; we just do the math and the reminders.</div>
    <div style="flex:1"></div>
    <button class="btn" onclick="finishOnboard()">Start planning 🎉</button>`}
  </div>`;
};
function finishOnboard(){
  const n = $('#obName').value.trim();
  if (!n) { toast('Add your first name'); $('#obName').focus(); return; }
  S.me = n; S.venmo = $('#obVenmo').value.trim(); S.onboarded = true; save();
  tab('home'); toast(`Welcome, ${n}! 🎉`);
}

let filter = 'all', query = '';
SCREENS.home = () => {
  const filters = [
    ['all','All', () => true],
    ['action','Needs action', p => !!action(p)],
    ['hosting','Hosting', p => isHost(p)],
    ['attending','Attending', p => !isHost(p)],
    ['upcoming','Upcoming', p => !isPast(p)],
    ['past','Past', p => isPast(p)],
  ];
  const f = filters.find(x => x[0] === filter);
  const list = S.parties.filter(f[2]).filter(p => !query || p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a,b) => (isPast(a)-isPast(b)) || (isPast(a) ? dateOf(b)-dateOf(a) : dateOf(a)-dateOf(b)));
  const todo = S.parties.filter(p => action(p)).length;
  return `
  <div class="row between" style="margin:6px 0 4px">
    <div><div class="muted">Hey ${esc(meName())} 👋</div><div class="big">Your parties</div></div>
    <button class="icon-btn" onclick="tab('profile')" aria-label="Profile">${avatar(ME,'sm')}</button>
  </div>
  ${todo ? `<div class="note" style="margin-top:12px;cursor:pointer" onclick="filter='action';render()">⚡ <b>${todo} ${todo>1?'parties need':'party needs'}</b> something from you</div>` : '<div style="height:12px"></div>'}
  <div class="searchbox"><span>🔍</span><input placeholder="Search parties" value="${esc(query)}" oninput="query=this.value;renderList()"></div>
  <div class="chips">${filters.map(x => `<button class="chip ${x[0]===filter?'on':''}" onclick="filter='${x[0]}';render()">${x[1]}<span class="n">${S.parties.filter(x[2]).length}</span></button>`).join('')}</div>
  <div id="plist">${partyList(list)}</div>`;
};
function partyList(list){
  if (!list.length) return `<div class="empty"><div class="e">🎈</div><b>No parties here</b><p class="sub" style="margin-top:6px">Try another filter or plan a new one.</p>
    <div class="btns"><button class="btn soft" onclick="draft=null;tab('create')">Plan a party</button></div></div>`;
  return list.map(p => {
    const a = action(p);
    const prog = p.stage==='picking' ? responded(p).length/p.guests.length : p.stage==='assigned' ? .5 + .25*Object.keys(p.bought).length/p.items.length : p.stage==='settle' ? .85 : 1;
    return `<div class="card tap" onclick="go('party','${p.id}')">
      <div class="row">
        <div class="pc-emoji" style="background:${colorOf(p)}">${emojiOf(p)}</div>
        <div class="grow"><div class="pc-title ell">${esc(p.name)}</div>
          <div class="pc-meta">${fmtDate(p)} · ${isHost(p)?'You\'re hosting':'Hosted by '+esc(p.host)}</div></div>
      </div>
      <div class="row between" style="margin-top:12px">
        <div class="avs">${p.guests.slice(0,5).map(g=>avatar(g,'sm')).join('')}${p.guests.length>5?`<div class="av sm" style="background:#EFEEF4;color:var(--ink2)">+${p.guests.length-5}</div>`:''}</div>
        <div class="row" style="gap:6px">${a?`<span class="tag coral">${a}</span>`:stageTag(p)}</div>
      </div>
      <div class="progress"><i style="width:${Math.round(prog*100)}%;${p.stage==='done'?'background:var(--mint)':''}"></i></div>
    </div>`;
  }).join('');
}
function renderList(){
  const f = { all:()=>1, action:p=>!!action(p), hosting:isHost, attending:p=>!isHost(p), upcoming:p=>!isPast(p), past:isPast }[filter];
  const list = S.parties.filter(f).filter(p => !query || p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a,b) => (isPast(a)-isPast(b)) || (isPast(a) ? dateOf(b)-dateOf(a) : dateOf(a)-dateOf(b)));
  $('#plist').innerHTML = partyList(list);
}

/* ---- party detail ---- */
SCREENS.party = id => {
  const p = P(id); if (!p) return SCREENS.home();
  const st = ['picking','assigned','settle','done'].indexOf(p.stage);
  const host = isHost(p);
  let body = '';
  const hero = `<div class="hero">
    <div class="row" style="position:relative;z-index:1"><div style="font-size:38px">${emojiOf(p)}</div>
      <div class="grow"><div style="font-weight:800;font-size:19px;line-height:1.2">${esc(p.name)}</div>
      <div class="muted" style="margin-top:3px">${fmtDate(p)} · ${esc(p.time)} · ${daysAway(p)}</div></div></div>
    <div class="muted" style="margin-top:10px;position:relative;z-index:1">📍 ${esc(p.place)} · ${host?'You\'re hosting':'Hosted by '+esc(p.host)} · ${p.guests.length} people</div>
    <div class="steps">${[0,1,2,3].map(i=>`<div class="${i<=st?'on':''}"></div>`).join('')}</div>
    <div class="step-lbl"><span>Picks</span><span>Parts</span><span>Settle</span><span>Done</span></div>
  </div>`;

  if (p.stage === 'picking'){
    const r = responded(p);
    body += !p.picks[ME]
      ? `<div class="card" style="box-shadow:inset 0 0 0 2px var(--brand)"><div class="row"><div style="font-size:28px">🙋</div><div class="grow"><b>What do you want to bring?</b><div class="muted">Takes about 30 seconds · your picks stay private</div></div></div>
         <div class="btns"><button class="btn" onclick="go('pick','${p.id}')">Make my picks</button></div></div>`
      : `<div class="card row"><div class="check">✓</div><div class="grow"><b>Your picks are in</b><div class="muted ell">${p.picks[ME]==='easy'?'I\'m easy — anything works':p.picks[ME].map((x,i)=>`${i+1}. ${esc(item(p,x).name)}`).join(' · ')}</div></div><button class="link" onclick="go('pick','${p.id}')">Edit</button></div>`;
    body += `<h2>Who's picked <span class="muted">${r.length} of ${p.guests.length}</span></h2>
      <div class="card">${p.guests.map(g => {
        const pk = p.picks[g];
        return `<div class="item">${avatar(g)}<div class="grow"><div class="item-name">${esc(nm(g))}${g===p.host?' <span class="tag gray">Host</span>':''}</div>
          <div class="muted">${pk ? (pk==='easy'?'😌 I\'m easy':'Picked their top 3 🔒') : p.nudged[g] ? 'Nudged · waiting' : 'Hasn\'t picked yet'}</div></div>
          ${pk ? '<div class="check">✓</div>' : host && g!==ME ? `<button class="btn sm soft" onclick="nudge('${p.id}','${g}')">${p.nudged[g]?'Nudged ✓':'Nudge 👋'}</button>` : '<div class="check no">…</div>'}</div>`;
      }).join('')}</div>`;
    if (host){
      const waiting = p.guests.filter(g => !p.picks[g] && g !== ME);
      body += `<div class="btns">
        <button class="btn" onclick="doAssign('${p.id}')" ${r.length < 2 ? 'disabled' : ''}>⚖️ Assign parts fairly</button>
        <div class="btns h" style="margin-top:0">
          <button class="btn ghost" onclick="go('invite','${p.id}')">🔗 Invite link</button>
          <button class="btn ghost" onclick="go('items','${p.id}')">📝 Edit list</button></div>
        ${waiting.length ? `<button class="btn soft" onclick="demoRespond('${p.id}')">✨ Demo: have everyone respond</button>` : ''}
      </div>
      <p class="muted" style="text-align:center;margin-top:10px">${waiting.length ? `Anyone who doesn't pick gets whatever's left — just like "I'm easy."` : 'Everyone\'s in — ready to assign!'}</p>`;
    }
    body += itemsCard(p, 'The list');
  }

  if (p.stage === 'assigned' || p.stage === 'settle' || p.stage === 'done'){
    const mine = itemsOf(p, ME);
    if (p.stage === 'assigned' && mine.length){
      body += `<h2>Your part</h2>` + mine.map(i => `<div class="card tap" onclick="go('mypart','${p.id}')">
        <div class="row"><div class="item-emoji" style="background:var(--brand-l)">${i.emoji}</div>
        <div class="grow"><div class="item-name">${esc(i.name)}</div><div class="muted">~${money(i.est)} · ${esc(i.store)}</div></div>
        ${p.bought[i.id]!=null?'<span class="tag mint">Bought ✓</span>':p.accepted[ME]?'<span class="tag brand">Accepted</span>':'<span class="tag coral">Confirm →</span>'}</div></div>`).join('');
    }
    if (p.stage !== 'assigned'){
      const s = settlement(p);
      const mineOwe = s.pays.filter(x => x.from===ME), mineGet = s.pays.filter(x => x.to===ME);
      body += `<div class="card tap" onclick="go('settle','${p.id}')"><div class="row between"><div><div class="muted">Total spent</div><div class="big">${money(s.tot)}</div></div>
        <div style="text-align:right"><div class="muted">Everyone's share</div><div class="big" style="color:var(--brand)">${money(s.share)}</div></div></div>
        <div class="divider"></div>
        <div class="row between"><span class="sub">${mineOwe.length ? `You pay ${mineOwe.map(x=>esc(nm(x.to))).join(', ')} ${money(mineOwe.reduce((a,x)=>a+x.amt,0))}` : mineGet.length ? `${mineGet.length} ${mineGet.length>1?'people':'person'} pay you ${money(mineGet.reduce((a,x)=>a+x.amt,0))}` : 'You\'re even 🎉'}</span><span class="link">Details →</span></div></div>`;
    }
    body += `<h2>Who's bringing what</h2><div class="card">${p.items.map(i => {
      const g = p.assign[i.id];
      const status = p.bought[i.id]!=null ? `<span class="tag mint">${money(p.bought[i.id])}</span>` : p.accepted[g] ? '<span class="tag brand">On it</span>' : '<span class="tag amber">Waiting</span>';
      return `<div class="item" ${host && p.stage==='assigned' ? `style="cursor:pointer" onclick="boughtSheet('${p.id}','${i.id}')"` : ''}><div class="item-emoji">${i.emoji}</div>
        <div class="grow"><div class="item-name ell">${esc(i.name)}</div><div class="muted">${esc(nm(g))}${g===ME?'':''} · ~${money(i.est)}</div></div>${status}</div>`;
    }).join('')}</div>`;
    if (p.swaps.length) body += `<h2>Swaps</h2><div class="card">${p.swaps.map(s=>`<div class="item"><div class="item-emoji">🔄</div><div class="grow sub">${esc(s.text)}</div></div>`).join('')}</div>`;
    if (p.stage === 'assigned' && host) body += `<div class="btns"><button class="btn coral" onclick="toSettle('${p.id}')">🎉 Party's over — settle up</button></div>
      <p class="muted" style="text-align:center;margin-top:8px">Tap any item to log what was spent. Unlogged items use the estimate.</p>`;
    if (p.stage === 'done') body += `<div class="btns"><button class="btn soft" onclick="planAgain('${p.id}')">🔁 Plan this party again</button></div>`;
  }
  return topbar(host ? 'Hosting' : 'Party', host && p.stage==='picking' ? `<button class="icon-btn" onclick="go('invite','${p.id}')" aria-label="Share">🔗</button>` : '') + hero + body;
};
function itemsCard(p, title){
  return `<h2>${title} <span class="muted">${p.items.length} things · ~${money(estTotal(p))} total · ~${money(estTotal(p)/p.guests.length)}/person</span></h2>
    <div class="card">${p.items.map(i=>`<div class="item"><div class="item-emoji">${i.emoji}</div><div class="grow"><div class="item-name">${esc(i.name)}</div><div class="muted">${esc(i.store)}</div></div><div class="price">${i.est?'~'+money(i.est):'Free'}</div></div>`).join('')}</div>`;
}
function nudge(id, g){ const p = P(id); p.nudged[g] = 1; save(); render(); toast(`Nudge sent to ${g} 👋`); }
function demoRespond(id){
  const p = P(id); const ids = p.items.map(i=>i.id);
  p.guests.filter(g => !p.picks[g] && g !== ME).forEach((g,k) => {
    p.picks[g] = k % 3 === 2 ? 'easy' : [...ids].sort(() => Math.random() - .5).slice(0,3);
  });
  save(); render(); toast('Everyone responded ✨');
}
function doAssign(id){
  const p = P(id);
  const res = assignFairly(p);
  p.assign = res.assign; p.stage = 'assigned'; p.accepted = { [ME]: 0 };
  p.guests.forEach(g => { if (g !== ME) p.accepted[g] = Math.random() < .6 ? 1 : 0; });
  save(); render(); toast(`Parts assigned ⚖️ ${res.gotTop}/${res.pickers} got their #1 pick`);
}
function toSettle(id){ const p = P(id); p.stage = 'settle'; save(); go('settle', id, true); toast('Time to even it out 💸'); }
function planAgain(id){
  const p = P(id);
  draft = { step:2, type:p.type, name:p.name, date:new Date(Date.now()+14*DAY).toISOString().slice(0,10), time:p.time, place:p.place,
    friends:p.guests.filter(g=>g!==ME && g!==p.host).concat(p.host!==ME?[p.host]:[]), target:p.target,
    items:p.items.map(i=>({...i})), rotateFrom:id };
  tab('create');
}

/* ---- guest pick screen ---- */
let pickSel = [];
SCREENS.pick = id => {
  const p = P(id);
  if (!pickSel._for || pickSel._for !== id) { pickSel = Array.isArray(p.picks[ME]) ? [...p.picks[ME]] : []; pickSel._for = id; }
  return topbar('Your picks') + `
    <p class="sub">Tap up to <b>3 things</b> you'd like to bring, in order. Nobody sees your picks — Fairty uses them to hand out parts fairly.</p>
    <div class="row between" style="margin:16px 0 10px"><b>${pickSel.length}/3 picked</b>${pickSel.length?`<button class="link" onclick="pickSel.length=0;render()">Clear</button>`:''}</div>
    ${p.items.map(i => { const r = pickSel.indexOf(i.id);
      return `<button class="pick ${r>-1?'on':''}" onclick="togglePick('${i.id}')"><div class="rank">${r>-1?r+1:''}</div>
        <div class="item-emoji">${i.emoji}</div><div class="grow"><div class="item-name">${esc(i.name)}</div><div class="muted">${esc(i.store)}</div></div>
        <div class="price">${i.est?'~'+money(i.est):'Free'}</div></button>`; }).join('')}
    <div class="note brand" style="margin-top:6px">💡 Whatever you bring, everyone pays the same in the end — so a $35 turkey and a $6 bag of rolls even out.</div>
    <div class="btns"><button class="btn" ${pickSel.length?'':'disabled'} onclick="savePicks('${id}')">Send my picks</button>
      <button class="btn ghost" onclick="savePicks('${id}',true)">😌 I'm easy — give me anything</button></div>`;
};
function togglePick(iid){ const k = pickSel.indexOf(iid); if (k>-1) pickSel.splice(k,1); else if (pickSel.length<3) pickSel.push(iid); else { toast('Max 3 — tap one to remove it'); return; } render(); }
function savePicks(id, easy){
  const p = P(id); p.picks[ME] = easy ? 'easy' : [...pickSel]; pickSel = []; save();
  back(); toast(easy ? 'Got it — you\'re easy 😌' : 'Picks sent 🔒 We\'ll tell you your part soon');
}

/* ---- my part (accept / swap / bought) ---- */
SCREENS.mypart = id => {
  const p = P(id); const mine = itemsOf(p, ME);
  const s = settlement(p);
  return topbar('Your part') + mine.map(i => `
    <div class="card" style="text-align:center;padding:26px 16px">
      <div style="font-size:56px">${i.emoji}</div>
      <div class="big" style="margin-top:8px">${esc(i.name)}</div>
      <div class="sub" style="margin-top:6px">About ${money(i.est)} · ${esc(i.store)}</div>
      <div class="sub">Bring it by ${fmtDate(p)}, ${esc(p.time)}</div>
      <div style="margin-top:12px">${p.bought[i.id]!=null?`<span class="tag mint">Bought for ${money(p.bought[i.id])} ✓</span>`:p.accepted[ME]?'<span class="tag brand">You\'re on it</span>':'<span class="tag coral">Needs your OK</span>'}</div>
    </div>
    <div class="btns">
      ${!p.accepted[ME] ? `<button class="btn" onclick="acceptPart('${id}')">👍 I've got it</button>` : ''}
      ${p.bought[i.id]==null ? `<button class="btn ${p.accepted[ME]?'mint':'ghost'}" onclick="boughtSheet('${id}','${i.id}')">🧾 I bought it — log what I spent</button>
        <button class="btn ghost" onclick="swapSheet('${id}','${i.id}')">🔄 Can't do this? Request a swap</button>` : `<button class="btn ghost" onclick="boughtSheet('${id}','${i.id}')">Edit amount</button>`}
    </div>`).join('<div class="divider"></div>') + `
    <div class="note brand" style="margin-top:18px">⚖️ Estimated share: <b>${money(estTotal(p)/p.guests.length)}</b> each. Spend more or less — it all evens out when you settle up.</div>`;
};
function acceptPart(id){ const p = P(id); p.accepted[ME] = 1; save(); render(); toast('Nice — you\'re on it 👍'); }
function boughtSheet(id, iid){
  const p = P(id), i = item(p,iid);
  sheet(`<div class="row" style="margin-bottom:14px"><div class="item-emoji">${i.emoji}</div><div class="grow"><b>${esc(i.name)}</b><div class="muted">${esc(nm(p.assign[iid]))} · est. ${money(i.est)}</div></div></div>
    <div class="field"><label>How much was spent?</label><input id="amt" class="input" type="number" inputmode="decimal" step="0.01" min="0" value="${p.bought[iid]!=null?p.bought[iid]:i.est}"></div>
    <button class="btn soft" style="margin-bottom:10px" onclick="toast('Receipt saved 📸')">📸 Add a receipt photo</button>
    <button class="btn" onclick="saveBought('${id}','${iid}')">Save</button>`);
  setTimeout(()=>{ const a=$('#amt'); a && a.select(); }, 300);
}
function saveBought(id, iid){
  const v = parseFloat($('#amt').value);
  if (isNaN(v) || v < 0) { toast('Enter an amount'); return; }
  const p = P(id); p.bought[iid] = Math.round(v*100)/100; if (p.assign[iid]===ME) p.accepted[ME] = 1;
  save(); closeSheet(); render(); toast(`Logged ${money(v)} 🧾`);
}
function swapSheet(id, iid){
  const p = P(id); const mine = item(p,iid);
  const opts = p.items.filter(i => p.assign[i.id] !== ME && p.bought[i.id] == null);
  sheet(`<b style="font-size:17px">Swap ${esc(mine.name)} for…</b><p class="sub" style="margin:6px 0 14px">We'll ask them. If they say yes, you trade parts — the split stays fair.</p>
    ${opts.length ? opts.map(o => `<button class="pick" onclick="requestSwap('${id}','${iid}','${o.id}')"><div class="item-emoji">${o.emoji}</div>
      <div class="grow"><div class="item-name">${esc(o.name)}</div><div class="muted">${esc(nm(p.assign[o.id]))} · ~${money(o.est)}</div></div>${avatar(p.assign[o.id],'sm')}</button>`).join('')
      : '<p class="sub">Nothing left to swap with.</p>'}`);
}
function requestSwap(id, mineId, theirsId){
  const p = P(id); const who = p.assign[theirsId];
  closeSheet(); toast(`Swap request sent to ${who} 🔄`);
  setTimeout(() => {
    p.assign[theirsId] = ME; p.assign[mineId] = who;
    p.swaps.push({ text:`You swapped ${item(p,mineId).name} with ${who} for ${item(p,theirsId).name}` });
    p.accepted[ME] = 1; save(); render(); toast(`${who} accepted your swap ✅`);
  }, 1800);
}

/* ---- settle up ---- */
SCREENS.settle = id => {
  const p = P(id); const s = settlement(p);
  const allPaid = s.pays.length && s.pays.every(x => p.paid[payKey(x)]);
  const maxSpent = Math.max(...Object.values(s.spent), s.share, 1);
  return topbar('Settle up') + `
    <div class="card" style="text-align:center">
      <div class="muted">${esc(p.name)} · total spent</div><div class="big" style="font-size:34px">${money(s.tot)}</div>
      <div class="sub">÷ ${p.guests.length} people = <b style="color:var(--brand)">${money(s.share)} each</b></div>
    </div>
    <h2>What everyone spent</h2>
    <div class="card">${p.guests.map(g => `<div class="item">${avatar(g,'sm')}<div class="grow"><div class="row between"><b style="font-size:14px">${esc(nm(g))}</b><span class="price">${money(s.spent[g])}</span></div>
      <div class="progress" style="margin-top:6px;position:relative"><i style="width:${Math.min(100,s.spent[g]/maxSpent*100)}%;background:${s.spent[g]>=s.share?'var(--mint)':'var(--coral)'}"></i>
      <b style="position:absolute;top:-2px;left:${s.share/maxSpent*100}%;width:2px;height:10px;background:var(--ink)"></b></div></div></div>`).join('')}
      <p class="muted" style="margin-top:8px">The black line is the fair share. Green = paid more, coral = paid less.</p></div>
    <h2>${s.pays.length} payment${s.pays.length===1?'':'s'} to even it out</h2>
    ${s.pays.length ? `<div class="card">${s.pays.map(x => { const k = payKey(x), done = p.paid[k];
      return `<div class="item">${avatar(x.from,'sm')}<div class="grow"><div class="item-name">${esc(nm(x.from))} → ${esc(nm(x.to))}</div>
        <div class="muted">${done?'Paid ✓':x.from===ME?'You owe this':x.to===ME?'Owed to you':'Pending'}</div></div>
        <div style="text-align:right"><div class="price">${money(x.amt)}</div>
        ${done ? '<span class="tag mint">Paid</span>' : x.from===ME ? `<button class="btn sm mint" style="margin-top:4px" onclick="payVenmo('${id}','${k}')">Pay</button>`
          : x.to===ME ? `<button class="btn sm soft" style="margin-top:4px" onclick="requestVenmo('${id}','${k}')">Request</button>` : `<button class="link" style="font-size:12.5px" onclick="markPaid('${id}','${k}')">Mark paid</button>`}
        </div></div>`; }).join('')}</div>` : '<div class="card sub">Everyone spent exactly the same. Wild. 🎉</div>'}
    <div class="card row"><div class="grow"><b>Auto reminders</b> <span class="tag coral">New</span><div class="muted">Fairty reminds anyone who hasn't paid every 2 days — so you don't have to chase people.</div></div>
      <button class="toggle ${S.reminders?'on':''}" onclick="S.reminders=!S.reminders;save();render()" aria-label="Toggle reminders"></button></div>
    ${allPaid || p.stage==='done' ? `<div class="note mint">🎉 Everyone's paid up. This party is settled!</div>` : ''}
    ${p.stage==='settle' && isHost(p) && !allPaid ? `<div class="btns"><button class="btn ghost" onclick="remindAll('${id}')">🔔 Remind everyone who hasn't paid</button></div>` : ''}`;
};
function findPay(p,k){ return settlement(p).pays.find(x => payKey(x) === k); }
function payVenmo(id,k){ const p = P(id), x = findPay(p,k);
  sheet(`<div style="text-align:center"><div style="font-size:44px">💸</div><div class="big">Pay ${esc(nm(x.to))} ${money(x.amt)}</div>
    <p class="sub" style="margin:8px 0 18px">Opens Venmo with the amount and note "${esc(p.name)} 🎉" filled in.</p></div>
    <button class="btn" style="background:#008CFF" onclick="markPaid('${id}','${k}',true)">Pay with Venmo</button>
    <button class="btn ghost" style="margin-top:10px" onclick="markPaid('${id}','${k}',true)">I paid another way</button>`); }
function requestVenmo(id,k){ const p = P(id), x = findPay(p,k); toast(`Venmo request for ${money(x.amt)} sent to ${x.from} 📨`); }
function markPaid(id,k,fromSheet){
  const p = P(id); p.paid[k] = 1;
  const s = settlement(p); if (s.pays.every(x => p.paid[payKey(x)])) { p.stage = 'done'; }
  save(); if (fromSheet) closeSheet(); render(); toast(p.stage==='done' ? 'All settled! 🎉' : 'Marked paid ✓');
}
function remindAll(id){ const p = P(id); const n = settlement(p).pays.filter(x=>!p.paid[payKey(x)] && x.from!==ME).length; toast(`Reminded ${n} ${n===1?'person':'people'} 🔔`); }

/* ---- invite ---- */
SCREENS.invite = id => {
  const p = P(id); const url = `https://fairty.app/j/${p.code}`;
  return topbar('Invite your group') + `
    <div class="card" style="text-align:center;padding:24px 16px">
      <div style="font-size:44px">${emojiOf(p)}</div><div class="big" style="font-size:21px;margin-top:6px">${esc(p.name)}</div>
      <div class="sub">${fmtDate(p)} · ${esc(p.time)}</div>
      <div class="searchbox" style="margin:18px 0 8px"><span>🔗</span><input readonly value="${url}"></div>
      <div class="muted">or join code <b style="color:var(--ink);letter-spacing:1px">${p.code}</b></div>
    </div>
    <div class="note mint">✅ <b>No download needed.</b> Friends tap the link right from the group chat, pick in about 30 seconds, and they're done. <span class="tag mint" style="background:#fff">New</span></div>
    <div class="btns"><button class="btn" onclick="share('${id}')">📤 Share to group chat</button>
      <button class="btn ghost" onclick="copyLink('${url}')">Copy link</button>
      <button class="btn soft" onclick="go('party','${id}',true)">Done</button></div>`;
};
function copyLink(url){ (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(()=>toast('Link copied 🔗'), ()=>toast('Link: '+url)); }
function share(id){ const p = P(id); const url = `https://fairty.app/j/${p.code}`;
  const text = `🎉 ${p.name} — ${fmtDate(p)}. Pick what you want to bring on Fairty (takes 30 sec, no app needed): ${url}`;
  if (navigator.share) navigator.share({ title:p.name, text }).catch(()=>{}); else copyLink(text); }

/* ---- edit list (host) ---- */
SCREENS.items = id => {
  const p = P(id);
  return topbar('Edit the list') + `<p class="sub" style="margin-bottom:14px">Add what the party needs. Prices are estimates — everyone logs what they really spent later.</p>
    <div class="card">${p.items.map(i => `<div class="item"><div class="item-emoji">${i.emoji}</div><div class="grow"><div class="item-name">${esc(i.name)}</div><div class="muted">${esc(i.store)}</div></div>
      <div class="price">${i.est?'~'+money(i.est):'Free'}</div><button class="icon-btn" style="width:32px;height:32px;font-size:14px" onclick="removeItem('${id}','${i.id}')" aria-label="Remove">✕</button></div>`).join('')}</div>
    ${addItemForm(`addItem('${id}')`)}
    <div class="btns"><button class="btn" onclick="back()">Save list</button></div>`;
};
const addItemForm = act => `<h2>Add something</h2><div class="card">
    <div class="field"><input id="niName" class="input" placeholder="e.g. Napkins" maxlength="30"></div>
    <div class="two"><input id="niPrice" class="input" type="number" inputmode="decimal" placeholder="Est. $" min="0">
      <input id="niStore" class="input" placeholder="Store" maxlength="20"></div>
    <button class="btn soft" style="margin-top:12px" onclick="${act}">+ Add to list</button></div>`;
function readNewItem(){
  const name = $('#niName').value.trim(); if (!name) { toast('Name the item'); return null; }
  return { id:'x'+Date.now().toString(36), name, emoji:'🛍️', est: Math.max(0, parseFloat($('#niPrice').value)||0), store: $('#niStore').value.trim() || 'Anywhere' };
}
function addItem(id){ const it = readNewItem(); if (!it) return; P(id).items.push(it); save(); render(); toast(`Added ${it.name}`); }
function removeItem(id, iid){ const p = P(id); if (p.items.length <= 2) { toast('Keep at least 2 items'); return; }
  p.items = p.items.filter(i => i.id !== iid); Object.values(p.picks).forEach(pk => { if (Array.isArray(pk)) { const k = pk.indexOf(iid); if (k>-1) pk.splice(k,1); } }); save(); render(); }

/* ---- create (3 steps) ---- */
let draft = null;
SCREENS.create = () => {
  if (!draft) draft = { step:1 };
  const d = draft;
  const head = (t) => `<div class="top">${d.step>1?`<button class="back" onclick="draft.step--;render()">${icon.back}</button>`:''}<h1>${t}</h1><span class="muted">Step ${d.step} of 3</span></div>
    <div class="progress" style="margin:-6px 0 18px"><i style="width:${d.step/3*100}%"></i></div>`;
  if (d.step === 1) return head('Plan a party') + `<p class="sub" style="margin-bottom:14px">Pick a type — we'll start you with a ready-made list you can edit.</p>
    <div class="tpl-grid">${Object.entries(TEMPLATES).map(([k,t]) => `<button class="tpl ${d.type===k?'on':''}" onclick="pickTpl('${k}')">
      <div class="e">${t.emoji}</div><b>${t.label}</b><span>${t.items.length} things · ~${money(t.target)}/person</span></button>`).join('')}</div>`;
  if (d.step === 2) return head('The details') + `
    <div class="field"><label>Party name</label><input class="input" value="${esc(d.name)}" oninput="draft.name=this.value" maxlength="40"></div>
    <div class="two"><div class="field"><label>Date</label><input class="input" type="date" value="${d.date}" onchange="draft.date=this.value"></div>
      <div class="field"><label>Time</label><input class="input" value="${esc(d.time)}" oninput="draft.time=this.value"></div></div>
    <div class="field"><label>Where</label><input class="input" value="${esc(d.place)}" oninput="draft.place=this.value" placeholder="e.g. My place"></div>
    <div class="card row"><div class="grow"><b>Target spend per person</b><div class="muted">Helps keep the list realistic</div></div>
      <div class="stepper"><button onclick="draft.target=Math.max(5,draft.target-5);render()">−</button><b>$${d.target}</b><button onclick="draft.target+=5;render()">+</button></div></div>
    <h2>Who's coming <span class="muted">${d.friends.length + 1} people incl. you</span></h2>
    <div class="chips" style="flex-wrap:wrap;overflow:visible">${FRIENDS.map(f => `<button class="chip ${d.friends.includes(f)?'on':''}" onclick="toggleFriend('${f}')">${d.friends.includes(f)?'✓ ':''}${f}</button>`).join('')}</div>
    <p class="muted">Anyone else can join with the invite link — no app needed.</p>
    <div class="btns"><button class="btn" onclick="step2()">Next: review the list</button></div>`;
  const per = d.items.reduce((s,i)=>s+i.est,0) / (d.friends.length+1);
  return head('Review the list') + `
    <div class="note ${per>d.target?'':'mint'}">${per>d.target?`⚠️ About <b>${money(per)}</b>/person — over your ${money(d.target)} target. Remove something or bump the target.`:`✅ About <b>${money(per)}</b>/person — under your ${money(d.target)} target.`}</div>
    <div class="card">${d.items.map(i => `<div class="item"><div class="item-emoji">${i.emoji}</div><div class="grow"><div class="item-name">${esc(i.name)}</div><div class="muted">${esc(i.store)}</div></div>
      <div class="price">${i.est?'~'+money(i.est):'Free'}</div><button class="icon-btn" style="width:32px;height:32px;font-size:14px" onclick="draft.items=draft.items.filter(x=>x.id!=='${i.id}');render()" aria-label="Remove">✕</button></div>`).join('')}</div>
    ${addItemForm('draftAdd()')}
    <div class="btns"><button class="btn" onclick="createParty()" ${d.items.length<2?'disabled':''}>🎉 Create party & get invite link</button></div>`;
};
function pickTpl(k){ const t = TEMPLATES[k];
  draft = { step:2, type:k, name:`${meName()==='You'?'My':meName()+'\'s'} ${t.label}`, date:new Date(Date.now()+7*DAY).toISOString().slice(0,10), time:'7:00 PM', place:'',
    friends:['Kai','Maya','Alex','Riya'], target:t.target, items:mkItems(k).map(i=>({...i, id:'n'+i.id})) }; render(); $('#app').scrollTop=0; }
function toggleFriend(f){ const a = draft.friends; const k = a.indexOf(f); k>-1 ? a.splice(k,1) : a.push(f); render(); }
function step2(){ if (!draft.name.trim()) { toast('Name your party'); return; } if (!draft.date) { toast('Pick a date'); return; }
  if (!draft.friends.length) { toast('Add at least one friend'); return; } draft.step = 3; render(); $('#app').scrollTop=0; }
function draftAdd(){ const it = readNewItem(); if (!it) return; draft.items.push(it); render(); }
function createParty(){
  const d = draft; const id = 'p' + Date.now().toString(36);
  const code = (d.name.replace(/[^A-Za-z]/g,'').toUpperCase().slice(0,4) || 'PRTY') + Math.floor(10+Math.random()*89);
  S.parties.push({ id, code, name:d.name.trim(), type:d.type, date:d.date, time:d.time||'TBD', place:d.place.trim()||'TBD',
    host:ME, guests:[ME, ...d.friends], target:d.target, items:d.items, stage:'picking', picks:{}, nudged:{}, assign:{}, accepted:{}, bought:{}, paid:{}, swaps:[] });
  save(); draft = null; stack = [{name:'home'}, {name:'party', arg:id}, {name:'invite', arg:id}]; render(); toast('Party created 🎉');
}

/* ---- join with a link / code ---- */
SCREENS.join = () => `
  <div class="big" style="margin:6px 0 6px">Join a party</div>
  <p class="sub" style="margin-bottom:18px">Got an invite link in the group chat? Paste it or type the code. No account needed.</p>
  <div class="field"><input id="code" class="input" placeholder="Code or link, e.g. SWEATER" style="text-transform:uppercase;letter-spacing:1px;font-weight:700"
    onkeydown="if(event.key==='Enter')joinCode()"></div>
  <button class="btn" onclick="joinCode()">Join</button>
  <h2>Try it</h2>
  <div class="card tap row" onclick="$('#code').value='SWEATER';joinCode()"><div class="pc-emoji" style="background:#FEF6DD">🎄</div>
    <div class="grow"><b>Ugly Sweater Party</b><div class="muted">Lena invited you · code SWEATER</div></div><span class="link">Open →</span></div>
  <div class="note brand" style="margin-top:6px">🔒 Your picks are private. The host only sees that you've responded — not what you chose.</div>`;
function joinCode(){
  let c = $('#code').value.trim().toUpperCase(); c = c.split('/').pop();
  if (!c) { toast('Enter a code'); return; }
  const have = S.parties.find(p => p.code === c);
  if (have) { go('party', have.id); return; }
  const inv = S.invites && S.invites[c];
  if (!inv) { toast('No party with that code'); return; }
  inv.guests.push(ME); S.parties.push(inv); delete S.invites[c]; save();
  stack = [{name:'home'}, {name:'party', arg:inv.id}, {name:'pick', arg:inv.id}]; render(); toast(`Joined ${inv.name} 🎉`);
}

/* ---- profile ---- */
SCREENS.profile = () => {
  const hosted = S.parties.filter(isHost).length, att = S.parties.length - hosted;
  const settled = S.parties.filter(p => p.stage==='done');
  let saved = 0; settled.forEach(p => { const s = settlement(p); if (s.spent[ME] > s.share) saved += s.spent[ME]-s.share; });
  return `<div style="text-align:center;margin:10px 0 18px"><div class="av" style="width:76px;height:76px;font-size:30px;margin:0 auto;background:#17142B">${esc((S.me||'Y')[0].toUpperCase())}</div>
    <div class="big" style="margin-top:10px">${esc(meName())}</div><div class="muted">${S.venmo?esc(S.venmo)+' on Venmo':'No Venmo added'}</div></div>
    <div class="two" style="margin-bottom:12px"><div class="card" style="text-align:center;margin:0"><div class="big">${hosted}</div><div class="muted">Hosted</div></div>
      <div class="card" style="text-align:center;margin:0"><div class="big">${att}</div><div class="muted">Attended</div></div></div>
    <div class="card row"><div style="font-size:26px">⚖️</div><div class="grow"><b>${settled.length} parties settled fairly</b><div class="muted">Fairty paid you back ${money(saved)} you would've covered</div></div></div>
    <h2>Settings</h2>
    <div class="card">
      <div class="field"><label>Name</label><input class="input" value="${esc(S.me)}" onchange="S.me=this.value.trim()||S.me;save();render()"></div>
      <div class="field"><label>Venmo username</label><input class="input" value="${esc(S.venmo)}" placeholder="@your-venmo" onchange="S.venmo=this.value.trim();save();render()"></div>
      <div class="row"><div class="grow"><b>Payment reminders</b><div class="muted">Nudge people who haven't paid</div></div><button class="toggle ${S.reminders?'on':''}" onclick="S.reminders=!S.reminders;save();render()"></button></div>
    </div>
    <div class="btns"><button class="btn ghost" onclick="obStep=0;S.onboarded=false;save();go('onboard',null,true)">Replay intro</button>
      <button class="btn soft" onclick="resetDemo()">Reset demo data</button></div>
    <p class="muted" style="text-align:center;margin-top:18px">Fairty v1.0 · Everyone brings one thing. Everyone pays the same.</p>`;
};
function resetDemo(){ if (!confirm('Reset all parties back to the demo data?')) return; const me = S.me, v = S.venmo; S = seed(); S.me = me; S.venmo = v; S.onboarded = true; save(); filter='all'; tab('home'); toast('Demo data reset'); }

/* ---------- boot ---------- */
function tick(){ const t = new Date(); $('#clock').textContent = t.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).replace(/ (AM|PM)/,''); }
tick(); setInterval(tick, 30000);
stack = [{ name: S.onboarded ? 'home' : 'onboard' }];
render();
