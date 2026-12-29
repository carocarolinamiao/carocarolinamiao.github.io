const mobile=matchMedia('(max-width: 740px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)')
let observer,paused=false
function home(){
observer?.disconnect()
const n='abc'.indexOf(v)
main.innerHTML=`
<div class="hero">
<div class="title"><small>UX Designer &nbsp; / &nbsp; Tufts University</small>
<h1>Carolina<br><em>Miao</em><sup>✳</sup></h1>
<p>I study how people see. I design for what they do next.</p><a class="jump" href="#work">Explore work ↓</a></div>
<figure><video muted loop playsinline aria-label="${['An oil portrait under moving light','An eye dissolving into a wave of points','A walk through my paintings'][n]}"></video>
<figcaption><small>Film 0${n+1} &nbsp; / &nbsp; ${['Pigment','Gaze','In the studio'][n]}</small><button id="play">Pause Ⅱ</button></figcaption></figure>
</div>
<div id="projects"></div>
<div class="focus"><div><small>In focus / Art Notes</small><h2>What am I<br><em>looking at?</em></h2><p>A painting catches your eye, but the wall label leaves you puzzled. Point your camera at the canvas and ask about the detail that drew you in.</p><button onclick="detail(0)">Read the concept ↗</button></div>
<div class="canvas"><img src="projects/art-notes/night.jpg" alt="The Starry Night by Vincent van Gogh"><blockquote>Why does the sky seem to move above a still village?</blockquote></div></div>
<div class="label">Design approach <small>Art × Engineering Psychology</small></div>
<div class="method">${[['Observe','Where does the eye land first? I start with what someone notices before they read a label.'],['Frame','What choice comes next? I sketch the smallest interaction that makes that choice clear.'],['Test','What would change my mind? I ask someone to try the task and watch where they pause.']].map(([h,p],i)=>`<div><small>0${i+1} /</small><h2>${h}</h2><p>${p}</p></div>`).join('')}</div>
<div class="label">Studio archive <button onclick="studio()">All paintings ↗</button></div>
<div class="art">${['17a','16a','13a','14a'].map((x,i)=>`<button onclick="studio();d.querySelectorAll('img')[${[4,2,1,0][i]}].scrollIntoView()"><img loading="lazy" alt="${['Portrait with a cat','Sunset over water','Hands painting a face','Canal'][i]}" src="p${x}.webp"></button>`).join('')}</div>
<div class="bio"><small>About / Carolina Miao</small><h2>From painting to<br><em>product design.</em></h2><p>I’m Caro. I study art and engineering psychology at Tufts. When I paint, I decide where your eye lands first. In product design, I ask what you need to see before you can make a decision.</p></div>`
const vid=main.querySelector('video'),btn=main.querySelector('#play')
vid.poster=v+(mobile.matches?'-mobile':'')+'.jpg'
btn.hidden=mobile.matches||reduced.matches
if(btn.hidden){document.onvisibilitychange=null;return}
vid.muted=true
vid.src=v+'.mp4'
let visible=false
function sync(){
if(visible&&!paused&&!document.hidden)vid.play().catch(()=>{btn.textContent='Play ▷'})
else vid.pause()
btn.textContent=paused?'Play ▷':'Pause Ⅱ'
}
observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()});observer.observe(vid)
document.onvisibilitychange=sync;btn.onclick=()=>{paused=!paused;sync()}
}
for(const m of [mobile,reduced])m.onchange=()=>{home();render()}
