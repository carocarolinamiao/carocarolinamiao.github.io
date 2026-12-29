const fieldwork=[{
persona:'A curious visitor with no art vocabulary',
need:'A museum visitor stops at an unfamiliar work. Something about it feels striking, but the label assumes knowledge they do not have.',
constraint:'The room is busy. They have a phone, a few minutes and a question they may not yet know how to phrase.',
compare:[['Smartify','In-gallery interpretation','Begin at the artwork.'],['Google Art Camera','Close inspection','Connect a detail to the story.']],
journey:[['Notice','Curious','Why does it feel alive?','Open directly to the viewfinder.'],['Capture','Unsure','Is there glare?','Review and retake in one tap.'],['Understand','Interested','What makes it move?','Explain a visible technique plainly.'],['Explore','Engaged','What about the tree?','Inspect a detail or ask a follow-up.']],
tree:[['Camera','Permission','Shutter','Review / retake'],['Guide','Identity','Story','Details'],['Questions','Ask','Next capture','Finish visit']],
flow:['Open camera','Take a photo','Frame clear?','Retake','Analyze photo','Story + Q&A','Next or finish'],
contrast:['Search by title','The visitor needs a name before they can ask what the painting means.','Point and capture','A single photo preserves the context of the question.'],
task:'You are looking at the painting in front of you. Photograph it and find out why the sky appears to move. Ask about another detail before you leave.',
metric:'Observe framing errors, repeated taps and the moment a visitor connects a phrase in the guide to the canvas.',
finish:'A useful ending sends attention back to the original painting. The visitor can photograph the next work or leave without creating an account.'
},{
persona:'A student balancing lunch and a short break',
need:'They have a salad from a self-serve counter. They know what they added but have no scale and no recipe.',
constraint:'A single overhead image hides depth. The person holding the phone knows more about the serving than the camera does.',
compare:[['Foodvisor','Photo entry','Begin with a single image.'],['MyFitnessPal','Add missed items','Keep corrections beside the first guess.']],
journey:[['Photograph','In a hurry','Can I do this before eating?','Lead with a sample or photo.'],['Review','Skeptical','Did it see the dressing?','Show editable ingredients.'],['Adjust','In control','How large is my portion?','Use familiar serving sizes.'],['Finish','Cautious','What is missing?','Carry exclusions into the summary.']],
tree:[['Meal','Sample bowl','Camera','Photo library'],['Review','Ingredients','Serving size','Extras'],['Summary','Estimate range','Excluded items','Clear session']],
flow:['Start meal','Check ingredients','Looks right?','Edit items','View range','Confirm meal','Clear session'],
contrast:['Show 480 kcal immediately','One confident number hides the assumptions used to calculate it.','Review a range','Name the items that count and keep omissions beside the estimate.'],
frames:[['Lunch','Use a meal photo'],['Review bowl','Chickpeas · Greens · Rice'],['420–540 kcal','Dressing excluded']],
task:'The serving is larger than the photo suggests, and the sauce is missing. Show me how you would correct the meal.',
metric:'Note the first correction, the time to finish and whether the participant can explain which ingredients were omitted.',
finish:'If a person remembers only the midpoint, the range has failed to communicate uncertainty. I would test ingredient-level explanations next.'
},{
persona:'An engineering lead preparing for a budget review',
need:'They have five minutes to explain a jump in the AI bill. Finance needs a dollar amount and engineering needs a place to investigate.',
constraint:'The lead has aggregate usage and cost data, but no access to private prompts or individual customer requests.',
compare:[['Cost Explorer charts','Time comparison','Keep the previous day visible.'],['Cost Explorer filters','Narrowing scope','Retain dates when switching projects.']],
journey:[['Notice','Concerned','Did spend jump?','Pair each day with its baseline.'],['Narrow','Curious','Which team changed?','Rank by absolute change.'],['Inspect','Analytical','More tokens or higher price?','Show volume beside dollars.'],['Share','Prepared','Can a colleague verify it?','Export both dates and amounts.']],
tree:[['Overview','Daily trend','Compare dates','Data status'],['Project','Spend delta','Token volume','Model split'],['Report','Evidence','Next check','CSV export']],
flow:['Open dashboard','Compare dates','Spend up?','Monitor','Filter project','Inspect model','Export CSV'],
contrast:['Rank by total spend','On June 11, Plate Check is the larger account. That alone tells us little about the next increase.','Rank by daily change','Art Notes accounts for $72 of the $84 increase. The model split narrows the follow-up.'],
frames:[['Daily spend','$204 · +70%'],['Art Notes','+$72 vs Jun 11'],['Vision','+$65 · Review volume']],
task:'Finance asks what changed between June 11 and June 12. Find the largest contributor and send a colleague the evidence.',
metric:'Track whether the participant names the project, isolates the correct model and exports the matching date pair.',
finish:'The export should help the next person reproduce the comparison. I would test an incomplete billing day before adding alert subscriptions.'
}][id]
const f=fieldwork
function comparison(){
 return '<div class="matrix">'+f.compare.map(x=>'<div><b>'+x[0]+'</b><span>'+x[1]+'</span><span>'+x[2]+'</span></div>').join('')+'</div>'
}
function journey(){
 return '<p>Predicted feelings and questions, to check in interviews.</p><div class="journey">'+f.journey.map(([stage,mood,q,a],i)=>'<div><small>0'+(i+1)+' / '+stage+'</small><h3>'+mood+'</h3><em>'+q+'</em><p>'+a+'</p></div>').join('')+'</div>'
}
function tree(){
 return '<div class="map"><b>'+s.name+'</b><div>'+f.tree.map(([title,...links])=>'<div><strong>'+title+'</strong>'+links.map(l=>'<span>'+l+'</span>').join('')+'</div>').join('')+'</div></div>'
}
function diagram(){
 const labels=f.flow
 const box=(i,x,y,r=9)=>'<rect x="'+x+'" y="'+y+'" width="192" height="54" rx="'+r+'" class="n'+i+'"/><text x="'+(x+96)+'" y="'+(y+33)+'">'+labels[i]+'</text>'
 return `<svg viewBox="0 0 510 578" role="img" aria-label="${labels[0]}, ${labels[1]}, ${labels[2]} Yes: ${labels.slice(4).join(', ')}. No: ${labels[3]}, then return to ${labels[1]}">
 <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="currentColor"/></marker></defs>
 <g fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#arr)"><path d="M137 69V104"/><path d="M137 158V190"/><path d="M137 302V342"/><path d="M137 396V431"/><path d="M137 485V520"/><path d="M239 246H302"/><path d="M398 219V131H233" stroke-dasharray="6 4"/></g>
 ${box(0,41,15,27)}${box(1,41,104)}
 <polygon points="137,190 239,246 137,302 35,246"/><text x="137" y="252">${labels[2]}</text>
 <text x="269" y="234">No</text><text x="164" y="329">Yes</text>
 ${box(3,302,219)}${box(4,41,342)}${box(5,41,431)}${box(6,41,520,27)}
 <text x="389" y="394">↓</text><text x="389" y="420">Primary path</text><text x="389" y="466">↶</text><text x="389" y="492">Return path</text></svg>`
}
function mockups(){
 const labels=[['Frame the painting','Read the story','Explore a detail'],['Start with lunch','Correct the ingredients','Check the range'],['Monitor spend','Isolate a project','Review the model']][id]
 return '<div class="screens">'+labels.map((label,i)=>'<button onclick="expandScreen(this)"><img src="'+i+'.jpg" alt="'+label+'"><span>0'+(i+1)+' / '+label+' ⤢</span></button>').join('')+'</div>'
}
function expandScreen(button){
 const modal=document.createElement('dialog')
 modal.className='slide'
 modal.innerHTML='<button aria-label="Close">×</button>'
 modal.append(button.querySelector('img').cloneNode())
 document.body.append(modal);modal.onclick=()=>modal.close();modal.onclose=()=>modal.remove();modal.showModal()
}
