const screenEl=$('#screen')
let state,timer
const btn=(label,action,primary=false)=>'<button class="'+(primary?'primary':'')+'" onclick="'+action+'">'+label+'</button>'
const go=(label,page,main=false)=>btn(label,"step('"+page+"')",main)
const choices=(labels,key)=>'<div class="controls">'+labels.map((label,i)=>'<button aria-pressed="'+(state[key]===i)+'" onclick="state.'+key+'='+i+';draw()">'+label+'</button>').join('')+'</div>'
function reset(){
 if(state?.url)URL.revokeObjectURL(state.url)
 state={page:'start',work:0,portion:1,foods:[true,true,true,false,false],crop:false,project:0,day:0}
 step('start',false)
}
function step(page,focus=true){
 clearTimeout(timer)
 state.page=page;draw()
 if(focus){
 screenEl.focus({preventScroll:true})
 screenEl.scrollIntoView({block:'nearest',behavior:'instant'})
 }
}
function pick(input){
 const file=input.files[0];if(!file)return
 if(!file.type.startsWith('image/')||file.size>12000000){step('error');return}
 if(state.url)URL.revokeObjectURL(state.url)
 const url=state.url=URL.createObjectURL(file),img=new Image()
 img.onload=()=>{if(state.url===url)step('review')}
 img.onerror=()=>{if(state.url===url)step('error')}
 img.src=url
}
function sample(){
 if(state.url)URL.revokeObjectURL(state.url)
 state.url=null;state.crop=false;step('review')
}
function end(){
 if(state.url)URL.revokeObjectURL(state.url)
 state={page:'done'}
 step('done')
}
function draw(){
 const current=document.activeElement
 const active=current&&screenEl.contains(current)?[...screenEl.querySelectorAll('button,input')].indexOf(current):-1
 const page=state.page
 let content=page==='done'?'<h3>'+['Look back at the painting.','Meal cleared.','Review complete.'][id]+'</h3><p>Session closed. Nothing was saved here.</p>'+btn('Start again','reset()',true):id===2?dashboard():mobileDemo()
 screenEl.innerHTML='<small>'+s.name+' / Simulation</small>'+content+(page!=='done'&&page!=='start'?btn('Restart','reset()'):'')
 if(active>=0)screenEl.querySelectorAll('button,input')[active]?.focus({preventScroll:true})
}
function mobileDemo(){
 const page=state.page
 const src=state.url||'../../'+'bowl.jpg'
 const picture='<div class="photo '+(state.crop?'crop':'')+'"><img src="'+src+'" alt="'+(state.url?'Local photo preview':'Sample meal')+'"></div>'
 const disclaimer='<small>Local preview only. No upload or AI analysis. Results use scripted examples.</small>'
 if(page==='start')return '<h3>'+'Start with lunch'+'</h3>'+picture+btn('Use sample','sample()',true)+go('Camera or photo library','permission')+disclaimer
 if(page==='permission')return '<h3>Before opening photos</h3><p>'+('Leave faces and receipts outside the frame.')+'</p>'+disclaimer+'<label>Take photo on supported devices<input type="file" accept="image/*" capture="environment" onchange="pick(this)"></label><label>Choose a local image<input type="file" accept="image/*" onchange="pick(this)"></label>'+go('Skip or access denied · use samples','start')
 if(page==='error')return '<h3>Try another photo</h3><p>Use a clear, readable image under 12 MB. Avoid glare or motion blur.</p>'+go('Retake','permission',true)+go('Choose sample','start')
 if(page==='review')return '<h3>Check the frame</h3>'+picture+btn(state.crop?'Undo crop':'Center crop','state.crop=!state.crop;draw()')+go('Too blurry','error')+go('Confirm photo','loading',true)+disclaimer
 if(page==='loading'){
 timer=setTimeout(()=>step('ingredients'),700)
 return '<p role="status">Preparing demo…</p>'+go('Cancel','review')
 }
 const foods=['Greens','Chickpeas','Rice','Dressing','Avocado']
 if(page==='ingredients')return '<h3>Check the bowl</h3>'+picture+'<small>Sample suggestions · Uncheck to remove</small>'+foods.map((x,i)=>'<label><input type="checkbox" '+(state.foods[i]?'checked':'')+' onchange="state.foods['+i+']=this.checked;draw()">'+(i>2?'Add ':'')+x+'</label>').join('')+(state.foods.some(Boolean)?go('Adjust portion','portion',true):'<p role="alert">Select at least one ingredient.</p>')+go('Back','review')
 if(page==='portion')return '<h3>How much did you eat?</h3>'+choices(['½ bowl','1 bowl','1½ bowls'],'portion')+'<p>Extras are counted once.</p>'+go('Show estimate','estimate',true)+go('Edit ingredients','ingredients')
 const totals=[0,1].map(b=>[[40,60],[140,180],[240,300],[60,90],[70,100]].reduce((sum,r,i)=>sum+(state.foods[i]?r[b]*(i<3?(state.portion+1)/2:1):0),0))
 const list=included=>foods.filter((_,i)=>state.foods[i]===included).join(', ')||'None'
 return '<h3>'+(page==='estimate'?'Sample estimate':'Meal confirmed')+'</h3><p id="estimate" aria-live="polite">'+totals.join('–')+' kcal</p>Included: '+list(true)+'<br>Excluded: '+list(false)+'<p>Portion size and preparation can change this estimate. Sample figures only.</p>'+(page==='estimate'?go('Confirm meal','summary',true)+go('Edit portion','portion')+go('Edit ingredients','ingredients'):btn('Finish and clear','end()',true))
}
const bills=[[[25,90],[15,22]],[[60,68],[20,24]]]
function dashboard(){
 const p=state.page,j=state.project,rows=bills[j]
 const total=k=>rows[0][k]+rows[1][k]
 if(p==='start')return chart+go('Compare dates','compare',true)+go('Simulate missing access','denied')+go('Simulate empty account','empty')
 if(p==='denied'||p==='empty')return '<h3>'+(p==='empty'?'No usage recorded':'Billing access required')+'</h3><p>'+(p==='empty'?'Choose a period with metered activity.':'Ask a workspace admin for read-only billing access.')+'</p>'+go('Return to sample data','start',true)
 if(p==='compare')return '<h3>Compare consecutive days</h3>'+choices(['Jun 11 → 12','Jun 10 → 11','Jun 09 → 10','Jun 12 → 13'],'day')+['<p>$120 → $204 · +$84 (+70%)</p>'+go('Inspect projects','project',true),'<p>$112 → $120 · +$8. Project breakdown unavailable for this pair.</p>','<p>$130 → $112 · −$18. No increase. Continue monitoring.</p>','<p role="alert">Jun 13 is incomplete. Export paused until billing closes.</p>'][state.day]+go('Back to monitoring','start')
 const table='<table><caption>'+stories[j].name+' · USD</caption><tr><th>Model</th><th>Jun 11</th><th>Jun 12</th><th>Δ</th></tr>'+[...rows,[total(0),total(1)]].map(([a,b],i)=>'<tr><th>'+['Vision','Text','Total'][i]+'</th><td>$'+a+'</td><td>$'+b+'</td><td>+$'+(b-a)+'</td></tr>').join('')+'</table>'
 if(p==='project')return '<h3>Which project changed?</h3>'+choices(['Art Notes +$72','Plate Check +$12'],'project')+table+go('Inspect model usage','model',true)+go('Change dates','compare')
 const summary='<h3>'+stories[j].name+' / Vision</h3>'+table+'<p>Vision volume: '+(j?'6.0M → 6.8M':'2.5M → 9.0M')+' tokens at a simulated $10 per million.</p><p>Check image request counts and retries before changing the model. Usage alone cannot prove a cause.</p>'
 if(p==='model')return summary+go('Prepare report','report',true)+go('Change project','project')
 return summary+btn('Download CSV','downloadCSV()',true)+go('Back to breakdown','model')+btn('Finish review','end()')
}
function downloadCSV(){
 const j=state.project,link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['Sample project,Model,Jun 11 USD,Jun 12 USD,Delta USD\n'+bills[j].map(([a,b],i)=>[stories[j].name,i?'Text':'Vision',a,b,b-a].join(',')).join('\n')],{type:'text/csv'}))
 link.download=stories[j].slug+'-demo.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)
}
reset()
