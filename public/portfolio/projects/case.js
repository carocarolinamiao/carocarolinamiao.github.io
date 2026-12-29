const headings=['Overview','Context','Audience','Problem','Research','Persona','Journey','Architecture','Flow','Decisions','Wireframes','System','Interface','Prototype','Testing','Reflection']
const number=i=>String(i+1).padStart(2,'0')
const link=i=>'#'+headings[i].toLowerCase()
const section=(i,title,html)=>'<section id="'+link(i).slice(1)+'"><small>'+number(i)+' / '+headings[i]+'</small><h2>'+title+'</h2>'+html+'</section>'
const bars='<div class="bars">'+[92,104,99,130,112,120,204].map((n,i)=>'<div><strong>$'+n+'</strong><i style="height:'+n*.8+'px"></i>Jun '+(i+6)+'</div>').join('')+'</div>'
const chart='<div class="chart"><small>Demo data · USD</small><h3>Daily spend &nbsp; +70%</h3>'+bars+'</div>'
const cover=id===2?chart:'<img alt="'+s.alt+'" src="'+(id===0?"":"../../")+s.image+'">'
const palette=[['#903416','#faf6ef','#29201b'],['#14583c','#f4f8ed','#132e23'],['#23234b','#bfc3ff','#eef2ff']][id]
document.body.innerHTML=`<div id="progress"></div>
<header><a href="${home}">← All work</a><b>Carolina Miao</b><a href="#prototype">Try demo ↓</a></header>
<div class="hero"><div><small>0${id+1} / ${s.eyebrow} · Concept</small><h1>${s.name}</h1><h2>${s.headline}</h2><p>${s.intro}</p></div><button class="cover" aria-label="Enlarge project visual">${cover}<span>⤢</span></button></div>
<div class="layout"><nav aria-label="Case chapters">${headings.map((x,i)=>'<a href="'+link(i)+'">'+number(i)+' &nbsp; '+x+'</a>').join('')}</nav><main>
${section(0,'Project overview','<div class="facts"><p><b>My focus</b>'+s.role+'</p><p><b>Platform</b>'+s.platform+'</p><p><b>Status</b>Concept prototype · Testing planned</p></div>')}
${section(1,'The starting point','<p>'+s.scene+'</p>')}
${section(2,'Who is this for?','<p>'+f.need+'</p><p>'+f.constraint+'</p>')}
${section(3,s.problem,'<blockquote>'+s.insight+'</blockquote>')}
${section(4,'Patterns worth borrowing','<p>'+s.research+'</p>'+comparison())}
${section(5,f.persona,'<small>Working persona · Unvalidated</small><p>'+f.task+'</p>')}
${section(6,'From intent to outcome',journey())}
${section(7,'Information architecture',tree())}
${section(8,'User flow','<button class="flow" aria-label="Enlarge user flow">'+diagram()+'<span>Expand diagram ⤢</span></button>')}
${section(9,s.choice,'<div class="options"><div><small>Alternative</small><h3>'+f.contrast[0]+'</h3>'+f.contrast[1]+'</div><div><small>Chosen direction</small><h3>'+f.contrast[2]+'</h3>'+f.contrast[3]+'</div></div><p>'+s.trade+'</p><p>'+s.guard+'</p>')}
${section(10,'From first glance to action','<div class="wires">'+s.wire.map((x,i)=>'<div><div class="wire w'+i+'"><b>'+x+'</b><div>'+(i===0?(id===2?'▂▅▃▇':'╳'):i===1?'− &nbsp; +':'✓')+'</div><i></i><i></i><strong>'+(id===0?['Capture','Explain','Ask']:['Review','Confirm','Done'])[i]+'</strong></div></div>').join('')+'</div>')}
${section(11,'Visual language','<div class="palette">'+palette.map(c=>'<div><i style="background:'+c+'"></i>'+c+'</div>').join('')+'</div><p>'+s.system+'</p>'+(id===2?'':'<a href="../../design-system/#'+(id?'plate':'art-notes')+'">Open component library ↗</a>'))}
${section(12,'The core screens',mockups())}
${section(13,'Try it from the start','<p>'+s.action+'</p><div class="demo"><div id="screen" tabindex="-1"></div></div>')}
${section(14,'Usability test plan','<small>Planned study · No results yet</small><p>'+s.test+'</p><blockquote>'+f.task+'</blockquote><p>'+f.metric+'</p><p>'+s.goal+'</p>')}
${section(15,'What I’d revisit','<p>'+s.pause+'</p><p>'+f.finish+'</p>')}
<dialog id="zoom"><button aria-label="Close diagram">×</button></dialog>
</main></div><footer><a href="${home}">← All work</a><a href="../${next.slug}/">Next project · ${next.name} →</a></footer>
<dialog><button aria-label="Close enlarged visual">×</button>${cover}</dialog>`
$('.cover').onclick=()=>$('body>dialog').showModal()
$('body>dialog').onclick=()=>$('body>dialog').close()
$('.flow').onclick=()=>{
 const dialog=$('#zoom'),svg=$('.flow svg')
 dialog.append(svg);dialog.showModal()
 dialog.onclose=()=>$('.flow').prepend(svg)
}
$('#zoom button').onclick=()=>$('#zoom').close()
function progress(){
 $('#progress').style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%'
 const index=[...document.querySelectorAll('section')].filter(x=>x.getBoundingClientRect().top<innerHeight*.36).length-1
 document.querySelectorAll('nav a').forEach((a,i)=>a.setAttribute('aria-current',i===index?'location':'false'))
}
addEventListener('scroll',progress,{passive:true});progress()
