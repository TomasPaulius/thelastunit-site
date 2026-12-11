/* The Last Unit homepage: responsive build. Renders the page into #tlu-app.
   Photos come from the .ph-* classes in the page’s stylesheet; the drawings are
   reused from the original design, which stays in the page inside <template id="tlu-old">. */
(function(){
const app=document.getElementById('tlu-app');if(!app)return;
const old=document.getElementById('tlu-old');
const sq='<span class="t-sq"></span>';

const R=[
 {n:'01',g:'Foundation',t:'Feasibility',s:'A market study: what sells, and at what price.',x:0,y:44,w:211,h:180,lx:20,lw:167,
  b:['Who the buyers in your market are, and what they can pay','What competing projects offer, and at what price','How fast the market buys, and the price level it supports'],
  o:'A market study that shows what will sell, and at what price.',
  d:'We start with the market, not the drawings. Know who buys, what they pay and how fast, and every decision after gets easier.'},
 {n:'02',g:'Foundation',t:'Product',s:'The product the market study points to.',x:211,y:44,w:211,h:180,lx:231,lw:167,
  b:['Unit mix, sizes and layouts drawn from the market study','Design and finishes chosen for the buyers you are building for','Wellness, features and amenities built in, not bolted on'],
  o:'A product built from the study, and one buyers want to own.',
  d:'Buyers don’t buy square metres. They buy a home or an investment they can picture owning. When the product follows the market, the marketing only has to show it.'},
 {n:'03',g:'Foundation',t:'Source of Truth',s:'One master file. Everything flows from it.',x:422,y:44,w:212,h:180,lx:442,lw:167,
  b:['One master file: prices, layouts, payment plans, availability','Website, emails, messages and portals all pull from it','An AI layer that keeps every channel aligned'],
  o:'Change a price once and every channel updates.',
  d:'A buyer who hears two different prices hears a reason to wait. From one file, every answer is the same, and current.'},
 {n:'04',g:'Visibility',t:'Presence',s:'All buyer-facing assets, aligned.',x:634,y:44,w:211,h:180,lx:654,lw:167,
  b:['Website, brochure and price list, ready before launch','Socials, Google profile and portal listings, set up and current','One look, one voice and the same facts across all of them'],
  o:'Every asset a buyer sees is ready, and they all say the same.',
  d:'Buyers check you in several places before they call: website, brochure, socials, listings. When they all agree, they trust what they see.'},
 {n:'05',g:'Visibility',t:'Demand',s:'The channels that work in your market, put to work.',x:845,y:44,w:211,h:180,lx:865,lw:167,
  b:['The channel mix your market responds to, set before spending','Social media, Google, listing portals and AI search as a strong base','Local channels on top, all tracked to the contract'],
  o:'Budget spent only on what works in your market.',
  d:'Every market has its own top channels. We test them small, scale what brings buyers, and cut what doesn’t, judging every channel by signed contracts, not clicks.'},
 {n:'06',g:'Engine',t:'Operations',s:'One CRM. Every stage measured.',x:0,y:272,w:220,h:176,lx:54,lw:142,
  b:['Every lead, from every channel, into one CRM','A pipeline that moves each buyer stage by stage, AI on the routine','Live KPIs and a feedback loop that improves every room'],
  o:'One CRM running the whole sale, measured at every stage.',
  d:'The faster you reply to a lead, the more likely it becomes a buyer. We see where buyers stall, and fix it that week.'},
 {n:'07',g:'Engine',t:'Conversion',s:'Every lead nurtured to a booked showing.',x:220,y:272,w:220,h:176,lx:240,lw:176,
  b:['Appointment setting that books real showings','Fast, clear answers to every question, on every channel','Follow-ups and newsletters that keep the project first on the list'],
  o:'Every lead nurtured until your project is the obvious choice.',
  d:'A property buying decision can take 6–12 months. A lead today is a buyer next year, if someone keeps the conversation going.'},
 {n:'08',g:'Closing',t:'Showing',s:'Where the buyer decides.',x:440,y:272,w:220,h:176,lx:460,lw:176,
  b:['Sales reps who know the project inside out','Every objection and question handled with ease','A visit that feels right, from the gate to the table'],
  o:'The moment all the work before pays off.',
  d:'Everything before this room builds the stage. The showing is the performance. Property is an emotional purchase, and people buy from people they trust.'},
 {n:'09',g:'Closing',t:'Verification',s:'A buying decision backed by due diligence.',x:660,y:272,w:220,h:176,lx:680,lw:176,
  b:['Website, socials and AI answers that confirm what they saw','Every follow-up question answered fast, in writing','A due-diligence pack ready for their lawyer and family'],
  o:'A decision the buyer can back with their own due diligence.',
  d:'Property is one of the biggest purchases of a lifetime, so after the showing buyers check everything again: the site, the socials, their lawyer, and increasingly through AI. When it all holds up, the reservation needs no push.'},
 {n:'10',g:'',t:'Sale',s:'↻ Feeds back &amp; improves the system',x:880,y:272,w:176,h:176,lx:900,lw:136,sale:1,
  b:['Reservation and deposit','Contract signed','Every sale fed back into every room'],
  o:'Signature and cash, unit after unit, until the last one.',
  d:'Every sale tells us who bought, which channel brought them and what convinced them. That goes back into every room, so the next unit sells easier.'}
];
const px=v=>(v/1056*100).toFixed(3)+'%',py=v=>(v/518*100).toFixed(3)+'%';
const box=(x,y,w,h)=>`left:${px(x)};top:${py(y)};width:${px(w)};height:${py(h)}`;
const rooms=R.map((r,i)=>`<div class="t-lab${r.sale?' t-sale':''}" style="left:${px(r.lx)};top:${py(r.y+18)};width:${px(r.lw)}${r.sale?';height:'+py(140):''}">${r.sale?`<b>Sale</b><span>${r.s}</span>`:`<i>${r.n}</i><b>${r.t}</b><span>${r.s}</span>`}</div>`).join('')
 +R.map((r,i)=>`<button type="button" class="t-room${r.sale?' t-rs':''}" data-i="${i}" aria-label="${r.t}: show what we build" style="${box(r.x,r.y,r.w,r.h)}"><span class="t-rt">${r.sale?'':`<i>${r.n}</i>`}${r.t}</span></button>`).join('');
const panels=R.map((r,i)=>`<div class="t-dp" data-i="${i}"><div><small>${r.sale?'The last room':r.n+' · '+r.g}</small><h3>${r.t}${r.sale?sq:''}</h3></div><div><small>What we build</small><ul>${r.b.map(b=>`<li>${b}</li>`).join('')}</ul></div><div><small>What it gives you</small><p>${r.o}</p><p>${r.d}</p></div></div>`).join('');

const P=[['Sun Hills','49 duplex homes','ph-q01'],['K149 Lofts','46 lofts','ph-q06'],
 ['Gudeliai Homes','28 homes','ph-q04'],['K125 Lofts','29 lofts','ph-q07'],['Moon Houses','26 homes','ph-q03'],
 ['Maple Residence','36 apartments','ph-q05'],['Lake Homes','12 duplex homes','ph-q02'],['Old Town Attics','5 attic lofts','ph-q11'],
 ['Angel Lofts','5 lofts','ph-q12'],['Leiciai Courtyard','12 apartments','ph-q08'],['Gulbinai Homes','4 houses','ph-q10']];
const V=[['KM','Kestutis Malakauskas','Google review','“Negotiation-wise, Tomas is a wizard. He knows his stuff inside out – he’s like a walking encyclopedia of the real estate market.”'],
 ['MV','Marius Vitkauskas','Google review','“Tomas helped sell several properties. Everything was done very professionally and neatly.”'],
 ['MV','Milda Vibrantyte','Google review','“Tomas works with real dedication, advises on every question, shares genuinely useful insight and treats the client’s goal as his own. A true professional.”']];
const links=[['#method','The method'],['#projects','Projects'],['#about','About'],['#reviews','Reviews'],['#contact','Contact']];
const navA=links.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join('');

const PRE=app.dataset.pre==='1';
app.querySelectorAll('[data-t]').forEach(e=>{e.textContent=e.dataset.t;});
const SOCIAL={facebook:''};
if(!PRE){app.innerHTML=`
<div class="t-plan" data-art="4" data-css="position:absolute;left:50%;top:0;width:max(100%,68rem);height:auto;transform:translateX(-50%)"></div>
<header class="t-nav">
  <a class="t-logo" href="#top">THE LAST UNIT${sq}</a>
  <nav class="t-links" aria-label="Main">${navA}</nav>
  <div class="t-navr">
    <a class="t-pill t-dark" href="#analyse" data-path="sell">Analyse my project</a>
    <button type="button" class="t-burger" aria-label="Menu" aria-expanded="false" aria-controls="t-menu"><i></i><i></i><i></i></button>
  </div>
</header>
<div class="t-menu" id="t-menu">${navA}<a class="t-pill t-dark" href="#analyse" data-path="sell">Analyse my project</a></div>

<section class="t-hero" id="top">
  <h1 class="t-h t-h1">Built to sell, until<br class="t-mbr"> the last unit${sq}</h1>
  <p class="t-lead"><span class="t-s">We build and run everything that sells a development, <span class="t-dl">end to end: </span>from <span class="t-dl">empty </span>plot to signed contract.</span> <span class="t-s">One owner, accountable until sold out.</span></p>
  <div class="t-btns"><a class="t-pill t-dark" href="#analyse" data-path="sell">Analyse my project</a><a class="t-pill t-light t-hidem" href="#projects">Sold projects</a></div>
  <div class="t-stats"><i class="t-av ph-av"></i><span><b>Tomas Paulaitis</b><br>Founder</span><span><b>700+</b> units sold</span><span class="t-sd"><b>12</b> developments</span><span><b>12</b> years experience</span><span class="t-sd"><b>★ 5.0</b> 44 reviews</span></div>
  <div class="t-hby"><i class="t-av ph-av"></i><div><b>Tomas Paulaitis</b>, Founder · <b>700+</b> units sold in <b>12</b> years</div></div>
  <div class="t-hq"><p><b>“Great results. A fast project sale: 100 lofts.”</b></p></div>
  <a class="t-hrate" href="#reviews"><i>★★★★★</i> <b>5.0</b> on Google · Read all <span aria-hidden="true">→</span></a>
</section>

<section class="t-sec" id="method"><div class="t-w">
  <div class="t-head"><span class="t-chip">The Last Unit Method™</span>
    <h2 class="t-h t-h2">A sales system is only as strong as its weakest link.</h2>
    <p class="t-lead">You bring the project. We bring the system that sells it.</p></div>
  <div class="t-card t-mx">
    <div class="t-fp" data-art="1168" data-css="position:absolute;inset:0;width:100%;height:100%;overflow:visible" role="group" aria-label="The ten rooms of the method">
      <span class="t-grp" style="left:0;top:0">Foundation</span><span class="t-grp" style="left:${px(638)};top:0">Visibility</span>
      <span class="t-grp" style="left:0;top:${py(480)}">Engine</span><span class="t-grp" style="left:${px(444)};top:${py(480)}">Closing</span>
      ${rooms}
    </div>
    <div class="t-mplan"><div class="t-mpi" style="position: relative; width: 330px; height: 520px;"><svg width="330" height="520" viewBox="0 0 330 520" fill="none" role="img" aria-label="Floor plan: rooms 01 to 05 down the left wing, 06 to 09 down the right wing, ending in the Sale room in the corner" style="position: absolute; left: 0px; top: 0px; overflow: visible;"><defs><pattern id="pgm" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#EFECE7"></path></pattern></defs><rect width="330" height="520" fill="url(#pgm)"></rect><rect x="176" y="366" width="154" height="154" fill="#D4361F"></rect><path class="flow" d="M26 -6 V487 H158 V33 H202 V350" stroke="#86827B" stroke-width="2.5" stroke-dasharray="1 9" stroke-linecap="round"></path><path d="M195 344 L202 356 L209 344" stroke="#0B0B0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><g stroke="#0B0B0B" stroke-linecap="square"><path d="M140 0 V468 M140 506 V520 M176 0 V14 M176 52 V520 M0 104 H10 M46 104 H140 M0 208 H10 M46 208 H140 M0 312 H10 M46 312 H140 M0 416 H10 M46 416 H140 M176 92 H186 M222 92 H330 M176 183 H186 M222 183 H330 M176 274 H186 M222 274 H330 M176 366 H330" stroke-width="2.5"></path><path d="M0 0 H330 V520 H0 Z" stroke-width="5"></path></g></svg><div class="t-mhl" data-i="0" style="position: absolute; left: 3px; top: 3px; width: 134px; height: 98px; background: rgba(11, 11, 11, 0.06); box-shadow: rgb(11, 11, 11) 0px 0px 0px 3px inset; pointer-events: none;"></div><div class="t-mhl" data-i="1" style="position: absolute; left: 3px; top: 107px; width: 134px; height: 98px; background: rgba(11, 11, 11, 0.06); box-shadow: rgb(11, 11, 11) 0px 0px 0px 3px inset; pointer-events: none;"></div><div class="t-mhl" data-i="2" style="position: absolute; left: 3px; top: 211px; width: 134px; height: 98px; background: rgba(11, 11, 11, 0.06); box-shadow: rgb(11, 11, 11) 0px 0px 0px 3px inset; pointer-events: none;"></div><div class="t-mhl" data-i="3" style="position: absolute; left: 3px; top: 315px; width: 134px; height: 98px; background: rgba(11, 11, 11, 0.06); box-shadow: rgb(11, 11, 11) 0px 0px 0px 3px inset; pointer-events: none;"></div><div class="t-mhl" data-i="4" style="position: absolute; left: 3px; top: 419px; width: 134px; height: 98px; background: rgba(11, 11, 11, 0.06); box-shadow: rgb(11, 11, 11) 0px 0px 0px 3px inset; pointer-events: none;"></div><div class="t-mhl" data-i="5" style="position: absolute; left: 179px; top: 3px; width: 148px; height: 86px; background: rgba(11, 11, 11, 0.06); box-shadow: rgb(11, 11, 11) 0px 0px 0px 3px inset; pointer-events: none;"></div><div class="t-mhl" data-i="6" style="position: absolute; left: 179px; top: 95px; width: 148px; height: 86px; background: rgba(11, 11, 11, 0.06); box-shadow: rgb(11, 11, 11) 0px 0px 0px 3px inset; pointer-events: none;"></div><div class="t-mhl" data-i="7" style="position: absolute; left: 179px; top: 186px; width: 148px; height: 86px; background: rgba(11, 11, 11, 0.06); box-shadow: rgb(11, 11, 11) 0px 0px 0px 3px inset; pointer-events: none;"></div><div class="t-mhl" data-i="8" style="position: absolute; left: 179px; top: 277px; width: 148px; height: 86px; background: rgba(11, 11, 11, 0.06); box-shadow: rgb(11, 11, 11) 0px 0px 0px 3px inset; pointer-events: none;"></div><div class="t-mhl" data-i="9" style="position: absolute; left: 179px; top: 369px; width: 148px; height: 148px; background: transparent; box-shadow: rgb(11, 11, 11) 0px 0px 0px 3px inset; pointer-events: none;"></div><span style="position: absolute; left: 0px; top: -24px; font-size: 12px; font-weight: 700;">Foundation → Visibility</span><span style="position: absolute; left: 176px; top: -24px; font-size: 12px; font-weight: 700;">Engine → Closing</span><div style="position: absolute; left: 44px; top: 14px; width: 86px; display: flex; flex-direction: column; gap: 3px;"><span style="font-size: 11px; font-weight: 600; color: rgb(134, 130, 123);">01</span><span style="font-weight: 700; font-size: 15px; line-height: 1.15;">Feasibility</span></div><div style="position: absolute; left: 44px; top: 118px; width: 86px; display: flex; flex-direction: column; gap: 3px;"><span style="font-size: 11px; font-weight: 600; color: rgb(134, 130, 123);">02</span><span style="font-weight: 700; font-size: 15px; line-height: 1.15;">Product</span></div><div style="position: absolute; left: 44px; top: 222px; width: 86px; display: flex; flex-direction: column; gap: 3px;"><span style="font-size: 11px; font-weight: 600; color: rgb(134, 130, 123);">03</span><span style="font-weight: 700; font-size: 15px; line-height: 1.15;">Source of Truth</span></div><div style="position: absolute; left: 44px; top: 326px; width: 86px; display: flex; flex-direction: column; gap: 3px;"><span style="font-size: 11px; font-weight: 600; color: rgb(134, 130, 123);">04</span><span style="font-weight: 700; font-size: 15px; line-height: 1.15;">Presence</span></div><div style="position: absolute; left: 44px; top: 430px; width: 86px; display: flex; flex-direction: column; gap: 3px;"><span style="font-size: 11px; font-weight: 600; color: rgb(134, 130, 123);">05</span><span style="font-weight: 700; font-size: 15px; line-height: 1.15;">Demand</span></div><div style="position: absolute; left: 220px; top: 14px; width: 100px; display: flex; flex-direction: column; gap: 3px;"><span style="font-size: 11px; font-weight: 600; color: rgb(134, 130, 123);">06</span><span style="font-weight: 700; font-size: 15px; line-height: 1.15;">Operations</span></div><div style="position: absolute; left: 220px; top: 106px; width: 100px; display: flex; flex-direction: column; gap: 3px;"><span style="font-size: 11px; font-weight: 600; color: rgb(134, 130, 123);">07</span><span style="font-weight: 700; font-size: 15px; line-height: 1.15;">Conversion</span></div><div style="position: absolute; left: 220px; top: 197px; width: 100px; display: flex; flex-direction: column; gap: 3px;"><span style="font-size: 11px; font-weight: 600; color: rgb(134, 130, 123);">08</span><span style="font-weight: 700; font-size: 15px; line-height: 1.15;">Showing</span></div><div style="position: absolute; left: 220px; top: 288px; width: 100px; display: flex; flex-direction: column; gap: 3px;"><span style="font-size: 11px; font-weight: 600; color: rgb(134, 130, 123);">09</span><span style="font-weight: 700; font-size: 15px; line-height: 1.15;">Verification</span></div><div style="position: absolute; left: 192px; top: 422px; width: 122px; height: 84px; display: flex; flex-direction: column; justify-content: space-between;"><span style="font-weight: 900; font-size: 30px; letter-spacing: -0.02em;">Sale</span><span style="font-size: 11px; font-weight: 600; line-height: 1.3;">↻ Feeds back &amp; improves the system</span></div><button type="button" class="t-mk" data-i="0" aria-label="Feasibility: show what we build" style="position: absolute; left: 0px; top: 0px; width: 140px; height: 104px; z-index: 3;"></button><button type="button" class="t-mk" data-i="1" aria-label="Product: show what we build" style="position: absolute; left: 0px; top: 104px; width: 140px; height: 104px; z-index: 3;"></button><button type="button" class="t-mk" data-i="2" aria-label="Source of Truth: show what we build" style="position: absolute; left: 0px; top: 208px; width: 140px; height: 104px; z-index: 3;"></button><button type="button" class="t-mk" data-i="3" aria-label="Presence: show what we build" style="position: absolute; left: 0px; top: 312px; width: 140px; height: 104px; z-index: 3;"></button><button type="button" class="t-mk" data-i="4" aria-label="Demand: show what we build" style="position: absolute; left: 0px; top: 416px; width: 140px; height: 104px; z-index: 3;"></button><button type="button" class="t-mk" data-i="5" aria-label="Operations: show what we build" style="position: absolute; left: 176px; top: 0px; width: 154px; height: 92px; z-index: 3;"></button><button type="button" class="t-mk" data-i="6" aria-label="Conversion: show what we build" style="position: absolute; left: 176px; top: 92px; width: 154px; height: 92px; z-index: 3;"></button><button type="button" class="t-mk" data-i="7" aria-label="Showing: show what we build" style="position: absolute; left: 176px; top: 183px; width: 154px; height: 92px; z-index: 3;"></button><button type="button" class="t-mk" data-i="8" aria-label="Verification: show what we build" style="position: absolute; left: 176px; top: 274px; width: 154px; height: 92px; z-index: 3;"></button><button type="button" class="t-mk" data-i="9" aria-label="Sale: show what we build" style="position: absolute; left: 176px; top: 366px; width: 154px; height: 154px; z-index: 3;"></button></div></div>
    <div class="t-bar"><span>Tap a room to see what we build there</span>
      <div class="t-step"><button type="button" aria-label="Previous room">‹</button><output aria-live="polite">01 / 10</output><button type="button" aria-label="Next room">›</button></div></div>
    <div class="t-dps">${panels}</div>
  </div>
  <div class="t-band"><div><h3 class="t-h t-h3">Where does your project stand?</h3><p>We go through your project with our method and send your Project Review within 24 hours: what already works and what to improve first.</p></div>
    <div><a class="t-pill t-beige" style="color:#0B0B0B" href="#analyse" data-path="sell">Analyse my project →</a></div></div>
</div></section>

<section class="t-sec" id="about"><div class="t-w t-who">
  <div class="t-img ph-who"><img src="img/who.webp" alt="Tomas Paulaitis, founder of The Last Unit" loading="lazy" decoding="async"></div>
  <div><span class="t-kick">Who we are</span>
    <h2 class="t-h t-h2">Named after the only finish line we count${sq}</h2>
    <p class="t-lead">I’ve sold 700+ units face to face, and built the digital machine that brings buyers to the table. A project is done when the last unit sells. So I put everything I know into a framework built to get it there.</p>
    <div class="t-sign"><b>Tomas Paulaitis</b><span>Founder, The Last Unit</span></div>
    <div class="t-nums"><div><b>700+</b><span>units sold, in developments and resales</span></div><div><b>12</b><span>years of experience</span></div><div><b>12/12</b><span>projects sold out, start to finish</span></div></div>
  </div>
</div></section>

<section class="t-sec t-awsec" id="awards"><div class="t-w">
  <ul class="t-aw"><li><svg viewBox="0 0 22 44" aria-hidden="true" fill="currentColor"><ellipse cx="16.5" cy="36.7" rx="2.3" ry="5.4" transform="rotate(-108 16.5 36.7)"/><ellipse cx="10.3" cy="30.5" rx="2.3" ry="5.4" transform="rotate(-78 10.3 30.5)"/><ellipse cx="8.0" cy="22.0" rx="2.3" ry="5.4" transform="rotate(-48 8.0 22.0)"/><ellipse cx="10.3" cy="13.5" rx="2.3" ry="5.4" transform="rotate(-18 10.3 13.5)"/><ellipse cx="16.5" cy="7.3" rx="2.3" ry="5.4" transform="rotate(12 16.5 7.3)"/></svg><div><b>#1 broker</b><span>Capital network, Aug 2022</span></div><svg viewBox="0 0 22 44" aria-hidden="true" fill="currentColor"><ellipse cx="16.5" cy="36.7" rx="2.3" ry="5.4" transform="rotate(-108 16.5 36.7)"/><ellipse cx="10.3" cy="30.5" rx="2.3" ry="5.4" transform="rotate(-78 10.3 30.5)"/><ellipse cx="8.0" cy="22.0" rx="2.3" ry="5.4" transform="rotate(-48 8.0 22.0)"/><ellipse cx="10.3" cy="13.5" rx="2.3" ry="5.4" transform="rotate(-18 10.3 13.5)"/><ellipse cx="16.5" cy="7.3" rx="2.3" ry="5.4" transform="rotate(12 16.5 7.3)"/></svg></li><li><svg viewBox="0 0 22 44" aria-hidden="true" fill="currentColor"><ellipse cx="16.5" cy="36.7" rx="2.3" ry="5.4" transform="rotate(-108 16.5 36.7)"/><ellipse cx="10.3" cy="30.5" rx="2.3" ry="5.4" transform="rotate(-78 10.3 30.5)"/><ellipse cx="8.0" cy="22.0" rx="2.3" ry="5.4" transform="rotate(-48 8.0 22.0)"/><ellipse cx="10.3" cy="13.5" rx="2.3" ry="5.4" transform="rotate(-18 10.3 13.5)"/><ellipse cx="16.5" cy="7.3" rx="2.3" ry="5.4" transform="rotate(12 16.5 7.3)"/></svg><div><b>#2 Broker of the Year</b><span>Capital Team, 2020</span></div><svg viewBox="0 0 22 44" aria-hidden="true" fill="currentColor"><ellipse cx="16.5" cy="36.7" rx="2.3" ry="5.4" transform="rotate(-108 16.5 36.7)"/><ellipse cx="10.3" cy="30.5" rx="2.3" ry="5.4" transform="rotate(-78 10.3 30.5)"/><ellipse cx="8.0" cy="22.0" rx="2.3" ry="5.4" transform="rotate(-48 8.0 22.0)"/><ellipse cx="10.3" cy="13.5" rx="2.3" ry="5.4" transform="rotate(-18 10.3 13.5)"/><ellipse cx="16.5" cy="7.3" rx="2.3" ry="5.4" transform="rotate(12 16.5 7.3)"/></svg></li><li><svg viewBox="0 0 22 44" aria-hidden="true" fill="currentColor"><ellipse cx="16.5" cy="36.7" rx="2.3" ry="5.4" transform="rotate(-108 16.5 36.7)"/><ellipse cx="10.3" cy="30.5" rx="2.3" ry="5.4" transform="rotate(-78 10.3 30.5)"/><ellipse cx="8.0" cy="22.0" rx="2.3" ry="5.4" transform="rotate(-48 8.0 22.0)"/><ellipse cx="10.3" cy="13.5" rx="2.3" ry="5.4" transform="rotate(-18 10.3 13.5)"/><ellipse cx="16.5" cy="7.3" rx="2.3" ry="5.4" transform="rotate(12 16.5 7.3)"/></svg><div><b>Legendary Club</b><span>2020 and 2021</span></div><svg viewBox="0 0 22 44" aria-hidden="true" fill="currentColor"><ellipse cx="16.5" cy="36.7" rx="2.3" ry="5.4" transform="rotate(-108 16.5 36.7)"/><ellipse cx="10.3" cy="30.5" rx="2.3" ry="5.4" transform="rotate(-78 10.3 30.5)"/><ellipse cx="8.0" cy="22.0" rx="2.3" ry="5.4" transform="rotate(-48 8.0 22.0)"/><ellipse cx="10.3" cy="13.5" rx="2.3" ry="5.4" transform="rotate(-18 10.3 13.5)"/><ellipse cx="16.5" cy="7.3" rx="2.3" ry="5.4" transform="rotate(12 16.5 7.3)"/></svg></li><li><svg viewBox="0 0 22 44" aria-hidden="true" fill="currentColor"><ellipse cx="16.5" cy="36.7" rx="2.3" ry="5.4" transform="rotate(-108 16.5 36.7)"/><ellipse cx="10.3" cy="30.5" rx="2.3" ry="5.4" transform="rotate(-78 10.3 30.5)"/><ellipse cx="8.0" cy="22.0" rx="2.3" ry="5.4" transform="rotate(-48 8.0 22.0)"/><ellipse cx="10.3" cy="13.5" rx="2.3" ry="5.4" transform="rotate(-18 10.3 13.5)"/><ellipse cx="16.5" cy="7.3" rx="2.3" ry="5.4" transform="rotate(12 16.5 7.3)"/></svg><div><b>Platinum Club</b><span>2022</span></div><svg viewBox="0 0 22 44" aria-hidden="true" fill="currentColor"><ellipse cx="16.5" cy="36.7" rx="2.3" ry="5.4" transform="rotate(-108 16.5 36.7)"/><ellipse cx="10.3" cy="30.5" rx="2.3" ry="5.4" transform="rotate(-78 10.3 30.5)"/><ellipse cx="8.0" cy="22.0" rx="2.3" ry="5.4" transform="rotate(-48 8.0 22.0)"/><ellipse cx="10.3" cy="13.5" rx="2.3" ry="5.4" transform="rotate(-18 10.3 13.5)"/><ellipse cx="16.5" cy="7.3" rx="2.3" ry="5.4" transform="rotate(12 16.5 7.3)"/></svg></li></ul>
  <p class="t-awcap" style="margin:1.25rem 0 0;font-style:italic">Top-level achievements earned by our founder while selling developments under the Capital brokerage.</p>
</div></section>

<section class="t-gaia" id="flagship"><div class="t-w">
  <div>
    <h2 class="t-h">City Lofts</h2>
    <p>100 lofts, and we ran everything: marketing, website, showings, operations and CRM, until the whole project was sold.</p>
    <div class="t-prog"><div><b>100 of 100 sold</b><span>sold out</span></div><span class="t-meter" role="img" aria-label="100 of 100 sold"><i style="width:100%"></i><em></em></span></div>
  </div>
  <div class="t-img ph-loft"><img src="img/loft.webp" alt="City Lofts, a 100-loft development sold out to the last unit" loading="lazy" decoding="async"></div>
</div></section>

<section class="t-sec" id="projects"><div class="t-w">
  <div class="t-row"><h2 class="t-h t-h2">Sold to the last unit${sq}</h2><div class="t-pnav"><button type="button" aria-label="Previous projects">‹</button><button type="button" aria-label="Next projects">›</button></div></div>
  <p class="t-pnote"><b>352 homes across 12 developments</b>, every one sold out. The rest of the 700+ were resale homes, sold one by one.</p>
  <div class="t-proj" aria-label="Sold projects">${P.map(p=>`<article><div class="t-img ${p[2]}"><img src="img/p${p[2].slice(-2)}.webp" alt="${p[0]}: ${p[1].toLowerCase()}, sold out" loading="lazy" decoding="async"></div><div><h3>${p[0]}</h3><p>${p[1]} · sold out</p><span class="t-meter"><i></i></span></div></article>`).join('')}</div>
</div></section>

<section class="t-sec" id="start"><div class="t-w">
  <div class="t-row"><h2 class="t-h t-h2" style="max-width:48rem">Where we start depends on where you are.</h2><span class="t-kick">Every engagement starts with a full audit.</span></div>
  <div class="t-two">
    <div class="t-card t-door"><div class="t-art" data-art="1524" data-css="position:absolute;inset:0;width:100%;height:100%"></div>
      <div><span class="t-kick">Planning a project</span><h3 class="t-h t-h3">Build the system before the first brick.</h3><a class="t-pill t-dark" href="#analyse" data-path="plan">Start with feasibility</a></div></div>
    <div class="t-card t-door"><div class="t-art" data-art="1573" data-css="position:absolute;inset:0;width:100%;height:100%"></div>
      <div><span class="t-kick">Already selling</span><h3 class="t-h t-h3">Find where buyers stall. Improve the whole system.</h3><a class="t-pill t-dark" href="#analyse" data-path="sell">Analyse my project</a></div></div>
  </div>
  <div class="t-ace"><h3>Every engagement runs on ACE.</h3><p>Assess the situation first, choose the right path, then execute. Whichever door you come in through.</p>
    <ol><li><h4><b aria-hidden="true">A</b> Assess</h4><p>Every stakeholder, every part, every number. We see the whole situation before anything changes.</p></li><li class="t-arr" aria-hidden="true">→</li>
      <li><h4><b aria-hidden="true">C</b> Choose</h4><p>The right path for your project: what to build first, and in what order.</p></li><li class="t-arr" aria-hidden="true">→</li>
      <li class="t-dark"><h4><b aria-hidden="true">E</b> Execute</h4><p>Built, connected and measured, all the way to the deposit.</p></li></ol></div>
</div></section>

<section class="t-sec" id="reviews"><div class="t-w">
  <div class="t-row"><h2 class="t-h t-h2">What clients say.</h2>
    <a class="t-gbadge" href="https://maps.app.goo.gl/iYFMU8v8U5wKYY7L6" target="_blank" rel="noopener"><b>5.0</b><span><span class="t-stars" style="color:#0B0B0B">★★★★★</span>44 Google reviews · Read all →</span></a></div>
  <div class="t-feat ph-loft"><i class="t-featimg ph-loft" aria-hidden="true"></i><div><span class="t-stars">★★★★★</span>
    <blockquote>“Great results. A fast project sale: 100 lofts.”</blockquote>
    <p>We were selling a loft project in Kaunas. Tomas proved himself a professional, a quick decision-maker and a great real estate expert. I recommend him!</p>
    <div class="t-by"><i>MB</i><div><b>Mindaugas Braziunas</b><span>Partner, City Lofts</span></div></div></div></div>
  <div class="t-revs">${V.map(v=>`<article class="t-card"><span class="t-stars">★★★★★</span><p>${v[3]}</p><div class="t-by"><i>${v[0]}</i><div><b>${v[1]}</b><span>${v[2]}</span></div></div></article>`).join('')}</div>
</div></section>

<section class="t-end" id="analyse">
  <div class="t-plan t-low" data-art="4" data-css="position:absolute;left:50%;top:0;width:max(100%,68rem);height:auto;transform:translateX(-50%)"></div>
  <div class="t-w"><div class="t-card t-form">
    <div><span class="t-chip">Project Review in 24 hours</span>
      <h2 class="t-h t-h2">Let’s build a system that sells until the last unit${sq}</h2>
      <p class="t-lead t-intro">A few short questions follow. Within 24 hours you get your Project Review: what already works, what to improve first, and a personal note from the founder.</p></div>
    <form class="t-box" novalidate>
      <div class="t-tabs" role="tablist" aria-label="Where is your project"><button type="button" role="tab" id="t-tab-sell" aria-controls="t-panel" data-path="sell" aria-selected="true">Already selling</button><button type="button" role="tab" id="t-tab-plan" aria-controls="t-panel" data-path="plan" aria-selected="false">Planning a project</button></div>
      <label id="t-panel" role="tabpanel"><span class="t-q">Your project’s website</span><input name="q" type="text" placeholder="yourproject.com" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="200"></label>
      <input class="t-hp" type="text" name="company_site" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="button" class="t-nosite" aria-pressed="false">No website yet</button>
      <small class="t-err" role="alert"></small>
      <button type="submit" class="t-pill t-dark">Start the analysis →</button>
      <div class="t-qs"></div>
      <div class="t-done"></div>
    </form>
  </div></div>
</section>

<footer class="t-foot" id="contact"><div class="t-w">
  <div class="t-cols">
    <div><h4>Contact</h4><a class="t-big" href="mailto:hello@thelastunit.com">hello@thelastunit.com</a><a href="https://wa.me/37063887839" target="_blank" rel="noopener">WhatsApp · +370 638 87839</a><span class="t-dim" style="display:inline-flex;flex-direction:row-reverse;align-items:center;gap:.5rem;margin-top:.25rem"><svg viewBox="0 0 27 18" width="27" height="18" role="img" aria-label="European Union" style="border-radius:2px;flex:none"><rect width="27" height="18" fill="#003399"/><defs><path id="t-eus" fill="#FFCC00" d="M0-1 .22-.31 .95-.31 .36.12 .59.81 0 .38-.59.81-.36.12-.95-.31-.22-.31Z"/></defs><use href="#t-eus" x="13.5" y="3"/><use href="#t-eus" x="16.5" y="3.8"/><use href="#t-eus" x="18.7" y="6"/><use href="#t-eus" x="19.5" y="9"/><use href="#t-eus" x="18.7" y="12"/><use href="#t-eus" x="16.5" y="14.2"/><use href="#t-eus" x="13.5" y="15"/><use href="#t-eus" x="10.5" y="14.2"/><use href="#t-eus" x="8.3" y="12"/><use href="#t-eus" x="7.5" y="9"/><use href="#t-eus" x="8.3" y="6"/><use href="#t-eus" x="10.5" y="3.8"/></svg>Based in Lithuania, EU</span><span class="t-dim">Working with developers worldwide</span></div>
    <div><h4>Site</h4>${links.slice(0,4).map(l=>`<a href="${l[0]}">${l[1]}</a>`).join('')}<a href="#analyse" data-path="sell">Analyse my project</a></div>
    <div><h4>Follow</h4><div data-art="2901"></div></div>
    <div><h4>Reviews</h4><span class="t-h" style="font-size:2.25rem">5.0 ★</span><span class="t-dim">From 44 Google reviews</span><a href="https://maps.app.goo.gl/iYFMU8v8U5wKYY7L6" target="_blank" rel="noopener" style="text-decoration:underline">Read them on Google →</a></div>
  </div>
  <span class="t-word">THE LAST UNIT${sq}</span>
  <div class="t-legal"><span>© 2026 The Last Unit</span><span><a href="privacy.html" data-legal="privacy">Privacy</a><a href="terms.html" data-legal="terms">Terms</a><a href="cookies.html" data-legal="cookies">Cookies</a></span></div>
</div></footer>
<dialog class="t-dlg" id="t-legal" aria-labelledby="t-legal-h"><div class="t-dlgin"><button type="button" class="t-dlgx" aria-label="Close">×</button><div class="t-dlgbody"></div></div></dialog>`;

/* reuse drawings from the original design */
app.querySelectorAll('[data-art]').forEach(slot=>{
  const n=old&&old.content&&old.content.querySelector('[data-dc-tpl="'+slot.dataset.art+'"]');
  if(!n){if(slot.classList.contains('t-fp'))slot.classList.add('t-noart');return;}
  const c=n.cloneNode(true);
  if(slot.dataset.css){c.removeAttribute('width');c.removeAttribute('height');c.style.cssText=slot.dataset.css;}
  c.setAttribute('aria-hidden','true');c.removeAttribute('role');c.removeAttribute('aria-label');
  slot.insertBefore(c,slot.firstChild);
});
}
/* endless carousel: the page holds one set of project cards; two hidden copies are added here */
{const pr=app.querySelector('.t-proj');if(pr&&!pr.querySelector('[data-clone]')){const set=[...pr.children];
  const tpl=document.createElement('template');tpl.innerHTML=set.map(a=>a.outerHTML).join('').replace(/<article/g,'<article aria-hidden="true" data-clone').replace(/ src="/g,' data-src="').replace(/ alt="[^"]*"/g,' alt=""');
  const copy=()=>document.importNode(tpl.content,true);
  pr.prepend(copy());pr.append(copy());
  const fill=()=>pr.querySelectorAll('img[data-src]').forEach(im=>{im.src=im.dataset.src;im.removeAttribute('data-src');});
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){fill();io.disconnect();}},{rootMargin:'800px 0px'});io.observe(pr);}else fill();}}
/* footer socials: LinkedIn live, Facebook hidden until its link is set */
app.querySelectorAll('.t-foot a[aria-label]').forEach(a=>{const l=a.getAttribute('aria-label');if(l==='LinkedIn'){a.href='https://www.linkedin.com/in/tomaspaulaitis';a.target='_blank';a.rel='noopener';}else if(!SOCIAL[l.toLowerCase()]){a.remove();}});


