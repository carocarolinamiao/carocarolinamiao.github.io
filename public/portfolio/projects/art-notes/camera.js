const panel=document.querySelector('#screen')
let stream,photo='',page='start',epoch=0,timer,topic=0
const details=[
 ['Sky','The sky moves','The pale strokes bend into a wave. Follow their direction from left to right. Your eyes turn with the marks, even though the paint is still.','46% 32%'],
 ['Cypress','A bridge to the sky','The dark cypress rises from the ground into the brightest part of the sky. Compare its twisting outline with the curling bands of blue.','17% 56%'],
 ['Village','A quiet counterpoint','The rooftops make short, straight edges. The steady lines of the village make the curves above them feel even more restless.','54% 85%']
]
function stop(){
 epoch++;clearTimeout(timer)
 stream?.getTracks().forEach(track=>track.stop());stream=null
}
function button(text,to,primary=false){
 return '<button class="'+(primary?'primary':'')+'" data-page="'+to+'">'+text+'</button>'
}
function show(html){
 panel.innerHTML=html
}
async function camera(){
 stop()
 const ticket=epoch
 try{
 const feed=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false})
 if(epoch!==ticket){feed.getTracks().forEach(t=>t.stop());return}
 stream=feed
 const video=panel.querySelector('video')
 video.srcObject=feed
 await video.play()
 if(epoch!==ticket)return
 panel.querySelector('.finder').classList.add('live')
 panel.querySelector('.status').textContent='Live camera · Local only'
 panel.querySelector('#enable').textContent='Close camera'
 feed.getVideoTracks()[0].onended=()=>{if(ticket===epoch)step('start')}
 }catch{
 if(ticket!==epoch)return
 step('start')
 panel.querySelector('.status').textContent='Camera unavailable · Simulated view'
 }
}
function take(){
 if(stream){
 const vid=panel.querySelector('video')
 if(!vid.videoWidth||vid.readyState<2)return
 const canvas=document.createElement('canvas')
 const scale=Math.min(1,1440/Math.max(vid.videoWidth,vid.videoHeight))
 canvas.width=vid.videoWidth*scale;canvas.height=vid.videoHeight*scale
 canvas.getContext('2d').drawImage(vid,0,0,canvas.width,canvas.height)
 photo=canvas.toDataURL('image/jpeg',.88)
 }
 step('review')
}
function step(next){
 stop();page=next
 const image='<img class="work" src="'+(photo||'night.jpg')+'" alt="'+(photo?'Your local capture':'The Starry Night')+'">'
 const finish=button('Next painting','start')+button('End visit','end')
 const mark='<small>ART NOTES &nbsp; / &nbsp; '+(photo?'Local photo':'Guided demo')+'</small>'
 if(next==='start'){
 photo='';topic=0
 show('<div class="finder"><div class="status">Simulated view · The Starry Night</div><div class="lens"><img src="night.jpg" alt="Simulated view of The Starry Night"><video playsinline muted></video></div><p>Frame the whole painting</p><button id="shutter" aria-label="Take photo"></button><button id="enable">Enable camera</button><small>Photograph only where permitted. No flash.</small></div>')
 }else if(next==='review'){
 show(mark+'<h3>Is the frame clear?</h3>'+image+'<p>Check for glare, people and missing edges.</p>'+button('Use photo','analyze',true)+button('Retake','start')+button('End visit','end'))
 }else if(next==='analyze'){
 show(mark+image+'<p role="status">Preparing your guide…</p>'+button('Cancel','review'))
 timer=setTimeout(()=>step(photo?'unknown':'card'),950)
 }else if(next==='unknown'){
 show(mark+'<h3>Artwork not identified</h3>'+image+'<p>This prototype cannot identify live photos. Nothing was uploaded. Check the wall label for the title and artist.</p><p>Try looking for the brightest spot. Where does your eye travel from there?</p>'+button('Retake','start',true)+button('End visit','end'))
 }else if(next==='card'){
 show(mark+'<h3>The Starry Night</h3>'+image+'<b>Vincent van Gogh · June 1889</b><small>Oil on canvas · Post-Impressionism</small><p>Why does the sky feel alive? Curved strokes carry your eye across the sky, while the village below sits almost still.</p><details><summary>Behind the painting</summary><p>Van Gogh painted this in Saint-Rémy, France. The view from his room inspired the landscape, but he also imagined parts of the scene, including the village.</p><a href="https://www.moma.org/collection/works/79802">Read the museum label ↗</a></details>'+button('Explore details','detail',true)+button('Ask a question','ask')+finish)
 }else if(next==='detail'){
 const item=details[topic]
 show(mark+'<h3>'+item[1]+'</h3><div class="cropview" style="--origin:'+item[3]+'">'+image+'</div><div class="tabs">'+details.map(([label],i)=>'<button data-topic="'+i+'" aria-pressed="'+(topic===i)+'">'+label+'</button>').join('')+'</div><p>'+item[2]+'</p>'+button('Ask a question','ask',true)+button('Full story','card')+finish)
 }else if(next==='ask'){
 show(mark+'<h3>What caught your eye?</h3><small>Scripted answers · No live AI</small>'+['Why does the sky swirl?','What is the dark shape?','Why is the village so quiet?'].map((q,i)=>'<button data-answer="'+i+'">'+q+'</button>').join('')+'<p aria-live="polite" id="reply"></p>'+button('Full story','card')+finish)
 }else{
 photo='';show('<small>ART NOTES</small><h3>Back to the gallery.</h3><p>Your photo has been cleared. Take another look at the painting.</p>'+button('Open camera view','start',true))
 }
}
panel.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.id==='enable'){if(stream)step('start');else camera();return}
 if(b.dataset.page==='start'&&photo){step('start');camera();return}
 if(b.id==='shutter')take()
 else if(b.dataset.page)step(b.dataset.page)
 else if(b.dataset.topic!==undefined){topic=+b.dataset.topic;step('detail')}
 else if(b.dataset.answer!==undefined){panel.querySelector('#reply').textContent=details[+b.dataset.answer][2];return}
 panel.focus({preventScroll:true})
 panel.scrollIntoView({block:'nearest',behavior:'instant'})
})
addEventListener('pagehide',()=>step('start'))
document.addEventListener('visibilitychange',()=>{if(document.hidden&&page==='start')step('start')})
step('start')
