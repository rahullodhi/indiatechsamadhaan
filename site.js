const currentPage = document.body.dataset.page || 'index';
const pageNames = {index:'Home','why-school-erp':'Why School ERP',features:'Features','school-website':'School Website',pricing:'Pricing',about:'About Us',contact:'Contact Us'};
const categories = ['Fees & accounts','Students & staff','Teaching','Exams','Website','School office','User roles'];
const logo = '<img src="india-tech-samadhan.webp" width="439" height="147" alt="India Tech Samadhan">';
function pageLink(page, label = pageNames[page]){
  const current = currentPage === page ? 'aria-current="page"' : '';
  return `<a href="${page}.html" ${current}>${label}</a>`;
}
function categoryLink(group,index){
  return `<a href="features.html?group=${group[0]}">${categories[index]}</a>`;
}
document.querySelector('header').innerHTML = `
<div class="wrap nav">
  <a class="brand" href="index.html">${logo}</a>
  <button id="menu" aria-expanded="false" aria-controls="navlinks">Menu</button>
  <nav id="navlinks" aria-label="Main">
    ${pageLink('index')}${pageLink('why-school-erp')}
    <details id="resources"><summary>Features</summary><div>
      ${pageLink('features','All features')}${groups.map(categoryLink).join('')}
    </div></details>
    ${pageLink('school-website')}${pageLink('pricing')}${pageLink('about')}${pageLink('contact')}
  </nav>
  <a class="pill primary" href="contact.html#schedule">Book a Demo</a>
</div>`;
const navMenu = document.getElementById('menu');
const navLinks = document.getElementById('navlinks');
const dropdown = document.getElementById('resources');
function closeNavigation(){
  navMenu.setAttribute('aria-expanded','false');
  navLinks.classList.remove('open');
  dropdown.open=false;
}
navMenu.onclick=()=>navMenu.setAttribute('aria-expanded',String(navLinks.classList.toggle('open')));
document.addEventListener('click',event=>{
  if(!event.target.closest('header') || event.target.closest('header a')) closeNavigation();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape') closeNavigation();
});
// Add verified profile URLs here when available.
const socialProfiles = [
  ['Facebook', '', '<circle cx="12" cy="12" r="10"/><path fill="white" d="M13.6 22v-8h2.7l.4-3h-3.1V9c0-1 .3-1.6 1.7-1.6H17V4.7c-.6-.1-1.5-.2-2.5-.2-2.6 0-4.2 1.6-4.2 4.3V11H8v3h2.3v8z"/>'],
  ['X', '', '<path d="M3 3h5.6L21 21h-5.6zM20 3l-6.9 8M11 13.4 4 21" fill="none" stroke="currentColor" stroke-width="1.8"/>'],
  ['Instagram', '', '<g stroke="currentColor" fill="none" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/></g><circle cx="17.6" cy="6.6" r="1.2"/>'],
  ['YouTube', '', '<rect x="1" y="4.5" width="22" height="15" rx="4"/><path fill="white" d="M10 8.5v7l6-3.5z"/>']
];
function socialIcon([name,url,shape]){
  const icon = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">${shape}</svg>`;
  return url ? `<a href="${url}" target="_blank" rel="noopener" aria-label="${name}">${icon}</a>`
    : `<span role="img" title="${name} · Coming soon" aria-label="${name} · Coming soon">${icon}</span>`;
}
const footerItems = items.filter(item=>!['School office','Teacher view','Parent view','Collections'].includes(item[0]));
document.querySelector('.site-footer').innerHTML=`
  <div class="wrap">
    <div class="foot-about"><div><a href="index.html">${logo}</a>
      <p>India Tech Samadhan brings admissions, attendance, fees and classroom updates together for schools and families.</p></div>
      <div class="foot-social" role="group" aria-label="Social media">${socialProfiles.map(socialIcon).join('')}</div></div>
    <div class="foot-links">
      <div><h3>Solutions</h3><div class="foot-solutions">${footerItems.map(item=>`<a href="features.html?feature=${encodeURIComponent(item[0])}">${item[0]}</a>`).join('')}</div></div>
      <div><h3>Quick Links</h3>${['about','why-school-erp','features','school-website','pricing','contact'].map(page=>pageLink(page)).join('')}<a href="index.html#questions">FAQs</a></div>
      <div><h3>Contact</h3><small>Sample details</small><p>India Tech Samadhan<br>Gwalior, Madhya Pradesh<br>hello@school.example</p>${pageLink('contact','Enquiry form →')}</div>
    </div>
    <div class="foot-base"><span>© India Tech Samadhan. All rights reserved.</span><a href="#top">Back to top ↑</a></div>
  </div>`;
const params = new URLSearchParams(location.search);
if(currentPage==='features'){
  const filters=document.querySelector('.filter-list');
  const field=document.getElementById('filter');
  const list=document.getElementById('features-list');
  let selected=groups.some(group=>group[0]===params.get('group'))?params.get('group'):'all';
  field.value=params.get('feature') || '';
  function displayFeatures(){
    const term=field.value.trim().toLowerCase();
    list.replaceChildren();
    for(const [id,,,records] of groups){
      if(selected!=='all' && selected!==id) continue;
      for(const [name,title,description] of records){
        if(![name,title,description].join(' ').toLowerCase().includes(term)) continue;
        const card=document.createElement('article');
        card.innerHTML=`<small>${name}</small><h3>${title}</h3><p>${description}</p><a href="index.html?tour=${encodeURIComponent(name)}">View walkthrough →</a>`;
        list.append(card);
      }
    }
    document.getElementById('empty').hidden=!!list.childElementCount;
    for(const button of filters.children) button.setAttribute('aria-pressed',String(button.value===selected));
  }
  ['All features',...categories].forEach((name,index)=>{
    const button=document.createElement('button');
    button.textContent=name;
    button.value=index?groups[index-1][0]:'all';
    button.onclick=()=>{
      selected=button.value;
      field.value='';
      displayFeatures();
    };
    filters.append(button);
  });
  field.oninput=displayFeatures;
  displayFeatures();
}
const requestForm=document.getElementById('request-form');
if(requestForm){
  const preview=document.getElementById('preview');
  for(const key of ['Plan','Topic']){
    const select=requestForm.elements.namedItem(key);
    const value=params.get(key.toLowerCase());
    if(select && [...select.options].some(option=>option.value===value)) select.value=value;
  }
  const date=requestForm.querySelector('input[type=date]');
  if(date) date.min=new Date().toLocaleDateString('sv-SE');
  requestForm.onsubmit=event=>{
    event.preventDefault();
    const summary=preview.querySelector('dl');
    summary.replaceChildren();
    for(const [label,value] of new FormData(requestForm)){
      if(!value.trim()) continue;
      const term=document.createElement('dt');
      const detail=document.createElement('dd');
      term.textContent=label;
      detail.textContent=value;
      summary.append(term,detail);
    }
    requestForm.hidden=true;
    preview.hidden=false;
    preview.querySelector('h3').focus();
  };
  preview.querySelector('button').onclick=()=>{
    preview.hidden=true;
    requestForm.hidden=false;
    requestForm.elements[0].focus();
  };
}