/* photos load when they come near the screen */
{const lz=[...app.querySelectorAll('.t-feat,.t-featimg')];
 if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}}),{rootMargin:'600px 600px'});lz.forEach(e=>io.observe(e));}
 else lz.forEach(e=>e.classList.add('in'));}

/* legal pages, opened in a dialog from the footer and the form */
const LEGAL={
privacy:`<h2 id="t-legal-h">Privacy policy</h2><p class="t-upd">Last updated: December 2026</p>
<h3>Who we are</h3><p>The Last Unit is run by MB “Ntopas”, company code 305295365, registered address V. Nagevičiaus g. 3, LT-08237 Vilnius, Lithuania (EU). We decide how the personal data you share on this site is used. Contact us at <a href="mailto:hello@thelastunit.com">hello@thelastunit.com</a>.</p>
<h3>What we collect</h3><ul><li>What you enter in the analysis form: your name, email, phone, your project’s website or name and location, your answers and any note.</li><li>Emails and messages you send us.</li><li>Basic technical data our hosting provider logs for security, such as IP address and browser type.</li></ul>
<h3>Why we use it</h3><p>To prepare your project analysis, send it to you and talk to you about it. This is a step you ask us to take before any agreement (GDPR Art. 6(1)(b)), and in our legitimate interest in answering business enquiries (Art. 6(1)(f)). We don’t add you to newsletters or marketing lists without your separate consent, and we never sell your data.</p>
<h3>Who sees it</h3><p>Only our team and the service providers that help us run the site and our email, such as hosting, form delivery and email services. They process your data only on our instructions. Where a provider works outside the EU, transfers are covered by the European Commission’s Standard Contractual Clauses or an equivalent safeguard.</p>
<h3>How long we keep it</h3><p>Enquiries are kept for up to 24 months after our last contact. If we start working together, we keep what the contract and the law require, then delete it.</p>
<h3>Your rights</h3><p>You can ask to see, correct or delete your data, to restrict or object to its use, or to receive it in a portable format. Write to <a href="mailto:hello@thelastunit.com">hello@thelastunit.com</a> and we’ll answer within one month. You can also complain to the State Data Protection Inspectorate of Lithuania or the data protection authority where you live.</p>`,
terms:`<h2 id="t-legal-h">Terms of use</h2><p class="t-upd">Last updated: December 2026</p>
<h3>About this site</h3><p>This site is run by MB “Ntopas” (company code 305295365, V. Nagevičiaus g. 3, LT-08237 Vilnius, Lithuania), trading as The Last Unit. By using it, you accept these terms.</p>
<h3>Information only</h3><p>Everything on this site is general information about our services. It isn’t an offer, or legal, tax or investment advice. Results from past projects show what we have done; they don’t guarantee the same result for another project.</p>
<h3>The Project Review</h3><p>The Project Review is free and creates no obligation for you or for us. Any work together starts only with a separate written agreement.</p>
<h3>Content and images</h3><p>The text, design and brand on this site belong to The Last Unit. Project photos and renders belong to their owners and are shown with permission. Please don’t copy them without asking.</p>
<h3>Liability</h3><p>We keep this site accurate and available, but we can’t promise it is free of errors or always online. To the extent the law allows, we aren’t liable for losses from using it.</p>
<h3>Law</h3><p>These terms are governed by the laws of the Republic of Lithuania. Questions: <a href="mailto:hello@thelastunit.com">hello@thelastunit.com</a>.</p>`,
cookies:`<h2 id="t-legal-h">Cookies</h2><p class="t-upd">Last updated: December 2026</p>
<h3>No tracking cookies</h3><p>This site doesn’t use cookies for analytics, advertising or tracking, and it works fully without them. That’s why you don’t see a cookie banner.</p>
<h3>Third-party content</h3><p>Fonts and images are served from our own site, so nothing is loaded from third parties as you browse. Links to LinkedIn or Google take you to their sites, where their own cookie rules apply.</p>
<h3>If this changes</h3><p>If we add analytics or similar tools, we’ll ask for your consent first and update this page.</p>`};
const dlg=app.querySelector('#t-legal'),dlgBody=dlg.querySelector('.t-dlgbody');let dlgBack=null;
function openLegal(k){if(!LEGAL[k])return;dlgBody.innerHTML=LEGAL[k];dlgBack=document.activeElement;
  if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');document.body.classList.add('t-lock');dlg.querySelector('.t-dlgin').scrollTop=0;}
function closeLegal(){if(dlg.close)dlg.close();else dlg.removeAttribute('open');}
dlg.addEventListener('close',()=>{document.body.classList.remove('t-lock');if(dlgBack&&dlgBack.focus)dlgBack.focus({preventScroll:true});});
dlg.querySelector('.t-dlgx').addEventListener('click',closeLegal);
dlg.addEventListener('click',e=>{if(e.target===dlg)closeLegal();});
app.addEventListener('click',e=>{const a=e.target.closest('[data-legal]');if(!a)return;e.preventDefault();e.stopPropagation();openLegal(a.dataset.legal);},true);

/* method explorer */
const fp=app.querySelector('.t-fp'),btns=[...fp.querySelectorAll('.t-room')],dps=[...app.querySelectorAll('.t-dp')],out=app.querySelector('.t-step output');
let sel=0,timer=null;
function pick(i){clearTimeout(timer);sel=(i+10)%10;btns.forEach((b,k)=>{b.classList.toggle('on',k===sel);b.setAttribute('aria-pressed',k===sel)});dps.forEach((d,k)=>d.classList.toggle('on',k===sel));mhl.forEach((h,k)=>h.classList.toggle('on',k===sel));out.textContent=sel===9?'Sale':R[sel].n+' / 10';}
const canHover=matchMedia('(hover:hover)').matches;
const bar=app.querySelector('.t-bar');
function reveal(){const d=dps[sel].getBoundingClientRect(),vh=innerHeight;if(d.top>=70&&d.bottom<=vh-16)return;
  const y=bar.getBoundingClientRect().top+scrollY-16;window.scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});}
