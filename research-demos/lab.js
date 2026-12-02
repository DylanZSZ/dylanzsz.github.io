import { demos as evidence } from './evidence.js';
import { demos as learning } from './learning.js';
import { demos as science } from './science.js';

const demos = { ...evidence, ...learning, ...science };
const order = ['failure', 'causal', 'memory', 'olive', 'measurement', 'gridrule'];
const summaries = {
  failure: 'Inspect the delivery', causal: 'Choose an experiment', memory: 'Follow the rewrite',
  olive: 'Choose when to help', measurement: 'Spend a small budget', gridrule: 'Plan before committing'
};
const escapeText = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

class ResearchDemo extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.single = demos[this.getAttribute('project')] ? this.getAttribute('project') : null;
    this.current = this.single || this.hashProject() || 'failure';
    const styles = order.map(key => demos[key].styles || '').join('\n');
    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="/research-demos/lab.css">
      <style>${styles}</style>
      <section class="rd-shell" aria-label="Interactive research demos">
        ${this.single ? '' : `<header class="rd-intro"><div><p class="rd-eyebrow">Research you can try</p><h2>Take an idea for a spin.</h2></div><p>Make a decision. See what changes.<br>Explore six projects through small experiments.</p></header>
        <div class="rd-tabs" role="tablist" aria-label="Choose a research demo">${order.map(key => `<button type="button" role="tab" id="rd-tab-${key}" data-project="${key}" aria-controls="rd-panel" aria-selected="false" tabindex="-1"><span>${escapeText(demos[key].label)}</span><small>${summaries[key]}</small></button>`).join('')}</div>`}
        <div class="rd-workspace">
          <header class="rd-demo-heading"><div><p class="rd-kind"></p><h${this.single ? '2' : '3'} id="rd-title"></h${this.single ? '2' : '3'}><p class="rd-description"></p></div><button class="rd-reset" type="button" aria-label="Restart this demo"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>Reset</button></header>
          <div id="rd-panel" class="rd-panel" role="${this.single ? 'region' : 'tabpanel'}" aria-labelledby="rd-title"></div>
          <footer class="rd-footer"><span class="rd-project-name"></span><a class="rd-read"></a></footer>
        </div>
      </section>`;
    this.panel = this.shadowRoot.querySelector('.rd-panel');
    this.tabs = [...this.shadowRoot.querySelectorAll('[data-project]')];
    this.tabs.forEach(button => {
      button.addEventListener('click', () => this.select(button.dataset.project, true));
      button.addEventListener('keydown', event => {
        let index = this.tabs.indexOf(button);
        if (event.key === 'ArrowRight') index = (index + 1) % this.tabs.length;
        else if (event.key === 'ArrowLeft') index = (index - 1 + this.tabs.length) % this.tabs.length;
        else if (event.key === 'Home') index = 0;
        else if (event.key === 'End') index = this.tabs.length - 1;
        else return;
        event.preventDefault();
        this.select(this.tabs[index].dataset.project, true);
        this.tabs[index].focus();
      });
    });
    this.shadowRoot.querySelector('.rd-reset').addEventListener('click', () => this.select(this.current));
    this.onHash = () => {
      const next = this.hashProject();
      if (!this.single && next) { this.select(next); this.scrollIntoView({ block: 'start' }); }
    };
    window.addEventListener('hashchange', this.onHash);
    const dark = window.matchMedia('(prefers-color-scheme: dark)');
    this.syncTheme = () => {
      const choice = document.documentElement.getAttribute('data-theme');
      // Follow the homepage's explicit theme; article pages keep their own light palette.
      this.setAttribute('data-theme', choice === 'dark' || (!choice && document.querySelector('.theme-toggle') && dark.matches) ? 'dark' : 'light');
    };
    this.themeObserver = new MutationObserver(this.syncTheme);
    this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    dark.addEventListener('change', this.syncTheme);
    this.darkMedia = dark;
    this.syncTheme();
    this.select(this.current);
    if (!this.single && this.hashProject()) requestAnimationFrame(() => this.scrollIntoView({ block: 'start' }));
  }
  hashProject() {
    const key = location.hash.replace(/^#demo-/, '');
    return location.hash.startsWith('#demo-') && demos[key] ? key : null;
  }
  select(key, updateHash = false) {
    if (this.cleanup) this.cleanup();
    this.cleanup = null;
    this.current = key;
    const spec = demos[key];
    this.tabs.forEach(button => {
      const selected = button.dataset.project === key;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    this.shadowRoot.querySelector('.rd-kind').textContent = spec.kind;
    this.shadowRoot.querySelector('#rd-title').textContent = spec.title;
    this.shadowRoot.querySelector('.rd-description').textContent = spec.description;
    this.shadowRoot.querySelector('.rd-project-name').textContent = spec.label;
    const read = this.shadowRoot.querySelector('.rd-read');
    read.href = this.single && this.getAttribute('continue') ? this.getAttribute('continue') : spec.readUrl;
    read.textContent = this.single ? 'Continue reading' : 'Explore the project';
    this.panel.setAttribute('aria-labelledby', this.single ? 'rd-title' : `rd-tab-${key}`);
    this.panel.replaceChildren();
    this.cleanup = spec.mount(this.panel) || null;
    if (updateHash) history.replaceState(null, '', `#demo-${key}`);
    this.dataset.activeProject = key;
  }
  disconnectedCallback() {
    if (this.cleanup) this.cleanup();
    this.themeObserver?.disconnect();
    this.darkMedia?.removeEventListener('change', this.syncTheme);
    window.removeEventListener('hashchange', this.onHash);
  }
}
customElements.define('research-demo', ResearchDemo);
