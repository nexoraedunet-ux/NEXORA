// NEXORA | Public TRU Campus Life Reels. Keep IDs as strings.
(() => {
  'use strict';
  function mount() {
    const campus = document.getElementById('campus-experience');
    if (!campus || document.getElementById('nx-campus-gallery')) return;
    const ids = [...new Set(`
530361716234871 1659435937941475 1136991398870455 2762762170784114 1097091466032831 1754085415836243 948856230853009 2005034000361800 2985308825193239 715315488262802 1344773643723068
1439484900686651 810588811632768 1739401820788924 1024071803210268 2194489120971006 1223189289523427 1552200828807264 610567691799032 1799930524142084 496051923218679 610791934873541 1136278551542342 1117010073226281 1818282498908898 886155306702772 907550194468315 1132948791542182 933237411700959 1284156212720060
    `.trim().split(/\s+/))].filter(id => /^\d+$/.test(id) &&
      ![...campus.querySelectorAll('iframe')].some(frame => frame.src.includes(id)));
    if (!ids.length) return;
    const styles = document.createElement('style');
    styles.textContent = `
      #nx-campus-gallery {background:#fff;color:#10243b;padding:0 0 clamp(38px,5vw,78px);scroll-margin-top:100px}
      #nx-campus-gallery .nxv-inner {width:min(90%,1120px);margin:auto;border-top:1px solid #d5dce3;padding-top:32px}
      #nx-campus-gallery .nxv-head,#nx-campus-gallery .nxv-nav,#nx-campus-gallery figcaption {
        display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
      #nx-campus-gallery h2 {color:#10243b;font:700 clamp(26px,3vw,40px)/1.2 Georgia,serif;letter-spacing:-.02em;margin:0}
      #nx-campus-gallery .nxv-nav {gap:8px}
      #nx-campus-gallery .nxv-index {font:600 15px/1.5 system-ui,sans-serif;font-variant-numeric:tabular-nums;margin-right:6px}
      #nx-campus-gallery button {display:grid;place-items:center;width:46px;height:46px;border-radius:4px;border:1px solid #a4b2bf;
        background:white;color:#10243b;cursor:pointer;font:24px/1 system-ui,sans-serif}
      #nx-campus-gallery button:hover {background:#10243b;color:white}
      #nx-campus-gallery :focus-visible {outline:3px solid #782b3b;outline-offset:3px}
      #nx-campus-gallery .nxv-grid {display:grid;grid-template-columns:repeat(var(--nxv-cols),minmax(0,1fr));gap:clamp(16px,3vw,40px);margin-top:24px}
      #nx-campus-gallery figure {margin:0;min-width:0}
      #nx-campus-gallery iframe {display:block;width:100%;height:auto;aspect-ratio:267/476;background:#10243b;border:0;border-radius:6px}
      #nx-campus-gallery a.nxv-external {display:flex;flex-direction:column;justify-content:center;align-items:center;
        text-align:center;gap:16px;padding:15px;width:100%;aspect-ratio:267/476;background:#10243b;color:white;
        font:600 17px/1.55 system-ui,sans-serif;border-radius:6px}
      #nx-campus-gallery .nxv-external::before {content:"TRU CAMPUS LIFE";font:700 13px/1.5 system-ui,sans-serif;letter-spacing:.1em;color:#e5c895}
      #nx-campus-gallery figcaption {gap:4px;font:600 14px/1.5 system-ui,sans-serif;color:#44556a}
      #nx-campus-gallery a {display:inline-flex;align-items:center;min-height:44px;color:#782b3b;text-decoration:none;font:600 14px/1.5 system-ui,sans-serif}
      #nx-campus-gallery a:hover {text-decoration:underline;text-underline-offset:4px}
      #nx-campus-gallery .nxv-end {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-top:1px solid #d5dce3;margin-top:12px;padding-top:12px}
      @media(max-width:620px){#nx-campus-gallery .nxv-grid {max-width:340px;margin-inline:auto}
        #nx-campus-gallery .nxv-nav {width:100%} #nx-campus-gallery .nxv-index {margin-right:auto}
        #nx-campus-gallery .nxv-end .nxv-nav {width:auto}}
    `;
    document.head.append(styles);
    const section = document.createElement('section');
    section.id = 'nx-campus-gallery';
    section.setAttribute('aria-labelledby','nxv-heading');
    section.innerHTML = `
      <div class="nxv-inner">
        <div class="nxv-head"><h2 id="nxv-heading">TRU Campus Life</h2>
          <div class="nxv-nav"><span class="nxv-index" role="status" aria-atomic="true"></span></div>
        </div>
        <div class="nxv-intro">

    <h3>Myanmar Students’ Memories</h3>

    <p lang="my">
        ထွန်ဘူရီတက္ကသိုလ် (Thonburi University) နှင့်
        တရားဝင် ပညာရေးပူးပေါင်းဆောင်ရွက်မှု
        သဘောတူညီချက် (MOU) လက်မှတ်ရေးထိုးထားသည့်
        မြန်မာနိုင်ငံရှိ MRVT College မှတစ်ဆင့်
        University Foundation Program နှင့်
        University Pathway Program များကို ပြီးမြောက်ပြီး
        ထိုင်းနိုင်ငံတွင် တက္ကသိုလ်ပညာ
        ဆက်လက်သင်ယူနေကြသော မြန်မာကျောင်းသား၊
        ကျောင်းသူများ၏ အမှတ်တရပုံရိပ်များကို
        စုစည်းဖော်ပြထားပါတယ်။
    </p>

    <p lang="my">
        ကျောင်းသားဘဝရဲ့ ပျော်ရွှင်စရာအခိုက်အတန့်တွေ၊
        သင်ယူမှုအတွေ့အကြုံတွေနဲ့
        အမှတ်တရနေ့ရက်တွေကို အတူတကွ
        ဝင်ရောက်လေ့လာ ခံစားကြည့်လိုက်ပါ။
    </p>

</div>
        <div class="nxv-grid" id="nxv-grid"></div>
        <div class="nxv-end"><a href="https://www.facebook.com/people/TRU-Campus-Life/100088256215798/?sk=reels_tab" target="_blank" rel="noopener noreferrer">All Reels on Facebook ↗</a><div class="nxv-nav"></div></div>
      </div>`;
    campus.after(section);
    const grid = section.querySelector('.nxv-grid');
    const status = section.querySelector('.nxv-index');
    let start = 0, size = 0;
    function render() {
      const end = Math.min(start + size,ids.length);
      grid.replaceChildren();
      grid.style.setProperty('--nxv-cols',size);
      status.textContent = (start+1)+'–'+end+' / '+ids.length;
      ids.slice(start,end).forEach((id,i) => {
        const number = String(start+i+1).padStart(2,'0');
        const url = 'https://www.facebook.com/reel/'+id+'/';
        const figure = document.createElement('figure');
        const frame = document.createElement('iframe');
        frame.title = 'TRU Campus Life — Reel '+number;
        frame.loading = 'lazy';
        frame.width = '267';
        frame.height = '476';
        frame.allowFullscreen = true;
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; web-share; fullscreen';
        frame.src = 'https://www.facebook.com/plugins/video.php?height=476&href='+encodeURIComponent(url)+'&show_text=false&width=267&t=0';
        const caption = document.createElement('figcaption');
        caption.textContent = 'Reel '+number;
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Watch on Facebook ↗';
        link.setAttribute('aria-label','Watch Reel '+number+' on Facebook');
        caption.append(link);
        if (id === '1439484900686651' || id === '1117010073226281') {
          const external = link.cloneNode(true);
          external.className = 'nxv-external';
          external.textContent = 'Open Reel '+number+' on Facebook ↗';
          caption.textContent = 'Reel '+number+' · Facebook only';
          figure.append(external,caption);
        } else {
          figure.append(frame,caption);
        }
        grid.append(figure);
      });
    }
    section.querySelectorAll('.nxv-nav').forEach((bar,index) => {
      for (const direction of [-1,1]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = direction < 0 ? '←' : '→';
        button.setAttribute('aria-label',direction < 0 ? 'Previous videos' : 'Next videos');
        button.setAttribute('aria-controls',grid.id);
        button.addEventListener('click',() => {
          const pages = Math.ceil(ids.length / size);
          start = ((Math.floor(start/size)+direction+pages)%pages)*size;
          render();
          if (index && section.getBoundingClientRect().top < 0) {
            section.scrollIntoView({block:'start',behavior:'instant'});
            section.querySelectorAll('.nxv-nav')[0].querySelectorAll('button')[direction<0?0:1].focus({preventScroll:true});
          }
        });
        bar.append(button);
      }
    });
    function resize() {
      const count = matchMedia('(max-width:620px)').matches ? 1 : matchMedia('(max-width:950px)').matches ? 2 : 3;
      if (size === count) return;
      size = count;
      start = Math.floor(start/size)*size;
      render();
    }
    resize();
    window.addEventListener('resize',resize,{passive:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