btns.forEach((b,i)=>{b.addEventListener('click',()=>{pick(i);if(!canHover)reveal();});
  if(canHover){b.addEventListener('mouseenter',()=>{clearTimeout(timer);timer=setTimeout(()=>pick(i),260)});b.addEventListener('mouseleave',()=>clearTimeout(timer));}});
const mks=[...app.querySelectorAll('.t-mk')],mhl=[...app.querySelectorAll('.t-mhl')];
mks.forEach(b=>b.addEventListener('click',()=>{pick(+b.dataset.i);reveal();}));
const mpi=app.querySelector('.t-mpi'),mpl=app.querySelector('.t-mplan');
function fitPlan(){if(!mpl.offsetWidth)return;const s=Math.min(1.2,mpl.clientWidth/330);mpi.style.transform='scale('+s+')';mpl.style.height=(520+28)*s+'px';}
fitPlan();addEventListener('resize',fitPlan);
const st=app.querySelectorAll('.t-step button');st[0].addEventListener('click',()=>pick(sel-1));st[1].addEventListener('click',()=>pick(sel+1));
if(canHover)app.querySelector('.t-bar>span').textContent='Hover or click a room to see what we build there';
pick(0);

/* projects carousel: endless loop (three copies, jump back to the middle copy when an end is reached) */
{const pr=app.querySelector('.t-proj'),pb=app.querySelectorAll('.t-pnav button'),N=P.length,arts=()=>pr.querySelectorAll('article');
 const setW=()=>{const a=arts();return a[N].offsetLeft-a[0].offsetLeft;};
 const stepW=()=>{const a=arts();return a[1].offsetLeft-a[0].offsetLeft;};
 let ready=false,t=null;
 function toMiddle(){const a=arts();pr.style.scrollSnapType='none';pr.scrollLeft=a[N].offsetLeft-a[0].offsetLeft;void pr.offsetWidth;pr.style.scrollSnapType='';ready=true;}
 function wrap(){const w=setW(),x=pr.scrollLeft;let d=0;
   if(x<w*0.5)d=w;else if(x>w*1.5)d=-w;
   if(d){pr.style.scrollSnapType='none';pr.scrollLeft=x+d;void pr.offsetWidth;pr.style.scrollSnapType='';}}
 pr.addEventListener('scroll',()=>{if(!ready)return;clearTimeout(t);t=setTimeout(wrap,140);},{passive:true});
 const go=dir=>{wrap();pr.scrollBy({left:dir*stepW(),behavior:'smooth'});};
 pb[0].addEventListener('click',()=>go(-1));pb[1].addEventListener('click',()=>go(1));
 let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;toMiddle();}});
 if(document.readyState==='complete')toMiddle();else addEventListener('load',toMiddle);requestAnimationFrame(toMiddle);}

