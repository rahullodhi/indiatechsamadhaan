const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const roles=[
 ['Principals & school leaders','Principal','director-v2.webp','var(--green)','School overview','Attendance|96% present today','Collections|₹24,500 received','Reports|Class summary ready'],
 ['Students & parents','Student','student.webp','#4e66a2','Student workspace','Timetable|Mathematics at 10:00','Homework|Science worksheet','Results|Term report available'],
 ['Teachers & staff','Teacher','teacher.webp','#a06944','Teacher workspace','Attendance|Class VIII B marked','Lessons|Weekly plan prepared','Classwork|Assignment reviewed']
];
const roleArea=$('#roles'), controls=$('.stagecontrols');
roles.forEach(([audience,role,file,color,workspace,...notes],i)=>{
 roleArea.insertAdjacentHTML('beforeend','<div class="role" style="--color:'+color+'"><img src="'+file+'" alt="'+role+'"><b class="badge"><small>MADE FOR</small>'+audience+'</b>'+notes.map((line,j)=>{const [key,value]=line.split('|');return '<div class="callout c'+(j+1)+'"><i>'+['✓','▦','≡'][j]+'</i><div><b>'+key+'</b><small>'+value+'</small></div></div>'}).join('')+'<div class="rolefoot"><i>▣</i><div><b>'+workspace+'</b><small>Illustrative product view</small></div></div></div>');
 controls.insertAdjacentHTML('beforeend','<button class="dot" aria-label="Show '+role+' slide"></button>');
});
let roleIndex=0,roleTime=0,rolePaused=reduce;
function roleTo(i){roleIndex=(i+roles.length)%roles.length;roleTime=0;[...roleArea.children].forEach((r,n)=>{r.classList.toggle('active',n===roleIndex);r.setAttribute('aria-hidden',String(n!==roleIndex));controls.children[n].setAttribute('aria-pressed',String(n===roleIndex))})}
[...controls.children].forEach((button,i)=>button.onclick=()=>roleTo(i));const rolePlay=document.createElement('button');controls.append(rolePlay);
function syncRole(){rolePlay.textContent=rolePaused?'▷':'Ⅱ';rolePlay.setAttribute('aria-label',rolePaused?'Play role slider':'Pause role slider')}
rolePlay.onclick=()=>{rolePaused=!rolePaused;syncRole()};syncRole();roleTo(0);
let startX=null;roleArea.onpointerdown=e=>startX=e.clientX;roleArea.onpointerup=e=>{if(startX!==null&&Math.abs(e.clientX-startX)>35)roleTo(roleIndex+(e.clientX<startX?1:-1));startX=null};roleArea.onpointercancel=()=>startX=null;
const words=['▦  School office','◉  Attendance','₹  Fee management','▤  Student records','✎  Academics','▣  School website'];
$('#track').innerHTML=[false,true].map(hidden=>'<div aria-hidden="'+hidden+'">'+words.map(w=>'<span>'+w+'</span>').join('')+'</div>').join('');
// Each walkthrough has a list, a selected record and a summary scene.
const phases=['Overview','Record detail','Summary'];
function screen(item,step){
 const entries=rows(item[3+step]);return '<div class="scenechange"><span class="dashlabel">'+item[0].toUpperCase()+' · '+phases[step].toUpperCase()+'</span><h4>'+[item[0]+' overview',entries[0][1],item[0]+' summary'][step]+'</h4><div class="tiles"><div class="tile">Session<b>2026–27</b></div><div class="tile">View<b>'+phases[step]+'</b></div></div><div class="datarows">'+entries.map(([k,v])=>'<div class="row"><span>'+k+'</span><b>'+v+'</b></div>').join('')+'</div></div>'
}
let filmItem=items[0],filmStep=0,filmPaused=reduce,filmTime=0;
items.forEach((item,i)=>$('#pick').add(new Option(item[0],i)));
function showFilm(){let item=filmItem;$('#movie').innerHTML='<div class="filmwindow"><div class="windowbar"><strong>School workspace</strong><span>Illustrative data</span></div><div class="screenbody">'+screen(item,filmStep)+'</div></div>';$('#counter').textContent=(filmStep+1)+' / 3';$('#play').textContent=filmPaused?'Play':'Pause';filmTime=0}
function openFilm(item,plan){$("#film .dtop small").textContent=plan?plan.toUpperCase()+" PLAN DEMO":"GUIDED PRODUCT DEMO";filmItem=item;filmStep=0;filmPaused=reduce;$('#pick').value=items.indexOf(item);showFilm();$('#film').showModal()}
$('#pick').onchange=e=>{filmItem=items[+e.target.value];filmStep=0;showFilm()};$('#play').onclick=()=>{filmPaused=!filmPaused;showFilm()};function nextStep(d){filmStep=(filmStep+d+3)%3;showFilm()}$('#prevstep').onclick=()=>nextStep(-1);$('#nextstep').onclick=()=>nextStep(1);document.querySelectorAll('.tour').forEach(b=>b.onclick=()=>openFilm(items[0]));
const previewContent = {
  'Student records': {
    title:'Anaya Sharma', initials:'AS', subtitle:'Class VIII B · Roll no. 08',
    benefits:['Student and class details','Attendance history','Term progress'],
    rows:[['Class teacher','Meera Rao'],['Attendance','94%'],['Term report','Available']]
  },
  'Attendance': {
    title:'Class VIII B', initials:'8B', subtitle:'Morning register · 30 students',
    benefits:['Class registers','Individual attendance','Daily totals'],
    rows:[['Anaya Sharma','Present'],['Ishaan Shah','Absent'],['Riya Patel','Present']]
  },
  'Staff directory': {
    title:'Teaching staff', initials:'SD', subtitle:'Staff directory · Middle school',
    benefits:['Teacher profiles','Subject assignments','Class responsibilities'],
    rows:[['Meera Rao','Mathematics'],['Dev Shah','Science'],['Tara Roy','English']]
  },
  'Admissions': {
    title:'Kabir Mehta', initials:'KM', subtitle:'Application for Class VI · 2026–27',
    benefits:['Track new enquiries','Review applications','Assign a class'],
    rows:[['Enquiry received','Complete'],['Application review','Complete'],['Class allocated','VI A']]
  },
  'School reports': {
    title:'Daily attendance', initials:'8B', subtitle:'Class VIII B · 2026–27',
    benefits:['Daily attendance','Fee collection summaries','Term reports'],
    rows:[['Enrolled','30'],['Present','28'],['Absent','2']]
  }
};
const states=[];
groups.filter(([id])=>id==='people' || id==='office').forEach(([id,first,last,list])=>{
 const sec=document.createElement('section');
 sec.className='module';
 sec.id=id;
 $('#modules').append(sec);
 sec.innerHTML=`<div class="wrap">
   <div class="modulehead"><h2>${first} <em>${last}</em></h2>
     <div class="tabs" role="tablist" aria-label="${first}"></div>
   </div>
   <div class="split" role="tabpanel">
     <div class="explain"></div>
     <div class="sample-stage"><div class="sample-window">
       <div class="sample-bar"><strong></strong><button class="pause"></button></div>
       <div class="sample-body"></div>
       <div class="sample-controls" aria-label="Preview details"></div>
     </div></div>
   </div></div>`;
 const find=s=>sec.querySelector(s), state={index:0,step:0,elapsed:0,paused:reduce,visible:false};
 function render(){
   const item=list[state.index];
   const pause=find('.pause');
   pause.classList.toggle('is-paused',state.paused);
   pause.setAttribute('aria-label',(state.paused?'Play':'Pause')+' '+item[0]+' animation');
   [...find('.sample-body').querySelectorAll('.sample-line')].forEach((line,n)=>{
     line.classList.toggle('current',n===state.step);
   });
   [...find('.sample-controls').children].forEach((dot,n)=>dot.setAttribute('aria-pressed',String(n===state.step)));
 }
 function select(i){
   state.index=i;
   state.step=0;
   state.elapsed=0;
   const item=list[i], preview=previewContent[item[0]];
   [...find('.tabs').children].forEach((button,n)=>{
     button.setAttribute('aria-selected',String(n===i));
     button.tabIndex=n===i?0:-1;
   });
   find('.split').setAttribute('aria-labelledby',id+'-tab-'+i);
   find('.explain').innerHTML=`<div class="scenechange"><h3>${item[1]}</h3><p>${item[2]}</p>
     <ul>${preview.benefits.map(label=>'<li>'+label+'</li>').join('')}</ul>
     <button class="pill primary">Watch walkthrough <span aria-hidden="true">→</span></button></div>`;
   find('.explain button').onclick=()=>openFilm(item);
   find('.sample-bar strong').textContent=item[0];
   find('.sample-body').innerHTML=`<div class="scenechange">
     <div class="sample-profile"><span>${preview.initials}</span><div><b>${preview.title}</b><div>${preview.subtitle}</div></div></div>
     ${preview.rows.map(([label,value],n)=>`<div class="sample-line"><i aria-hidden="true">${id==='office'?n+1:'✓'}</i><span>${label}</span><b>${value}</b></div>`).join('')}
     </div>`;
   find('.sample-controls').replaceChildren();
   preview.rows.forEach(([label],n)=>{
     const dot=document.createElement('button');
     dot.setAttribute('aria-label','Highlight '+label);
     dot.onclick=()=>{state.step=n;state.elapsed=0;render()};
     find('.sample-controls').append(dot);
   });
   render();
 }
 list.forEach((item,i)=>{let b=document.createElement('button');b.textContent=item[0];b.id=id+'-tab-'+i;b.setAttribute('role','tab');b.onclick=()=>select(i);b.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let n=e.key==='Home'?0:e.key==='End'?list.length-1:(i+(e.key==='ArrowRight'?1:-1)+list.length)%list.length;find('.tabs').children[n].focus();select(n)};find('.tabs').append(b)});
 select(0);find('.pause').onclick=()=>{state.paused=!state.paused;render()};states.push({state,render,select,sec,list});new IntersectionObserver(([e])=>state.visible=e.isIntersecting,{threshold:.15}).observe(sec)
});
const query=$('#query'),results=$('#results');
function search(){
  const q=query.value.toLowerCase().trim();
  results.replaceChildren();
  for(const item of items){
    if(!item.slice(0,3).join(' ').toLowerCase().includes(q)) continue;
    const match=states.find(({list})=>list.includes(item));
    const button=document.createElement('button');
    button.innerHTML='<b>'+item[0]+'</b><span>'+(match?'View module':'View demo')+'</span>';
    button.onclick=()=>{
      $('#search').close();
      if(!match){openFilm(item);return}
      match.select(match.list.indexOf(item));
      match.sec.scrollIntoView();
      match.sec.querySelector('[aria-selected=true]').focus({preventScroll:true});
    };
    results.append(button);
  }
  if(!results.children.length) results.textContent='No matching modules. Try attendance, fees or website.';
}
function openSearch(){query.value='';search();$('#search').showModal();query.focus()}$('#finder').onclick=openSearch;query.oninput=search;document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&!['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();openSearch()}});
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.x').onclick=()=>d.close();d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}});
let heroVisible=true;new IntersectionObserver(([e])=>heroVisible=e.isIntersecting).observe(roleArea);
setInterval(()=>{if(document.hidden)return;if($('#film').open){if(!filmPaused&&++filmTime>=6)nextStep(1);return}if($('#search').open)return;if(heroVisible&&!rolePaused&&++roleTime>=8)roleTo(roleIndex+1);states.forEach(({state,render})=>{if(state.visible&&!state.paused&&++state.elapsed>=6){state.elapsed=0;state.step=(state.step+1)%3;render()}})},1000);
const planExamples={Starter:"Attendance",Professional:"Examinations",Enterprise:"Homework"};
document.querySelectorAll(".plan-demo").forEach(b=>b.onclick=()=>openFilm(items.find(item=>item[0]===planExamples[b.dataset.plan]),b.dataset.plan));
const revealTargets = document.querySelectorAll('.modulehead, .split, .title, .closing h2, .animate-section, .planwrap');
if (!reduce && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.24) continue;
      entry.target.classList.add('entered');
      reveal.unobserve(entry.target);
    }
  }, {threshold: 0.24, rootMargin: '0px 0px -6% 0px'});
  revealTargets.forEach(target => reveal.observe(target));
}

