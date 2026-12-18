(()=>{
  document.querySelectorAll('.module-map button').forEach(button=>{
    const item=items.find(entry=>entry[0]===button.dataset.guide);
    button.onclick=()=>openFilm(item);
  });
  if(!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting)entry.target.classList.add('map-visible');
      else entry.target.classList.remove('map-visible');
    }
  },{threshold:0.16});
  document.querySelectorAll('.module-map,.tool-map').forEach(map=>observer.observe(map));
})();