/* mobile menu */
const burger=app.querySelector('.t-burger'),menu=app.querySelector('.t-menu');
function setMenu(on){menu.classList.toggle('on',on);burger.setAttribute('aria-expanded',on);document.body.classList.toggle('t-lock',on);}
burger.addEventListener('click',()=>setMenu(!menu.classList.contains('on')));
menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);
  if(e.key==='Tab'&&menu.classList.contains('on')){const f=[burger,...menu.querySelectorAll('a')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();}});
{const mq=matchMedia('(min-width:861px)'),f=e=>{if(e.matches)setMenu(false)};if(mq.addEventListener)mq.addEventListener('change',f);else if(mq.addListener)mq.addListener(f);}

/* nav: hide on scroll down, show on scroll up */
const navEl=app.querySelector('.t-nav');let lastY=window.scrollY;
window.addEventListener('scroll',()=>{const y=window.scrollY,d=y-lastY;if(Math.abs(d)<8)return;
  navEl.classList.toggle('t-hide',d>0&&y>160&&!menu.classList.contains('on'));lastY=y;},{passive:true});
navEl.addEventListener('focusin',()=>navEl.classList.remove('t-hide'));

/* in-page links: scroll without changing the address */
app.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();
  if(a.dataset.path)setPath(a.dataset.path);
  const t=document.getElementById(a.getAttribute('href').slice(1));
  if(t)t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});});