const reviewCard = document.querySelector('.voice-card');
const reviewSlides = Array.from(reviewCard.querySelectorAll('.review-slide'));
const reviewPlay = document.querySelector('#review-play');
let reviewIndex = 0;
let reviewElapsed = 0;
let reviewPaused = reduce;
let reviewVisible = false;
function setReview(index) {
  reviewIndex = (index + reviewSlides.length) % reviewSlides.length;
  reviewElapsed = 0;
  reviewSlides.forEach((slide, i) => {
    const selected = i === reviewIndex;
    slide.classList.toggle('active', selected);
    slide.setAttribute('aria-hidden', String(!selected));
    slide.inert = !selected;
  });
  document.querySelector('#review-position').textContent = String(reviewIndex + 1).padStart(2,'0') + ' / ' + String(reviewSlides.length).padStart(2,'0');
}
function setReviewPaused(paused) {
  reviewPaused = paused;
  reviewElapsed = 0;
  reviewPlay.textContent = paused ? 'Play' : 'Pause';
  reviewPlay.setAttribute('aria-label', paused ? 'Play testimonials' : 'Pause testimonials');
}
document.querySelector('#review-prev').onclick = () => {setReviewPaused(true); setReview(reviewIndex - 1)};
document.querySelector('#review-next').onclick = () => {setReviewPaused(true); setReview(reviewIndex + 1)};
reviewPlay.onclick = () => setReviewPaused(!reviewPaused);
setReview(0);
setReviewPaused(reduce);
let reviewTouch;
reviewCard.addEventListener('touchstart',event=>{
  reviewTouch=event.touches[0];
},{passive:true});
reviewCard.addEventListener('touchend',event=>{
  if(!reviewTouch)return;
  const end=event.changedTouches[0],dx=end.clientX-reviewTouch.clientX;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(end.clientY-reviewTouch.clientY)){
    setReviewPaused(true);
    setReview(reviewIndex+(dx<0?1:-1));
  }
  reviewTouch=null;
},{passive:true});
new IntersectionObserver(([entry]) => {
  reviewVisible = entry.intersectionRatio >= .45;
  if (!reviewVisible) reviewElapsed = 0;
}, {threshold: [.45]}).observe(reviewCard);
setInterval(() => {
  if (document.hidden || !reviewVisible || reviewPaused || document.querySelector('dialog[open]')) return;
  if (++reviewElapsed >= 12) setReview(reviewIndex + 1);
}, 1000);

