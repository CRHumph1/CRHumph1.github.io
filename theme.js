(function(){
  const root=document.documentElement;
  let saved=null;
  try {saved=localStorage.getItem('crh-theme')}catch(e){}
  if(saved==='midnight'||saved==='field') root.dataset.theme=saved;
  else root.dataset.theme='field';
  document.addEventListener('DOMContentLoaded',()=>{
    const button=document.querySelector('[data-theme-toggle]');
    const update=()=>{const dark=root.dataset.theme==='midnight';button.setAttribute('aria-pressed',String(dark));button.querySelector('[data-theme-label]').textContent=dark?'Field notes':'Midnight';button.setAttribute('aria-label',dark?'Switch to Field Notes colour scheme':'Switch to Midnight colour scheme')};
    update();
    button.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='midnight'?'field':'midnight';try{localStorage.setItem('crh-theme',root.dataset.theme)}catch(e){}update()});
  });
})();