/* analysis form: first field, then 8 questions per path, then contact details (front end only, nothing is sent) */
const form=app.querySelector('.t-box'),tabs=[...form.querySelectorAll('[role=tab]')],inp=form.querySelector('input'),q=form.querySelector('.t-q'),err=form.querySelector('.t-err'),intro=app.querySelector('.t-intro');
const PATHS={sell:['Your project’s website','yourproject.com','Add your project’s website to start.'],nosite:['Project name and where it is','Project name, city, country','Add the project name and where it is to start.'],plan:['Where is the project?','City, country','Tell us where the project is to start.']};
const nosite=form.querySelector('.t-nosite');let noweb=false;
const P0=()=>PATHS[path==='sell'&&noweb?'nosite':path];
function setNoweb(on){noweb=on;nosite.setAttribute('aria-pressed',on);nosite.textContent=on?'I have a website':'No website yet';const L=P0();q.textContent=L[0];inp.placeholder=L[1];inp.value='';err.textContent='';inp.classList.remove('t-bad');if(matchMedia('(hover:hover)').matches)inp.focus();}
nosite.addEventListener('click',()=>setNoweb(!noweb));
const TAIL=" A few short questions follow. Within 24 hours you get your Project Review: what already works, what to improve first, and a personal note from the founder.";
const INTRO={sell:"Start with your project’s website."+TAIL,plan:"Still planning? Start with the basics: where the project is and what you want to build."+TAIL};
const QS={
 sell:[
  {q:'How many units are in the project, and how many are sold?',f:['Total units','Sold so far']},
  {q:'When did sales start?',o:['Less than 3 months ago','3 to 12 months ago','1 to 2 years ago','More than 2 years ago']},
  {q:'Where do most of your leads come from today?',m:1,o:['Social media','Google','Listing portals','Brokers','Referrals','Not sure']},
  {q:'Where do leads go when they come in?',o:['Into a CRM','Into a spreadsheet','They stay in chats or the inbox','They are not tracked']},
  {q:'How fast does a new lead get a first reply?',o:['Within minutes','The same day','The next day or later','Not sure']},
  {q:'Who runs the showings?',m:1,o:['Our own sales team','Outside brokers','The founders','No showings yet']},
  {q:'Which part of the sale is hardest right now?',o:['Getting new leads','Turning leads into showings','Turning showings into sales','Not sure']}],
 plan:[
  {q:'What are you planning to build?',o:['Apartments','Villas or houses','Lofts or a conversion','A mix']},
  {q:'Roughly how many units?',f:['Planned units']},
  {q:'What stage is the project at?',o:['Still an idea','Land secured','Design in progress','Permits in place']},
  {q:'Who do you expect to buy?',m:1,o:['Local buyers who will live there','Local investors','Buyers from abroad','Not sure yet']},
  {q:'When do you plan to start selling?',o:['Within 3 months','In 3 to 12 months','Later than that','Not decided']},
  {q:'Once sales start, how fast would you ideally sell out?',o:['Within 6 months','Within 12 months','Within 18 months','Within 24 months','Longer than that','Not sure yet']},
  {q:'What do you already have for sales?',m:1,o:['Brand and name','Website','Sales team','CRM','Nothing yet']}]};