// The slides and their demos share the module library's records.
const workflows = [
  ['Timetable', 'Timetable & calendar', 'Class schedules|Subject periods|Teacher and room details', '#e3dfff', '#c5c0ff'],
  ['Examinations', 'Progress reports & report cards', 'Plan subject-wise exam dates|Enter marks for each student|Review results across subjects|Check the final term report', '#bff4e9', '#85e6d4'],
  ['Student records', 'Student profiles', 'Class allocation|Attendance history|Academic progress', '#ebf6cf', '#cfe79b'],
  ['Attendance', 'Class attendance', 'Daily registers|Individual entries|Class totals', '#e6e2ff', '#c9c5ff'],
  ['Student fees', 'Fees & collections', 'Student ledgers|Instalment records|Outstanding balances', '#def6ec', '#b9e9d6'],
  ['Homework', 'Homework & assignments', 'Class assignments|Due dates|Submission totals', '#fff0ca', '#ffdf96'],
  ['School website', 'School website & notices', 'Admission information|School news|Parent notices', '#e1e6ff', '#c8cffa']
].map(([module,title,features,tint,shade])=>({item:items.find(item=>item[0]===module),title,features:features.split('|'),tint,shade}));
const flowTrack=document.querySelector('.workflow-track');
const flowTabs=document.querySelector('.workflow-tabs');
const flowRange=document.querySelector('#workflow-range');
const flowPrev=document.querySelector('#workflow-prev');
const flowNext=document.querySelector('#workflow-next');
flowRange.max=workflows.length-1;
let currentFlow=-1;
function reportPreview(item){
  return `<div class="report-ui"><div class="report-top">‹ &nbsp; Examinations &nbsp; / &nbsp; Term 1 <b>Report preview</b></div>
  <div class="report-layout"><div class="report-options"><strong>Report settings</strong>
  <p>Academic year<b>2026–27</b></p><p>Class &amp; section<b>VIII B</b></p>
  <strong>Show on report</strong><span>School name</span><span>Student details</span><span>Subject marks</span><span>Term result</span></div>
  <div class="report-paper"><small>SUNRISE PUBLIC SCHOOL</small><h4>Progress report</h4>
  Anaya Sharma · VIII B <hr>
  ${rows(item[5]).map(([subject,score])=>`<div>${subject}<b>${score}</b></div><i style="--score:${score}"></i>`).join('')}
  <div>Term 1 <b>2026–27</b></div></div></div></div>`;
}
function flowSlide(flow,i,duplicate=false){
  const card=document.createElement('article');
  card.className='workflow-slide';
  card.style.setProperty('--tint',flow.tint);
  card.style.setProperty('--shade',flow.shade);
  const item=flow.item;
  card.innerHTML='<div class="workflow-copy"><h3>'+flow.title+'</h3><p>'+item[2]+'</p><ul>'+flow.features.map(x=>'<li>'+x+'</li>').join('')+'</ul><button class="workflow-learn">Explore demo</button></div><div class="workflow-ui"><div class="workflow-chrome"><i></i> School workspace <span>Product preview</span></div><div class="workflow-app"><aside><b>School office</b><span>Overview</span><strong>'+item[0]+'</strong><span>Calendar</span><span>Reports</span></aside><div class="workflow-data">'+screen(item,0)+'</div></div></div>';
  if(item[0]==='Examinations')card.querySelector('.workflow-ui').innerHTML=reportPreview(item);
  card.querySelector('button').textContent='Learn More';
  const icons=['M3 5h18v15H3zM7 3v4m10-4v4M3 10h18','M12 3 3 7v5q0 6 9 10 9-4 9-10V7zM8 12l3 3 5-6','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14','M4 5h16M4 10h12M4 15h16M4 20h8'];
  card.querySelectorAll('li').forEach((li,n)=>li.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[n]}"/></svg>`));
  if(duplicate){card.inert=true;card.setAttribute('aria-hidden','true')}
  else {
    card.id='workflow-panel-'+i;card.setAttribute('role','tabpanel');
    card.setAttribute('aria-labelledby','workflow-tab-'+i);
    card.querySelector('button').onclick=()=>openFilm(item);
  }
  flowTrack.append(card);
  return card;
}
flowSlide(workflows.at(-1),workflows.length-1,true);
const flowPanels=workflows.map((flow,i)=>{
  const tab=document.createElement('button');
  tab.textContent=flow.title;tab.id='workflow-tab-'+i;tab.setAttribute('role','tab');tab.setAttribute('aria-controls','workflow-panel-'+i);tab.style.setProperty('--tab-color',flow.shade);
  tab.onclick=()=>moveFlow(i);
  tab.onkeydown=e=>{
    const destinations={ArrowRight:Math.min(i+1,workflows.length-1),ArrowLeft:Math.max(0,i-1),Home:0,End:workflows.length-1};
    if(!(e.key in destinations))return;e.preventDefault();const dest=destinations[e.key];flowTabs.children[dest].focus({preventScroll:true});moveFlow(dest);
  };
  flowTabs.append(tab);return flowSlide(flow,i);
});
flowSlide(workflows[0],0,true);
function flowPosition(panel){return panel.offsetLeft+(panel.offsetWidth-flowTrack.clientWidth)/2}
function syncFlow(i){
  if(i===currentFlow)return;
  currentFlow=i;flowRange.value=i;flowRange.setAttribute('aria-valuetext',workflows[i].title);
  flowPrev.disabled=i===0;flowNext.disabled=i===workflows.length-1;
  Array.from(flowTabs.children).forEach((tab,n)=>{tab.setAttribute('aria-selected',String(n===i));tab.tabIndex=n===i?0:-1;flowPanels[n].inert=n!==i});
  const tab=flowTabs.children[i];
  flowTabs.scrollTo({left:tab.offsetLeft+(tab.offsetWidth-flowTabs.clientWidth)/2,behavior:reduce?'instant':'smooth'});
}
function moveFlow(i,instant=false){
  const dest=Math.max(0,Math.min(workflows.length-1,i));
  flowTrack.scrollTo({left:flowPosition(flowPanels[dest]),behavior:instant||reduce?'instant':'smooth'});
  syncFlow(dest);
}
let flowTimer;
flowTrack.addEventListener('scroll',()=>{
  clearTimeout(flowTimer);flowTimer=setTimeout(()=>{
    const i=flowPanels.reduce((best,p,n)=>Math.abs(flowPosition(p)-flowTrack.scrollLeft)<Math.abs(flowPosition(flowPanels[best])-flowTrack.scrollLeft)?n:best,0);
    if(Math.abs(flowPosition(flowPanels[i])-flowTrack.scrollLeft)>2)moveFlow(i,true);else syncFlow(i);
  },140);
},{passive:true});
flowPrev.onclick=()=>moveFlow(currentFlow-1);
flowNext.onclick=()=>moveFlow(currentFlow+1);
flowRange.oninput=()=>moveFlow(Number(flowRange.value),true);
moveFlow(1,true);
new ResizeObserver(()=>moveFlow(Math.max(0,currentFlow),true)).observe(flowTrack);

