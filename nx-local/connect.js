// Add after the existing scripts in index.html. Uses the original photos and styles.
(() => {
  const base = new URL('./',document.currentScript.src);
  const normalize = t=>t.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const routes = {
    'campus life':['campus.html','Explore Campus Life'],
   'history of thonburi university':['university.html','Explore History'],
    'academic programs':['programs.html','Explore Programs'],
    'scholarship opportunities':['scholarships.html','Find Scholarships'],
   'application management':['admissions.html','Explore Admissions'],
    'university history':['history.html','Discover History'],
    'faculties programs':['programs.html','Explore Programs'],
    'admissions':['admissions.html','Get Admission Guidance'],
    'business management':['programs.html?group=business','Explore Business'],
    'technology computing':['programs.html?group=technology','Explore Technology'],
    'engineering innovation':['programs.html?group=engineering','Explore Engineering'],
    'discover':['programs.html','Find a Program'],
    'prepare':['admissions.html#prepare','View Checklist'],
    'apply':['admissions.html#apply','Application Guide']
  };
  function connect(){
    // Route existing homepage links to the matching NEXORA section.
    const labels = new Map([
      ['discover universities','university'],['discover thonburi university','university'],
      ['explore tru','university'],['discover history','history'],['explore programs','programs'],
      ['explore campus life','campus'],['get admission guidance','admissions'],
      ['find scholarships','scholarships']
    ]);
    for (const a of document.querySelectorAll('a[href]')){
      const raw = a.getAttribute('href');
      const label = normalize(a.textContent);
      let page = labels.get(label);
      if (!page && /tru-center[.]html|tru[.]html$|tru-info[/]|thonburi-u[.]ac[.]th|TRU[.]Thonburi/i.test(raw)){
        const hint = label+' '+raw.toLowerCase();
        page = /history|abouttru[/]ass/.test(hint)?'history':
          /scholar|trusc/.test(hint)?'scholarships':
          /admission|register/.test(hint)?'admissions':
          /contact/.test(hint)?'contact':
          /campus|facebook/.test(hint)?'campus':
          /business|engineering|faclearning|program/.test(hint)?'programs':'university';
      }
      if (page){
        a.href=new URL(page+'.html',base).href;
        a.removeAttribute('target');
        a.removeAttribute('onclick');
      }
    }
    const headings = document.querySelectorAll('h3,h4');
    for (const h of headings){
      const key=normalize(h.textContent);
      let card=h.closest('article,[class*="-card"],[class*="-step"]');
      if(!card || card.querySelectorAll('h3,h4').length!==1) card=h.parentElement;
      if(!card || card.querySelectorAll('h3,h4').length!==1) continue;
      let route=routes[key];
      if(!route && card.closest('#scholarships') && !card.closest('#services')){
        route=['scholarships.html#enquiry','Check availability'];
      }
      if(!route) continue;
      let a=h.closest('a') || card.querySelector('a.text-link,a.service-link,a[href]');
      if (key === 'university information' && !a) {
    const original = [...card.querySelectorAll('span, button')]
        .find(el => normalize(el.textContent) === 'discover universities');

    if (original) {
        a = document.createElement('a');
        a.className = original.className;
        a.innerHTML = original.innerHTML;
        original.replaceWith(a);
    }
}
      if(!a){
        if(card.querySelector('button') || card.closest('a'))continue;
        a=document.createElement('a');
        a.className='text-link';
        a.textContent=route[1]+' →';
        card.append(a);
      }
      a.href=new URL(route[0],base).href;
      a.removeAttribute('target');
      a.removeAttribute('onclick');
      if(key==='campus life') a.querySelectorAll('[data-lucide="facebook"],.lucide-facebook').forEach(icon=>icon.remove());
      if(key==='university information'){
        const p=card.querySelector('h3 ~ p,h4 ~ p');
        if(p){p.lang='my'; p.textContent='ထွန်ဘူရီတက္ကသိုလ်ရဲ့ သမိုင်းကြောင်း၊ ကျောင်းဝင်းနဲ့ ကျောင်းသားဘဝကို လေ့လာပါ။';}
        const label=[...a.childNodes].find(n=>n.nodeType===3 && /discover universit/i.test(n.textContent));
        if(label) label.textContent=label.textContent.replace(/discover universit(?:ies|y)/i,'Explore TRU');
      }
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',connect,{once:true});
  else connect();
})();
