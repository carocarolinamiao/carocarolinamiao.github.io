const $=s=>document.querySelector(s), root=$('main')
const parts=[
['Button','Use for the main action on a screen.'],
['Input','Use for a short note in the user’s own words.'],
['Dropdown','Use to choose one known category.'],
['Search','Use to find a saved item by name.'],
['Date picker','Use to set a visit or meal date.'],
['Modal','Use before discarding unsaved edits.'],
['Card','Use to preview one item before opening it.'],
['Tag','Use to filter a collection by one attribute.'],
['Alert','Use to explain the result of a save.'],
['Empty state','Use when a new collection has no entries.']]
let items,active
function build(food){
 document.body.className=food?'food':''
 items=food?['Lunch','Breakfast','Dinner','Snack']:['Oil painting','Drawing','Sculpture','Photography']
 for(let id of ['art','food'])$('#'+id).setAttribute('aria-pressed',(id==='food')===food)
 const val=k=>getComputedStyle(document.body).getPropertyValue('--'+k)
 root.innerHTML='<h1>'+(food?'Plate Check':'Art Notes')+'</h1><p>Product library &nbsp; / &nbsp; Foundations & 10 components</p><nav><a href="#tokens">Foundations ↓</a><a href="#components">Components ↓</a><a href="#calendar">Calendar ↓</a></nav><section id="tokens"><h2>Color</h2><div class="swatches">'+['brand','ink','paper','surface','border','success','warning','error','wash','on'].map(k=>'<div><i style="background:var(--'+k+')"></i>'+k+' · '+val(k)+'</div>').join('')+'</div><h2>Scale & shape</h2><div class="metrics">'+['xs sm md lg xl','s1 s2 s3 s4 s5 s6 s7','radius pill','shadow','hit display'].map((list,i)=>'<div>'+['Type','Space','Corners','Shadow','Controls & font'][i]+list.split(' ').map(k=>'<code>--'+k+' '+val(k)+'</code>').join('')+'</div>').join('')+'</div></section>'+parts.map(([title,use],i)=>'<section id="'+(i===0?'components':i===4?'calendar':'part'+i)+'"><h2>'+String(i+1).padStart(2,'0')+' / '+title+'</h2><div class="states">'+['Default','Hover','Selected','Disabled','Error'].map((state,j)=>{
 let a=j===3?' disabled':j===4?' aria-invalid="true"':'',b=(label,cls='')=>'<button class="'+cls+'" '+a+'>'+label+'</button>'
 let label=items[0],t=j===2?items[1]:label
 let el=[b('Save','primary'),'<input aria-label="Note" placeholder="Add a note" '+a+(j===2?' value="Favorite"':'')+'>',b(t+' ▾'),'<input aria-label="Search" autocomplete="off" placeholder="Search…" '+a+(j===2?' value="'+t+'"':'')+'>',b(j===2?'Dec 12, 2026':'Select date ▾'),b('Discard edits…'),b(t+'<br>View details ↗'),b(t,'tag'),'<div role="status" class="block">'+(j===4?'Save failed':j===3?'Saving paused':'Changes saved')+'</div>','<div class="block">'+(j===4?'Unable to load':'Nothing saved yet')+'<br>'+b('Add item')+'</div>'][i]
 return '<div class="cell '+state.toLowerCase()+'" data-id="'+i+'"><small>'+state+'</small>'+el+(j===4?'<small>'+['Try saving again','Note required','Choose a category','No matches','Invalid date','Could not discard','Preview unavailable','Filter unavailable','Check connection','Try again'][i]+'</small>':'')+'</div>'
 }).join('')+'</div><p>'+use+'</p></section>').join('')
}
function closePop(focus=false){
 if(!active)return
 const {control,pop}=active;active=null;pop.remove();control.setAttribute('aria-expanded',false);if(focus)control.focus()
}
function openPop(control,i){
 closePop()
 let pop=document.createElement('div');pop.className='pop';control.after(pop);active={control,pop};control.setAttribute('aria-expanded',true)
 const choose=t=>{if(i===3)control.value=t;else control.textContent=t+(i===2?' ▾':'');closePop(true)}
 if(i!==4){
 const list=items.filter(x=>i===2||x.toLowerCase().includes(control.value.toLowerCase()))
 if(!list.length)pop.textContent='No matches'
 for(let x of list){let b=document.createElement('button');b.textContent=x;b.onclick=()=>choose(x);pop.append(b)}
 return
 }
 let date=new Date(control.textContent);if(isNaN(date))date=new Date()
 function calendar(focus){
 let y=date.getFullYear(),m=date.getMonth(),start=new Date(y,m,1).getDay(),end=new Date(y,m+1,0).getDate()
 pop.innerHTML='<nav><button aria-label="Previous month">‹</button>'+date.toLocaleString('en-US',{month:'short',year:'numeric'})+'<button aria-label="Next month">›</button></nav><div class="days">'+[...'SMTWTFS'].map(x=>'<span>'+x+'</span>').join('')+'</div>'
 pop.querySelectorAll('nav button').forEach((b,j)=>b.onclick=()=>{date=new Date(y,m+(j?1:-1),1);calendar(true)})
 for(let n=1;n<=end;n++){
 const day=document.createElement('button');day.textContent=n;if(n===1)day.style.gridColumn=start+1
 day.tabIndex=n===date.getDate()?0:-1
 day.setAttribute('aria-pressed',day.tabIndex===0)
 day.onclick=()=>choose(new Date(y,m,n).toLocaleDateString('en-US',{dateStyle:'medium'}))
 day.onkeydown=e=>{let offset={ArrowLeft:-1,ArrowRight:1,ArrowDown:7,ArrowUp:-7}[e.key];if(offset){e.preventDefault();e.stopPropagation();date=new Date(y,m,n+offset);calendar(true)}}
 pop.lastChild.append(day)
 }
 if(focus)pop.querySelector('[tabindex="0"]').focus()
 }
 calendar(true)
}
root.onclick=e=>{
 const c=e.target.closest('.cell');if(!c||e.target.closest('.pop'))return
 const i=+c.dataset.id,b=e.target.closest('button,input');if(!b)return
 if([2,3,4].includes(i)){if(active?.control===b)closePop();else openPop(b,i);return}
 if(i===5){$('dialog').showModal();return}
 if(i===6){const modal=document.createElement('dialog');modal.innerHTML='<h2>'+b.firstChild.textContent+'</h2><p>Collection preview</p><button>Close</button>';root.append(modal);modal.lastChild.onclick=()=>modal.close();modal.onclose=()=>modal.remove();modal.showModal();return}
 if(i===0||i===9)b.textContent=i===0?'Saved ✓':'Added ✓'
 if(i===7)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')
}
root.oninput=e=>{if(e.target.closest('[data-id="3"]'))openPop(e.target,3)}
document.addEventListener('pointerdown',e=>{if(active&&!active.pop.contains(e.target)&&e.target!==active.control)closePop()})
document.addEventListener('focusin',e=>{if(active&&!active.pop.contains(e.target)&&active.control!==e.target)closePop()})
root.onkeydown=e=>{
 if(e.key==='Escape'){closePop(true);return}
 const i=+e.target.closest('.cell')?.dataset.id
 if(![2,3,4].includes(i))return
 if(i===3&&e.key==='Enter'&&e.target.matches('input')){active?.pop.querySelector('button')?.click();return}
 if(!['ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault()
 if(!active)openPop(e.target,i)
 if(i===4)return
 const bs=[...active.pop.querySelectorAll('button')],idx=bs.indexOf(e.target)
 bs[idx<0?0:(idx+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length]?.focus()
}
function theme(food){closePop();build(food);location.hash=food?'plate':'art-notes'}
$('#art').onclick=()=>theme(false);$('#food').onclick=()=>theme(true)
build(location.hash==='#plate')
