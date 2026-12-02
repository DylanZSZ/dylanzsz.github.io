import { demos as evidence } from './evidence.js';
import { demos as learning } from './learning.js';
import { demos as science } from './science.js';

const demos = { ...evidence, ...learning, ...science };
const order = ['failure', 'causal', 'memory', 'olive', 'measurement', 'gridrule'];
const escapeText = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

class ResearchDemo extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({mode:'open'});
    this.single = demos[this.getAttribute('project')] ? this.getAttribute('project') : null;
    this.keys = this.single ? [this.single] : order;
    this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.dark = window.matchMedia('(prefers-color-scheme: dark)');
    this.shadowRoot.innerHTML = `<link rel="stylesheet" href="/research-demos/lab.css?v=autoplay-20261202"><style>${this.keys.map(key=>demos[key].styles||'').join('\n')}</style>
      <section class="ra-showcase ${this.single?'single':''}" aria-label="Research demonstrations">
      ${this.single?'':`<header class="ra-intro"><p class="ra-eyebrow">A closer look</p><h2>Research, in motion.</h2><p>The ideas behind six projects, shown step by step.</p></header>`}
      <div class="ra-gallery">${this.keys.map(key=>{
        const spec=demos[key];
        return `<article class="ra-card" data-project="${key}" aria-labelledby="title-${key}">
          <header class="ra-card-head"><p class="ra-kind">${escapeText(spec.kind)}</p><h${this.single?'2':'3'} id="title-${key}">${escapeText(spec.title)}</h${this.single?'2':'3'}><p class="ra-description">${escapeText(spec.description)}</p></header>
          <figure class="ra-film" aria-label="${escapeText(spec.description)}"><div class="ra-visual" aria-hidden="true"></div><figcaption class="ra-caption" aria-live="off">${spec.stages.map(stage=>`<div class="ra-caption-stage" aria-hidden="true"><strong>${escapeText(stage.title)}</strong><p>${escapeText(stage.caption)}</p></div>`).join('')}</figcaption></figure>
          <div class="ra-progress" aria-hidden="true">${spec.stages.map(()=>'<span><i></i></span>').join('')}</div>
          <footer class="ra-card-foot"><span>${escapeText(spec.label)}</span><a href="${escapeText(this.single&&this.getAttribute('continue')?this.getAttribute('continue'):spec.readUrl)}">${this.single?'Continue reading':'Read the project'}</a></footer>
        </article>`;
      }).join('')}</div></section>`;
    this.cards = [...this.shadowRoot.querySelectorAll('.ra-card')].map((element,index)=>({element,key:element.dataset.project,index,stage:0,visible:false,timer:null,progress:null}));
    this.dataset.view='automatic';
    this.dataset.activeProject=this.single||'all';
    this.onMotion = () => {
      this.cards.forEach(card=>{
        this.stop(card);
        this.paint(card);
        this.schedule(card);
      });
    };
    this.observer = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        const card=this.cards.find(card=>card.element===entry.target);
        if(!card)return;
        card.visible=entry.isIntersecting;
        if(card.visible)this.schedule(card);else this.stop(card);
      });
    },{threshold:.12});
    this.cards.forEach(card=>{
      this.paint(card);
      this.observer.observe(card.element);
    });
    this.onVisibility=()=>this.cards.forEach(card=>document.hidden?this.stop(card):this.schedule(card));
    this.onHash=()=>{
      const key=location.hash.startsWith('#demo-')?location.hash.slice(6):null;
      const card=this.cards.find(card=>card.key===key);
      if(card)card.element.scrollIntoView({block:'center',behavior:'instant'});
    };
    this.syncTheme=()=>{
      const explicit=document.documentElement.getAttribute('data-theme');
      const isDark=explicit==='dark'||(!explicit&&document.querySelector('.theme-toggle')&&this.dark.matches);
      this.setAttribute('data-theme',isDark?'dark':'light');
    };
    this.themeObserver=new MutationObserver(this.syncTheme);
    this.themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    this.dark.addEventListener('change',this.syncTheme);
    this.motion.addEventListener('change',this.onMotion);
    document.addEventListener('visibilitychange',this.onVisibility);
    window.addEventListener('hashchange',this.onHash);
    this.syncTheme();
    requestAnimationFrame(this.onHash);
  }
  paint(card) {
    const spec=demos[card.key];
    const visual=card.element.querySelector('.ra-visual');
    visual.getAnimations().forEach(animation=>animation.cancel());
    visual.innerHTML=spec.render(card.stage);
    if(!this.motion.matches)visual.animate([{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:500,easing:'ease-out'});
    card.element.querySelectorAll('.ra-caption-stage').forEach((caption,index)=>{
      const active=index===card.stage;
      caption.classList.toggle('active',active);
      caption.setAttribute('aria-hidden',String(!active));
    });
    card.element.querySelectorAll('.ra-progress span').forEach((bar,index)=>{
      bar.classList.toggle('passed',index<card.stage);
      bar.classList.toggle('current',index===card.stage);
    });
    card.element.dataset.stage=String(card.stage);
  }
  schedule(card) {
    if(card.timer!==null||!card.visible||document.hidden)return;
    const last=card.stage===demos[card.key].stages.length-1;
    const stage=demos[card.key].stages[card.stage];
    const readingTime=`${stage.title} ${stage.caption}`.trim().split(/\s+/).length*230;
    const duration=Math.max(last?8000:6000,readingTime)+card.index*100;
    card.progress?.cancel();
    if(!this.motion.matches){
      card.progress=card.element.querySelector('.ra-progress .current i').animate(
        [{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration,easing:'linear',fill:'forwards'}
      );
    }
    card.timer=window.setTimeout(()=>{
      card.timer=null;
      card.stage=(card.stage+1)%demos[card.key].stages.length;
      this.paint(card);
      this.schedule(card);
    },duration);
  }
  stop(card) {
    if(card.timer!==null)window.clearTimeout(card.timer);
    card.timer=null;
    card.progress?.cancel();
    card.progress=null;
  }
  disconnectedCallback() {
    this.cards?.forEach(card=>this.stop(card));
    this.observer?.disconnect();
    this.themeObserver?.disconnect();
    this.dark?.removeEventListener('change',this.syncTheme);
    this.motion?.removeEventListener('change',this.onMotion);
    document.removeEventListener('visibilitychange',this.onVisibility);
    window.removeEventListener('hashchange',this.onHash);
  }
}
customElements.define('research-demo',ResearchDemo);