const qs=form.querySelector('.t-qs'),done=form.querySelector('.t-done');
let path='sell',step=0,ans=[],who={name:'',email:'',phone:'',note:''};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const first={sell:'',plan:''};
function setPath(p){first[path]=inp.value;inp.value=first[p];path=p;tabs.forEach(t=>t.setAttribute('aria-selected',t.dataset.path===p));nosite.style.visibility=p==='sell'?'':'hidden';const L=PATHS[p==='sell'&&noweb?'nosite':p];q.textContent=L[0];inp.placeholder=L[1];err.textContent='';inp.classList.remove('t-bad');form.classList.remove('done','asking');step=0;ans=[];}
function showQ(){const L=QS[path],n=L.length;let h;
  if(step<n){const c=L[step],a=ans[step]||[];
    h=`<div class="t-qtop"><span>Question ${step+1} of ${n}</span><span class="t-qbar"><i style="width:${(step+1)/n*100}%"></i></span></div><h3>${c.q}</h3>`+
      (c.f?`<div class="t-qnums">${c.f.map((f,i)=>`<label>${f}<input type="number" min="0" inputmode="numeric" data-k="${i}" value="${a[i]!=null?esc(a[i]):''}"></label>`).join('')}</div>`
          :`<div class="t-opts">${c.o.map(o=>`<button type="button" class="t-opt" aria-pressed="${a.includes(o)}">${o}</button>`).join('')}</div>${c.m?'<small class="t-hint">Pick all that apply</small>':''}`);
  }else{
    h=`<div class="t-qtop"><span>Last step</span><span class="t-qbar"><i style="width:100%"></i></span></div><h3>Where should we send your Project Review?</h3>
      <div class="t-qnums t-qwho"><label>Your name<input type="text" data-w="name" autocomplete="name" maxlength="80" value="${esc(who.name)}"></label><label>Email<input type="email" data-w="email" autocomplete="email" maxlength="120" placeholder="you@company.com" value="${esc(who.email)}"></label><label>Phone, for calls or messages<input type="tel" data-w="phone" autocomplete="tel" maxlength="24" placeholder="+370 600 00000" value="${esc(who.phone)}"></label><label>Note (optional)<input type="text" data-w="note" maxlength="300" placeholder="Anything we should know" value="${esc(who.note)}"></label></div>`;
  }
  qs.innerHTML=h+`<small class="t-err" role="alert"></small>${step<n?'':'<p class="t-consent">By sending, you agree that we use these details to prepare your Project Review and contact you about it. See our <a href="privacy.html" data-legal="privacy">privacy policy</a>.</p>'}<div class="t-qnav"><button type="button" class="t-pill t-light" data-go="-1">← Back</button><button type="button" class="t-pill t-dark" data-go="1">${step<n?'Next →':'Send my answers →'}</button></div>`;
  const f=qs.querySelector('input');if(f&&matchMedia('(hover:hover)').matches)f.focus({preventScroll:true});
  const r=form.getBoundingClientRect();if(r.top<88)window.scrollBy({top:r.top-104,behavior:'smooth'});}