const familyUpdates = [
  ['Timetable', 'Mathematics', 'Bring your geometry box for our lesson on constructing triangles.', 'Next period', 'Monday · 10:00 am'],
  ['Homework', 'Fractions in the kitchen', 'Choose a recipe at home. Double each ingredient and show your working in your maths notebook.', 'Due in class', 'Tuesday · 9:00 am'],
  ['School notice', 'Meet your class teacher', 'Families are invited to review this term’s work with the class teacher in Room 12.', 'Parent meeting', 'Saturday · 11:00 am']
];
const familyChoices = document.querySelectorAll('.family-choices button');
function showFamilyUpdate(index){
  const [kind,title,body,label,value] = familyUpdates[index];
  familyChoices.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  $('.family-stage').dataset.kind=index;
  $('.diary-time').textContent=value;
  $('.diary-label').textContent=label;
  $('.family-update').innerHTML='<article class="scenechange"><small>'+kind+'</small><h4>'+title+'</h4><p>'+body+'</p><footer><span>'+label+'</span><strong>'+value+'</strong></footer></article>';
}
familyChoices.forEach((button,i)=>button.onclick=()=>showFamilyUpdate(i));
showFamilyUpdate(0);

const supportTabs = Array.from(document.querySelectorAll('.support-tabs [role="tab"]'));
function selectSupport(selected){
  supportTabs.forEach((tab,index)=>{
    const active = index === selected;
    tab.setAttribute('aria-selected',String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  });
}
supportTabs.forEach((tab,index)=>{
  tab.onclick = ()=>selectSupport(index);
  tab.onkeydown = event=>{
    const total = supportTabs.length;
    const keys = {Home:0,End:total-1,ArrowRight:(index+1)%total,ArrowLeft:(index-1+total)%total};
    if(!(event.key in keys)) return;
    event.preventDefault();
    selectSupport(keys[event.key]);
    supportTabs[keys[event.key]].focus();
  };
});

const requestedTour = new URLSearchParams(location.search).get('tour');
const tourItem = items.find(item => item[0] === requestedTour);
if (tourItem) openFilm(tourItem);
