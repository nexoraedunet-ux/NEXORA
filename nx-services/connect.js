// Add after the existing scripts in index.html. Uses the original photos and styles.
(() => {
  const base = new URL('./',document.currentScript.src);
  const normalize = t=>t.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const routes = {
    'university information':['university.html','Explore TRU'],
    'academic programs':['programs.html','Explore Programs'],
    'scholarship opportunities':['scholarships.html','Find Scholarships'],
    'application management':['admissions.html#prepare','Prepare Application'],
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
      if(!a){
        if(card.querySelector('button') || card.closest('a'))continue;
        a=document.createElement('a');
        a.className='text-link';
        a.textContent=route[1]+' →';
        card.append(a);
      }
      a.href=new URL(route[0],base).href;
      a.removeAttribute('target');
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