function fail(m){qs.querySelector('.t-err').textContent=m;return false;}
const okMail=v=>/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(v)&&!v.includes('..'),okTel=v=>{const d=v.replace(/\D/g,'');return /^\+?[\d\s().-]+$/.test(v)&&d.length>=7&&d.length<=15;};
function bad(k,m){const i=qs.querySelector('[data-w="'+k+'"]');if(i){i.classList.add('t-bad');i.focus();}return fail(m);}
qs.addEventListener('input',e=>{if(e.target.matches('[data-w]')){e.target.classList.remove('t-bad');qs.querySelector('.t-err').textContent='';}});
qs.addEventListener('focusout',e=>{const i=e.target,k=i.dataset&&i.dataset.w,v=i.value&&i.value.trim();if(v&&(k==='email'||k==='phone'))i.classList.toggle('t-bad',!(k==='email'?okMail:okTel)(v));});
function keep(){const L=QS[path],c=L[step];
  if(step>=L.length){qs.querySelectorAll('[data-w]').forEach(i=>who[i.dataset.w]=i.value.trim());
    if(!who.name)return bad('name','Add your name.');if(!okMail(who.email))return bad('email',who.email?'That email doesn’t look right. Check it for typos.':'Add your email address.');if(!okTel(who.phone))return bad('phone',who.phone?'That phone number doesn’t look right. Use digits, with the country code.':'Add a phone number we can reach you on.');return true;}
  if(c.f){const v=[...qs.querySelectorAll('[data-k]')].map(i=>i.value.trim());
    if(v.some(x=>x===''||isNaN(x)||+x<0))return fail('Fill in '+(c.f.length>1?'both numbers.':'the number.'));
    if(v.some(x=>+x>100000||!Number.isInteger(+x)))return fail('Check the number: use a whole number of units.');
    if(c.f.length>1&&+v[1]>+v[0])return fail('Sold units can’t be more than the total.');ans[step]=v;return true;}
  if(!(ans[step]||[]).length)return fail('Pick an answer to continue.');return true;}
