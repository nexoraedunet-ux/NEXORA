(() => {
  const imageBase = new URL('../images/story/', document.currentScript.src);
  function mount() {
    if (document.getElementById('nx-story')) return;
    const next = document.getElementById('services') || document.querySelector('main .services');
    const about = document.getElementById('about');
    if (!next && !about) return;
    const host = document.createElement('div');
    host.id = 'nx-story';
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = `
    <style>
      :host{display:block;scroll-margin-top:100px}
      *{box-sizing:border-box}
      section{background:#faf8f3;color:#13273b;padding:clamp(32px,6vw,88px) 5%;font:16px/1.5 Arial,sans-serif;text-align:left;letter-spacing:normal;text-transform:none}
      .layout{max-width:1080px;margin:auto;display:grid;grid-template-columns:40% 1fr;gap:8%;align-items:center}
      figure{margin:0;min-width:0}
      .portrait{position:relative;container-type:inline-size;background:#fda069}
      img{display:block;width:100%;height:auto;aspect-ratio:746/1182;object-fit:cover;object-position:center top}
      .identity{position:absolute;top:4%;left:7%;right:7%;color:#221c20;font-size:4cqw;line-height:1.35}
      .identity strong{display:block;font:700 8.5cqw/1.15 Georgia,serif;margin-bottom:1.3cqw}
      figcaption{display:flex;align-items:center;gap:8px;padding-top:12px}
      output{margin-right:auto;letter-spacing:.1em;font:15px Arial,sans-serif}
      button{display:grid;place-items:center;background:transparent;color:#13273b;border:1px solid #9ca5aa;width:44px;height:44px;cursor:pointer;border-radius:3px;font:24px Arial,sans-serif}
      button:hover{background:#13273b;color:white}
      button:focus-visible{outline:3px solid #7a283b;outline-offset:2px}
      h2{font:normal clamp(38px,4.7vw,66px)/1.06 Georgia,serif;letter-spacing:-.035em;margin:0 0 28px}
      h2 span{display:block;color:#782b3b}
      p{font:16px/2.1 "Noto Sans Myanmar","Myanmar Text",sans-serif;margin:0 0 18px;color:#26384a}
      footer{border-top:1px solid #c8c5bb;padding-top:18px;margin-top:28px;font-size:15px}
      footer strong{display:block;font: bold 22px/1.5 Georgia,serif}
      @media(max-width:760px){.layout{display:flex;flex-direction:column;gap:28px}figure{width:min(100%,400px)}article{max-width:540px}h2{font-size:clamp(34px,9vw,48px)}}
    </style>
    <section aria-labelledby="story-title"><div class="layout">
      <figure lang="en">
        <div class="portrait">
          <img width="746" height="1182" loading="lazy">
          <div class="identity"><strong>SHIN HTET</strong>Digital Business Computer</div>
        </div>
        <figcaption><output aria-live="polite"></output>
          <button type="button" aria-label="Previous portrait">←</button>
          <button type="button" aria-label="Next portrait">→</button>
        </figcaption>
      </figure>
      <article lang="my">
        <h2 id="story-title" lang="en">The Story Behind <span>NEXORA</span></h2>
        <p>ကျွန်တော်က ထွန်ဘူရီတက္ကသိုလ်မှာ Digital Business Computer ဘာသာရပ်ကို သင်ယူနေတဲ့ Shin Htet ပါ။</p>
        <p>ထိုင်းမှာ ကျောင်းတက်ဖို့ စဉ်းစားတဲ့အခါ ဘယ်မေဂျာကို ရွေးရမလဲ၊ ကျောင်းလျှောက်ဖို့ ဘာတွေ ပြင်ဆင်ရမလဲ၊ ကျောင်းတက်ရင်း အလုပ်သင်အတွေ့အကြုံ ဘယ်လိုရနိုင်မလဲဆိုတဲ့ မေးခွန်းတွေ ရှိတတ်ပါတယ်။</p>
        <p>ဒီမေးခွန်းတွေအတွက် အဖြေတွေကို ကျောင်းသားတွေ တစ်နေရာတည်းမှာ ရှာဖွေနိုင်စေချင်လို့ ကျွန်တော့်ရဲ့ နောက်ဆုံးနှစ် ပရောဂျက်အဖြစ် NEXORA ကို ဖန်တီးခဲ့ပါတယ်။</p>
        <footer lang="en"><strong>Shin Htet</strong>Creator of NEXORA</footer>
      </article>
    </div></section>`;
    const photo = root.querySelector('img');
    let index = 0;
    function show(i) {
      index = (i + 2) % 2;
      photo.src = new URL('shin-htet-0' + (index+1) + '.jpeg', imageBase).href;
      photo.alt = index ? 'Shin Htet in his university uniform' : 'Shin Htet adjusting his tie';
      root.querySelector('output').textContent = '0' + (index+1) + ' / 02';
    }
    root.querySelectorAll('button').forEach((button,i) =>
      button.addEventListener('click', () => show(index + (i ? 1 : -1))));
    show(0);
    if (next) next.before(host); else about.after(host);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',mount);
  else mount();
})();
