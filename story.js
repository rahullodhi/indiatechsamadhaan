if(new URLSearchParams(location.search).get('topic')==='Support'){
  document.querySelector('#schedule h2').innerHTML='Request <em>email support</em>';
  document.querySelector('.demo-banner').hidden=true;
  document.querySelectorAll('#request-form label').forEach(label=>{
    const input=label.querySelector('input,select,textarea');
    if(!input)return;
    if(['Students','Designation','Phone','City','State','Preferred date','Plan'].includes(input.name)){
      input.required=false;
      input.disabled=true;
      label.hidden=true;
    }
    if(input.name==='Message'){
      input.required=true;
      label.firstChild.textContent='How can we help? *';
      input.placeholder='Describe the task and what happened. Please leave out student details.';
    }
  });
}
const answer=document.querySelector('#answer');
if(answer){
  let result;
  function changeQuestion(){
    const a=4+Math.floor(Math.random()*8);
    let b=1+Math.floor(Math.random()*4);
    if(a+b===result) b++;
    result=a+b;
    document.querySelector('#sum').textContent='What is '+a+' + '+b+'?';
    answer.value='';
    answer.setCustomValidity('');
  }
  changeQuestion();
  document.querySelector('#refresh').onclick=()=>{changeQuestion();answer.focus()};
  answer.oninput=()=>answer.setCustomValidity(answer.value && answer.valueAsNumber!==result?'Check the sum and try again.':'');
}
const choices=document.querySelectorAll('.choices button');
for(const button of choices) button.onclick=()=>{
  for(const option of choices){
    option.setAttribute('aria-pressed',String(option===button));
    document.getElementById(option.getAttribute('aria-controls')).hidden=option!==button;
  }
};
const journey=document.querySelector('.journey');
if(journey){
  const [prev,next]=document.querySelectorAll('.journey-head button');
  const update=()=>{
    prev.disabled=journey.scrollLeft<2;
    next.disabled=journey.scrollLeft+journey.clientWidth>=journey.scrollWidth-2;
  };
  journey.onscroll=update;
  new ResizeObserver(update).observe(journey);
  [prev,next].forEach((button,i)=>button.onclick=()=>journey.scrollBy({left:(i?1:-1)*(journey.children[1].offsetLeft-journey.children[0].offsetLeft)}));
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      entry.target.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:700,easing:'ease-out'});
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.space,.impact article').forEach(el=>observer.observe(el));
}