function go(d){const n=QS[path].length;
  if(d<0){if(step===0){form.classList.remove('asking');return;}step--;showQ();return;}
  if(!keep())return;
  if(step<n){step++;showQ();return;}
  send();}
/* delivery: answers go to hello@thelastunit.com through the form service set in FORM.key */
const FORM={endpoint:'https://api.web3forms.com/submit',key:'9993d1b6-edd6-4271-8d2a-8025e8d9af1e'};
/* sends only from the live domain; the claude.ai preview shows the thank-you without sending */
const LIVE=/(^|\.)thelastunit\.com$/i.test(location.hostname);
let sending=false;
function summary(){const head=[[P0()[0],inp.value.trim()]];
  const rows=QS[path].map((c,i)=>[c.q,c.f?c.f.map((f,k)=>f+': '+ans[i][k]).join(', '):ans[i].join(', ')]);
  return head.concat(rows,who.note?[['Note',who.note]]:[]);}
function thanks(){const first=esc(who.name.split(/\s+/)[0]||'');
  done.innerHTML=`<span class="t-tick" aria-hidden="true"></span><h3>Thank you${first?', '+first:''}.</h3><p>Your answers are with us. We’ll go through your project room by room and send your Project Review to <b>${esc(who.email)}</b> within 24 hours, with a personal note from the founder.</p><p class="t-small">Nothing else to do for now. Anything to add in the meantime? Write to <a href="mailto:hello@thelastunit.com">hello@thelastunit.com</a>.</p><button type="button" class="t-pill t-light" data-restart>Analyse another project</button>`;
  form.classList.remove('asking');form.classList.add('done');
  const r=form.getBoundingClientRect();if(r.top<88||r.top>innerHeight*0.5)window.scrollBy({top:r.top-104,behavior:'smooth'});
  const h=done.querySelector('h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
const T0=Date.now();
async function send(){if(sending)return;
  const hp=form.querySelector('.t-hp');if((hp&&hp.value)||Date.now()-T0<4000){thanks();return;}
  if(!FORM.key||!LIVE){thanks();return;}
  const btn=qs.querySelector('[data-go="1"]'),lbl=btn.textContent;sending=true;btn.disabled=true;btn.textContent='Sending…';
  const data={access_key:FORM.key,subject:'New project analysis: '+who.name,from_name:'The Last Unit website',
    name:who.name,email:who.email,phone:who.phone,path:path==='sell'?'Already selling':'Planning a project',botcheck:''};
  summary().forEach(([k,v])=>{data[k]=v;});
  try{const r=await fetch(FORM.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
    const j=await r.json().catch(()=>({}));if(!r.ok||j.success===false)throw 0;thanks();}
  catch(e){fail('We couldn’t send your answers just now. Try again, or email them to hello@thelastunit.com.');btn.disabled=false;btn.textContent=lbl;}
  finally{sending=false;}}
qs.addEventListener('click',e=>{const o=e.target.closest('.t-opt'),g=e.target.closest('[data-go]');
  if(o){const c=QS[path][step],a=ans[step]||[],v=o.textContent;
    if(c.m){ans[step]=a.includes(v)?a.filter(x=>x!==v):[...a,v];o.setAttribute('aria-pressed',ans[step].includes(v));qs.querySelector('.t-err').textContent='';}
    else{ans[step]=[v];qs.querySelectorAll('.t-opt').forEach(b=>b.setAttribute('aria-pressed',b===o));qs.querySelector('.t-err').textContent='';}}
  else if(g)go(+g.dataset.go);});
done.addEventListener('click',e=>{if(e.target.closest('[data-restart]')){inp.value='';who={name:'',email:'',phone:'',note:''};setPath(path);}});
tabs.forEach(t=>t.addEventListener('click',()=>setPath(t.dataset.path)));
inp.addEventListener('input',()=>{err.textContent='';inp.classList.remove('t-bad')});
form.addEventListener('submit',e=>{e.preventDefault();
  if(form.classList.contains('asking')){go(1);return;}
  const v=inp.value.trim();
  const bad=m=>{err.textContent=m;inp.classList.add('t-bad');inp.focus();};
  if(!v){bad(P0()[2]);return;}
  if(path==='sell'&&!noweb){const d=v.replace(/^https?:\/\//i,'').replace(/^www\./i,'').split(/[\/?#]/)[0].toLowerCase();
    if(/\s/.test(v)||/@/.test(v)||!/^([a-z0-9\u00a1-\uffff]([a-z0-9\u00a1-\uffff-]{0,61}[a-z0-9\u00a1-\uffff])?\.)+[a-z\u00a1-\uffff]{2,24}$/.test(d)){bad('That doesn’t look like a website. Use a format like yourproject.com, or choose “No website yet”.');return;}}
  else if(v.length<3||!/\p{L}{2}/u.test(v)){bad(path==='plan'?'Add the city and country, for example “Lisbon, Portugal”.':'Add the project name and where it is.');return;}
  step=0;ans=[];form.classList.add('asking');showQ();});
})();
