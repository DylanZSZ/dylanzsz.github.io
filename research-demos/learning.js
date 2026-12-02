/* Automatic, illustrative storyboards. Playback belongs to the shared shell. */
const oliveStyles = `
.ra-olive-board{display:grid;gap:9px;width:100%;max-width:470px;margin:auto;font-size:14px;line-height:1.2}
.ra-olive-price{display:flex;align-items:center;justify-content:center;gap:9px;color:var(--ra-muted)}
.ra-olive-price strong{font-size:25px;color:var(--ra-ink);font-variant-numeric:tabular-nums}
.ra-olive-price span{display:flex;align-items:center;gap:4px}
.ra-olive-row{display:grid;grid-template-columns:52px minmax(0,1fr) 40px;align-items:center;gap:6px;min-height:54px;padding:8px;border:1px solid var(--ra-line);border-radius:12px;background:var(--ra-paper)}
.ra-olive-row>strong{font-size:23px;font-variant-numeric:tabular-nums;text-align:right}
.ra-olive-row small{display:block;margin-top:3px;font-size:14px;color:var(--ra-muted)}
.ra-olive-row.bad{border-color:var(--ra-coral)}.ra-olive-row.bad>strong{color:var(--ra-coral)}
.ra-olive-row.teacher{background:var(--ra-soft);border-color:var(--ra-accent)}.ra-olive-row.teacher>strong{color:var(--ra-accent)}
.ra-olive-row.context{opacity:.55;border-style:dashed}.ra-olive-row.wait{color:var(--ra-muted);border-style:dashed}
.ra-olive-mask{display:flex;justify-content:space-between;gap:8px;font-size:14px;color:var(--ra-muted)}
.ra-olive-mask strong{color:var(--ra-accent)}
@media(prefers-reduced-motion:no-preference){.ra-olive-row.arrive{animation:ra-olive-continue .7s ease-out both}@keyframes ra-olive-continue{from{opacity:.25;transform:translateX(-10px)}to{opacity:1;transform:none}}}
`;

function oliveFrame(index) {
  const wrong = index >= 1;
  const teacher = index >= 2;
  const mask = index === 3;
  return `<div class="ra-olive-board" role="img" aria-label="A student discounts an 80-dollar jacket to 60 dollars but computes tax on 80. A teacher corrects the final price from 68 to 66 dollars. Only the teacher continuation receives training loss.">
    <div class="ra-olive-price"><strong>$80</strong><span>25% off <b>→</b></span><strong>$60</strong><span>10% tax</span></div>
    <div class="ra-olive-row ${wrong ? 'bad' : ''} ${mask ? 'context' : ''}"><b>Student</b><span>${wrong ? '10% × $80 = $8<small>Original price</small>' : '$80 − $20 = $60<small>Discount applied</small>'}</span><strong>${wrong ? '$68' : '$60'}</strong></div>
    <div class="ra-olive-row ${teacher ? 'teacher' : 'wait'} ${index === 2 ? 'arrive' : ''}"><b>Teacher</b><span>${teacher ? '10% × $60 = $6<small>Same prefix</small>' : 'Continuation<small>Same prefix</small>'}</span><strong>${teacher ? '$66' : '—'}</strong></div>
    <div class="ra-olive-mask"><span>${mask ? 'Student: loss off' : 'Discount → tax → total'}</span>${mask ? '<strong>Teacher: loss on</strong>' : ''}</div>
  </div>`;
}

const candidates = [
  { id:'A', proxy:92, target:58 }, { id:'B', proxy:88, target:64 },
  { id:'C', proxy:82, target:90 }, { id:'D', proxy:76, target:72 },
  { id:'E', proxy:71, target:86 }, { id:'F', proxy:65, target:60 }
];
const targetOrder = [...candidates].sort((a,b) => b.target - a.target);
const measurementStyles = `
.ra-measure-board{width:100%;max-width:440px;margin:auto;display:grid;gap:9px;font-size:14px;line-height:1.3}
.ra-measure-heading{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:650}
.ra-measure-heading span:last-child{color:var(--ra-muted);font-weight:450}
.ra-measure-bars{display:grid;gap:8px}.ra-measure-bar{display:grid;grid-template-columns:20px minmax(0,1fr) 27px;align-items:center;gap:10px;height:19px;font-variant-numeric:tabular-nums}
.ra-measure-bar b:last-child{text-align:right}.ra-measure-bar.winner{color:var(--ra-accent)}
.ra-measure-track{height:9px;background:var(--ra-line);border-radius:10px;overflow:hidden}
.ra-measure-track i{display:block;height:100%;border-radius:10px;background:var(--ra-muted);opacity:.36;transform-origin:left}
.ra-measure-bar.winner i{background:var(--ra-accent);opacity:1}.ra-measure-bar.loser{color:var(--ra-coral)}.ra-measure-bar.loser i{background:var(--ra-coral);opacity:1}
.ra-measure-foot{font-size:14px;color:var(--ra-muted);display:flex;justify-content:space-between;gap:8px}
.ra-measure-rank{display:grid;grid-template-columns:59px minmax(0,1fr) 59px;gap:4px;height:144px}
.ra-measure-rank ol{list-style:none;padding:0;margin:0}.ra-measure-rank li{height:24px;display:flex;align-items:center;justify-content:space-between;font-variant-numeric:tabular-nums;color:var(--ra-muted)}
.ra-measure-rank li.a{color:var(--ra-coral)}.ra-measure-rank li.c{color:var(--ra-accent)}
.ra-measure-rank svg{width:100%;height:144px;overflow:visible}
@media(prefers-reduced-motion:no-preference){.ra-measure-bars.reveal i{animation:ra-measure-grow .7s ease-out both}.ra-measure-rank path.highlight{stroke-dasharray:1;animation:ra-measure-line .7s ease-out both}@keyframes ra-measure-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes ra-measure-line{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}}
`;

