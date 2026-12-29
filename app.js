const S=window.SITE, app=document.getElementById('app'), $=q=>document.querySelector(q);
if(!S) app.innerHTML='<p>content.js has a typing mistake. Check for a missing quote or comma in your last edit.</p>';
else {
const home=document.body.dataset.page==='home', yt=S.socials.youtube;
const img=(src,alt='')=>`<img src="${src}" alt="${alt}" loading="lazy" onerror="this.remove()">`;
const sec=(title,body,cls='')=>`<section class="${cls}"><div class="wrap"><h2>${title}</h2>${body}</div></section>`;
const audio=f=>`<audio controls preload="none" src="${f}"></audio><a class="link" href="${f}" download>Download MP3</a>`;
const socials=`<div class="socials">${Object.entries(S.socials).map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener"><i class="fa-brands fa-${n}"></i>${n[0].toUpperCase()+n.slice(1)}</a>`).join('')}</div>`;
const live=`<a class="btn red" href="${yt}/live" target="_blank" rel="noopener">${S.isLive?'● We’re live: join now':'Watch live'}</a>`;
const hi=window.HIGHLIGHTS||[], sun=window.SUNDAY||[];
const slider=(slides,cls)=>slides.length?`<div class="slider ${cls}"><div class="track">${slides.join('')}</div><div class="bar"><button class="btn" data-go="-1">Previous</button><span></span><button class="btn" data-go="1">Next</button></div></div>`:'<p>Photos will appear here.</p>';
const vids=(S.videos||[]).map(u=>(u.match(/(?:v=|youtu\.be\/|shorts\/|live\/|embed\/)([\w-]{11})/)||[])[1]).filter(Boolean);
const player=id=>`<button class="video" data-id="${id}" aria-label="Play video"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><i class="fa-solid fa-play"></i></button>`;
const an=S.announcement||{}, anId=((an.video||'').match(/(?:v=|youtu\.be\/|shorts\/|live\/|embed\/)([\w-]{11})/)||[])[1];
const biz=(S.businesses||[]).slice(0,5);
const quads=sun.reduce((a,p,i)=>(i%4?a[a.length-1].push(p):a.push([p]),a),[]);
let h=`<header class="nav"><a href="index.html" class="brand">${img('images/Rccglogo.png','RCCG')}${img('images/parish-logo.png','Abundant Life')}<b>Abundant Life LP 22</b></a><nav><a href="index.html">Home</a><a href="family.html">Our family</a></nav></header>`;
if(home){
h+=`<section class="hero"><div class="wrap two"><div><h1>Welcome to Abundant Life Parish</h1><p>Lagos Province 22 Headquarters</p><p>${S.verse}</p>${live} <a class="btn" href="${yt}" target="_blank" rel="noopener">YouTube channel</a></div>${img('images/pastorandwife.jpg','Parish Pastor and wife')}</div></section>`
+`<div class="ticker"><span>${S.ticker.join('  ✦  ')}</span></div>`
+sec('Parish update',`<p class="big">${S.notice}</p>`)
+(an.video?sec(an.title,`<div class="clip">${anId?player(anId):`<video controls playsinline preload="metadata" src="${an.video}"></video>`}</div>`):'')
+sec('From the Pastor’s desk',`<p>It is a joy to welcome you to our digital sanctuary.</p><blockquote>${S.prayer}</blockquote><p><b>Pastor & Pastor (Mrs.) Emmanuel Emaikwu</b></p><div class="go">${img('images/adeboye.jpg','Pastor E.A. Adeboye')}<p>“${S.overseer}”<br><small>Pastor E.A. Adeboye, General Overseer</small></p></div>`,'tint')
+sec('This week',`<ul class="rows">${S.services.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>`)
+sec('Sunday’s message',`<div class="two"><div><p>${S.sunday.topic}</p>${audio(S.sunday.audio)}</div><div><h3>Parish highlights</h3>${slider(hi.map(p=>`<div>${img(p,'Parish highlight')}</div>`),'one')}</div></div>`,'tint')

+(vids.length?sec('Videos',`<div class="grid">${vids.map(id=>`<button class="video" data-id="${id}" aria-label="Play video"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><i class="fa-solid fa-play"></i></button>`).join('')}</div>`):'')
+sec('Bible quiz','<div id="quiz"></div>','blue')
+`<section><div class="wrap two top"><div><h2>Hymn of the week</h2><div class="hymn" id="hymn" tabindex="0">Loading hymn…</div></div><div><h2>Give online</h2>${img('images/offering.jpeg','Tithe and offering account details')}</div></div></section>`
+sec('Celebrating our members',`<div class="grid">${S.birthdays.map(([s,n])=>`<figure>${img(s,n)}<figcaption>${n}</figcaption></figure>`).join('')}</div>`,'tint');
}else{
const cards=a=>`<div class="grid">${a.map(([s,n,r])=>`<figure>${img(s,n)}<figcaption><b>${n}</b><br>${r||''}</figcaption></figure>`).join('')}</div>`;
h+=sec('The pastorate',cards(S.pastors))+sec('Departments and teams',cards(S.departments),'tint')
+sec('pictures slides',slider(quads.map(g=>`<div class="quad">${g.map(p=>img(p,'Sunday service')).join('')}</div>`),''))
+(biz.length?sec('Member businesses',`<div class="biz">${biz.map(b=>`<figure>${img(b.image,b.name)}<figcaption><b>${b.name}</b><br>${b.about}<br>${b.whatsapp?`<a class="btn" href="https://wa.me/${String(b.whatsapp).replace(/\D/g,'')}" target="_blank" rel="noopener">WhatsApp</a>`:''}</figcaption></figure>`).join('')}</div><p><small>The church does not guarantee the products or services advertised.</small></p>`,'tint'):'')
+sec('Our legacy','<p>Abundant Life Parish started with a vision to bring the light of Christ to our community. Over the years, God has been faithful in expanding our borders and blessing our congregation.</p>')
+sec('Sermon archive',`<details><summary class="btn">Open the archive</summary><div class="grid">${S.archive.map(([d,t,p,f])=>`<article><small>${d}</small><h3>${t}</h3><p>${p}</p>${audio(f)}</article>`).join('')}</div></details>`,'tint')
+sec('Contact us',S.contact.map(c=>`<p>${c}</p>`).join(''));
}
h+=sec('Follow the church',socials,'blue')+`<footer><div class="wrap dev">${img('images/webdev.jpg','David, web developer')}<p><b>Built by DaveTechnologies</b><br>Crafting digital experiences for ministries.</p><a class="btn" href="https://linktr.ee/danywilz" target="_blank" rel="noopener">View portfolio</a><a href="https://wa.me/2348138347543">WhatsApp</a><a href="mailto:ewere.eguabor@gmail.com">Email</a></div></footer>`;
if(home&&S.showPopup) h+=`<dialog id="pop"><form method="dialog"><button class="btn red">Close</button></form><h2>${S.popup.title}</h2>${S.popup.flyers.map(f=>img(f,'Program flyer')).join('')}</dialog>`;
app.innerHTML=h;
document.querySelectorAll('.video').forEach(b=>b.onclick=()=>{const id=b.dataset.id;
if(location.protocol==='file:')return window.open('https://youtu.be/'+id);
b.outerHTML=`<iframe allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="Church video" src="https://www.youtube.com/embed/${id}?autoplay=1"></iframe>`});
if($('#pop')){const seen=new Date().toDateString()+'|'+S.popup.flyers.join(); let last; try{last=localStorage.getItem('popup')}catch(e){}
if(last!==seen||location.protocol==='file:'||location.hostname==='localhost'){$('#pop').showModal(); try{localStorage.setItem('popup',seen)}catch(e){}}}
document.body.insertAdjacentHTML('beforeend','<dialog id="zoom"><img alt="Enlarged photo"></dialog>');
$('#zoom').onclick=()=>$('#zoom').close();
document.querySelectorAll('.slider').forEach(s=>{const t=s.querySelector('.track'),n=t.children.length,c=s.querySelector('.bar span');let paused=false;
const at=()=>Math.round(t.scrollLeft/t.clientWidth), show=()=>c.textContent=`${at()+1} of ${n}`, go=d=>t.scrollTo({left:(at()+d+n)%n*t.clientWidth,behavior:'smooth'});
show();t.onscroll=show;s.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{paused=true;go(+b.dataset.go)});
t.onclick=e=>{if(e.target.tagName==='IMG'){paused=true;$('#zoom img').src=e.target.src;$('#zoom').showModal()}};
t.onpointerdown=()=>paused=true;
if(s.classList.contains('one')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!paused)go(1)},4500)});
const tidy=t=>{const l=t.replace(/\r/g,'').replace(/\t/g,'    ').replace(/\u00a0/g,' ').split('\n').map(x=>x.trimEnd());
const pad=Math.min(...l.filter(x=>x).map(x=>x.length-x.trimStart().length));
return l.map(x=>x.slice(pad)).join('\n').replace(/\n{3,}/g,'\n\n').replace(/^\n+|\n+$/g,'')};
if($('#hymn')&&window.HYMN!==undefined)$('#hymn').textContent=tidy(window.HYMN);
else if($('#hymn'))fetch('hymn.txt',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>$('#hymn').textContent=tidy(t)).catch(()=>$('#hymn').textContent='The hymn could not load. It shows on the live website.');
if(home){let i=0,score=0;const q=$('#quiz');
const ask=()=>{if(i>=S.quiz.length){q.innerHTML=`<p class="big">You scored ${score} of ${S.quiz.length}.</p><button class="btn">Play again</button>`;q.querySelector('button').onclick=()=>{i=score=0;ask()};return}
const [t,right,...w]=S.quiz[i], opts=[right,...w].sort(()=>Math.random()-.5);
q.innerHTML=`<p class="big">${i+1}. ${t}</p>`+opts.map(o=>`<button class="btn opt">${o}</button>`).join('');
q.querySelectorAll('button').forEach(b=>b.onclick=()=>{const ok=b.textContent===right;score+=ok;q.innerHTML=`<p class="big">${ok?'Correct!':'The answer is '+right+'.'}</p><button class="btn">Next question</button>`;q.querySelector('button').onclick=()=>{i++;ask()}})};ask()}
}