function measurementFrame(index) {
  const target = index === 2;
  const score = target ? 'target' : 'proxy';
  const ranking = index === 3;
  const list = order => `<ol>${order.map(c => `<li class="${c.id.toLowerCase()}"><b>${c.id}</b><span>${c[order === candidates ? 'proxy' : 'target']}</span></li>`).join('')}</ol>`;
  const graph = `<div class="ra-measure-rank">${list(candidates)}<svg viewBox="0 0 300 144" preserveAspectRatio="none" aria-hidden="true">${candidates.map((c,i) => {
    const j = targetOrder.findIndex(v => v.id === c.id);
    const highlight = c.id === 'A' || c.id === 'C';
    const color = c.id === 'A' ? 'var(--ra-coral)' : c.id === 'C' ? 'var(--ra-accent)' : 'var(--ra-line)';
    return `<path class="${highlight ? 'highlight' : ''}" pathLength="1" d="M2 ${12+i*24} C110 ${12+i*24} 190 ${12+j*24} 298 ${12+j*24}" fill="none" stroke="${color}" stroke-width="${highlight ? 3 : 1.5}"/>`;
  }).join('')}</svg>${list(targetOrder)}</div>`;
  const bars = `<div class="ra-measure-bars ${index === 0 || target ? 'reveal' : ''}">${candidates.map(c => `<div class="ra-measure-bar ${(target && c.id === 'C') || (!target && index === 1 && c.id === 'A') ? 'winner' : ''} ${target && c.id === 'A' ? 'loser' : ''}"><b>${c.id}</b><span class="ra-measure-track"><i style="width:${c[score]}%"></i></span><b>${c[score]}</b></div>`).join('')}</div>`;
  return `<div class="ra-measure-board" role="img" aria-label="Illustrative recipe scores. A leads the proxy with 92 but scores 58 on the target. C scores 82 on the proxy and wins the target with 90."><div class="ra-measure-heading"><span>${ranking ? 'Proxy rank' : target ? 'Target evaluation' : 'Proxy evaluation'}</span><span>${ranking ? 'Target rank' : index === 1 ? 'A leads' : target ? 'C wins' : 'Six recipes'}</span></div>${ranking ? graph : bars}<div class="ra-measure-foot"><span>Illustrative scores · 0–100</span></div></div>`;
}

export const demos = {
  olive: {
    title: 'Learn from the point of failure.', label:'OLIVE', kind:'Worked example',
    description:'The teacher continues a student’s own attempt, turning its mistake into a useful training context.',
    readUrl:'/olive/#method', styles:oliveStyles,
    stages:[
      {title:'The student gets the discount right.',caption:'An $80 jacket becomes $60 after a 25% discount. Tax must apply to the discounted price.'},
      {title:'Then it taxes the wrong amount.',caption:'Using $80 as the tax base produces $8 in tax and an incorrect $68 total.'},
      {title:'The teacher repairs the continuation.',caption:'Given the same student prefix, the teacher corrects the tax to $6 and completes the answer: $66.'},
      {title:'Train on the teacher’s next steps.',caption:'The prompt and student prefix supply context. Only the teacher continuation receives training loss.'}
    ], render:oliveFrame
  },
  measurement: {
    title:'The proxy winner can lose the target.', label:'Measurement', kind:'Concept illustration',
    description:'A reliable measurement can still rank experiments by the wrong objective.',
    readUrl:'/measurement-bottleneck/#collapse', styles:measurementStyles,
    stages:[
      {title:'A cheap proxy ranks six recipes.',caption:'In this illustrative example, proxy scores span 65–92 on a 0–100 scale.'},
      {title:'The proxy selects recipe A.',caption:'A leads with 92. C ranks third with 82, so a proxy-only selection would pass it over.'},
      {title:'The target reverses the decision.',caption:'Target evaluation gives A just 58 and C a leading 90. These scores illustrate the selection problem.'},
      {title:'Better proxy scores can mean worse choices.',caption:'A falls from first to last; C rises from third to first. The target ranking changes which experiment should advance.'}
    ], render:measurementFrame
  }
};
