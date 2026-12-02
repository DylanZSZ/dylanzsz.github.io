/* Fixed scientific illustrations; the shared shell controls playback. */
const causalStyles = `
.ra-causal-board{width:100%;max-width:450px;margin:auto;display:grid;gap:5px;font-size:14px;line-height:1.3}
.ra-causal-readout{display:flex;justify-content:space-between;align-items:center;gap:8px;padding-bottom:5px;color:var(--ra-muted)}
.ra-causal-readout strong{color:var(--ra-accent);font-variant-numeric:tabular-nums}
.ra-causal-model{border:1px solid var(--ra-line);border-radius:12px;padding:5px 10px 0;background:var(--ra-paper)}
.ra-causal-model.match{border-color:var(--ra-accent);background:var(--ra-soft)}.ra-causal-model.rejected{border-color:var(--ra-coral);border-style:dashed}
.ra-causal-name{display:flex;justify-content:space-between;align-items:center;gap:8px;line-height:1.25}.ra-causal-name span{color:var(--ra-muted);font-variant-numeric:tabular-nums}.ra-causal-model.rejected .ra-causal-name b{color:var(--ra-coral)}
.ra-causal-graph{height:52px;position:relative;display:flex;justify-content:space-between;max-width:340px;margin:auto;padding-top:4px}
.ra-causal-graph svg{position:absolute;width:100%;height:49px;inset:4px 0 auto;overflow:visible}
.ra-causal-node{position:relative;width:36px;height:36px;border:1px solid var(--ra-line);border-radius:50%;background:var(--ra-paper);display:flex;align-items:center;justify-content:center;gap:4px;font-size:14px;z-index:1;font-variant-numeric:tabular-nums}
.ra-causal-node b{font-size:18px}.ra-causal-node.shift{border-color:var(--ra-accent);background:var(--ra-soft);color:var(--ra-accent)}.ra-causal-node.fail{border-color:var(--ra-coral);color:var(--ra-coral)}
.ra-causal-legend{font-size:14px;color:var(--ra-muted);line-height:1.35}
@media(prefers-reduced-motion:no-preference){.ra-causal-edge{stroke-dasharray:1;animation:ra-causal-flow .7s ease-out both}.ra-causal-node.respond{animation:ra-causal-response .7s ease-out both}@keyframes ra-causal-flow{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes ra-causal-response{from{box-shadow:0 0 0 7px var(--ra-soft)}to{box-shadow:0 0 0 0 transparent}}}
`;

function causalGraph(chain, index) {
  const shifted = index > 0;
  const predictions = index >= 2;
  const final = index === 3;
  const values = [2, shifted ? 4 : 2, shifted ? predictions ? chain ? 4 : 2 : '?' : 2];
  const color = shifted ? 'var(--ra-accent)' : 'var(--ra-muted)';
  const equation = `${shifted ? 'C = T + 2' : 'C = T'} · F = ${chain ? 'C' : 'T'}`;
  const connection = chain
    ? `<path class="${index === 2 ? 'ra-causal-edge' : ''}" pathLength="1" d="M173 22H250" stroke="${predictions ? color : 'var(--ra-line)'}"/><path d="m244 17 6 5-6 5" stroke="${predictions ? color : 'var(--ra-line)'}"/>`
    : '<path d="M22 41Q150 89 278 41" stroke="var(--ra-line)"/><path d="m270 40 8 1-3 8" stroke="var(--ra-line)"/>';
  return `<div class="ra-causal-model ${final ? chain ? 'match' : 'rejected' : ''}"><div class="ra-causal-name"><b>${chain ? 'Chain' : final ? 'Fork ×' : 'Fork'}</b><span>${equation}</span></div><div class="ra-causal-graph"><svg viewBox="0 0 300 63" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke-width="2"><path d="M46 22H126" stroke="${color}"/><path d="m120 17 6 5-6 5" stroke="${color}"/>${connection}</g></svg>${values.map((value,i) => `<span class="ra-causal-node ${shifted && i === 1 || predictions && chain && i === 2 ? 'shift' : ''} ${index === 2 && chain && i === 2 ? 'respond' : ''} ${final && !chain && i === 2 ? 'fail' : ''}"><span>${['T','C','F'][i]}</span><b>${value}</b></span>`).join('')}</div></div>`;
}

function causalFrame(index) {
  return `<div class="ra-causal-board" role="img" aria-label="Two toy causal models fit T equals C equals F equals 2. Shifting conductivity to 4 makes the chain predict frequency 4 and the fork predict frequency 2. Observing frequency 4 rules out the fork."><div class="ra-causal-readout"><span>${index === 0 ? 'Observed: T = C = F = 2' : index === 3 ? 'Observed: T 2 · C 4 · F 4' : 'Intervention: C = T + 2'}</span><strong>${index === 0 ? 'Both fit' : index === 3 ? 'Chain fits' : 'T = U = 2'}</strong></div>${causalGraph(true,index)}${causalGraph(false,index)}<div class="ra-causal-legend">Normalized values · T = U</div></div>`;
}

const gridStyles = `
.ra-grid-board{display:grid;gap:7px;width:100%;max-width:410px;margin:auto;font-size:14px}
.ra-grid-state{display:flex;align-items:center;justify-content:space-between;gap:8px;color:var(--ra-muted)}.ra-grid-state strong{color:var(--ra-accent)}.ra-grid-state.bad strong{color:var(--ra-coral)}.ra-grid-state.good strong{color:var(--ra-green)}
.ra-grid-board .ra-grid-map{width:100%;max-width:273px;max-height:156px;margin:auto;display:block;height:auto}
.ra-grid-legend{text-align:center;font-size:14px;color:var(--ra-muted);line-height:1.3}
@media(prefers-reduced-motion:no-preference){.ra-grid-route{stroke-dasharray:1;animation:ra-grid-travel .7s ease-out both}@keyframes ra-grid-travel{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}}
`;
const gridLayout = ['#######','##D####','S.K..GE','.....##','#######'];
const gridStates = [
  {position:[2,2], keyTaken:true, sideOpen:false, gateOpen:false, inventory:'Key held', route:'M25 100H125'},
  {position:[2,1], keyTaken:true, sideOpen:true, gateOpen:false, inventory:'Key spent', route:'M125 100V60'},
  {position:[0,2], keyTaken:false, sideOpen:false, gateOpen:false, inventory:'Key available', route:''},
  {position:[5,2], keyTaken:true, sideOpen:false, gateOpen:true, inventory:'Gate opened', route:'M25 100H275'},
  {position:[6,2], keyTaken:true, sideOpen:false, gateOpen:true, inventory:'Exit reached', route:'M275 100H325'}
];
function gridFrame(index) {
  const state = gridStates[index];
  const color = index === 1 ? 'var(--ra-coral)' : index >= 3 ? 'var(--ra-green)' : 'var(--ra-accent)';
  const cells = gridLayout.map((row,y) => [...row].map((cell,x) => {
    const wall = cell === '#';
    const key = cell === 'K' && !state.keyTaken;
    const side = cell === 'D';
    const gate = cell === 'G';
    const exit = cell === 'E';
    const open = side && state.sideOpen || gate && state.gateOpen;
    const player = state.position[0] === x && state.position[1] === y;
    const stroke = key ? 'var(--ra-accent)' : side ? 'var(--ra-coral)' : gate ? state.gateOpen ? 'var(--ra-green)' : 'var(--ra-accent)' : exit ? 'var(--ra-green)' : 'var(--ra-line)';
    const label = !player && (key || side || gate || exit) ? cell : '';
    return `<rect x="${x*50+4}" y="${y*40+4}" width="42" height="32" rx="5" fill="${wall ? 'var(--ra-line)' : key || exit ? 'var(--ra-soft)' : 'var(--ra-paper)'}" stroke="${wall ? 'none' : stroke}" stroke-width="${side || gate || exit ? 2 : 1}" ${wall ? 'opacity=".48"' : ''} ${open ? 'stroke-dasharray="4 3"' : ''}/>${label ? `<text x="${x*50+25}" y="${y*40+27}" fill="${stroke}" font-size="20" font-weight="650" text-anchor="middle">${label}</text>` : ''}`;
  }).join('')).join('');
  return `<div class="ra-grid-board" role="img" aria-label="A one-use key opens either a side door or the exit gate. Spending it on the side door makes the exit unreachable. An alternate route preserves the key for the exit gate."><div class="ra-grid-state ${index === 1 ? 'bad' : index >= 3 ? 'good' : ''}"><span>${index === 2 ? 'Alternate route' : 'One-use key'}</span><strong>${state.inventory}</strong></div><svg class="ra-grid-map" viewBox="0 0 350 200" aria-hidden="true">${cells}${state.route ? `<path class="ra-grid-route" pathLength="1" d="${state.route}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" opacity=".65"/>` : ''}<circle cx="${state.position[0]*50+25}" cy="${state.position[1]*40+20}" r="10" fill="${color}" stroke="var(--ra-paper)" stroke-width="3"/>${index === 1 ? '<path d="m267 92 16 16m0-16-16 16" fill="none" stroke="var(--ra-coral)" stroke-width="3"/>' : ''}</svg><div class="ra-grid-legend">D side door · G exit gate · E exit</div></div>`;
}

export const demos = {
  causal: {
    title:'Agreement is not a causal explanation.', label:'Causal Lab', kind:'Concept illustration',
    description:'Two mechanisms fit the same observations. One targeted intervention separates them.',
    readUrl:'/causal-lab-benchmark/', styles:causalStyles,
    stages:[
      {title:'The observations fit both graphs.',caption:'Temperature (T), conductivity (C), and frequency (F) all read 2. Both models fit: T = U, C = T, and either F = C or F = T.'},
      {title:'Change conductivity’s equation.',caption:'Keep T at 2 and shift C from T to T + 2. Conductivity becomes 4; the experiment now separates the predictions.'},
      {title:'Follow each model’s prediction.',caption:'The chain predicts F = C = 4. The fork predicts F = T = 2, despite the shift in conductivity.'},
      {title:'The response rules out the fork.',caption:'Observing F = 4 supports the chain and contradicts the fork. The intervention identifies what passive agreement could not.'}
    ], render:causalFrame
  },
  gridrule: {
    title:'A successful subgoal can destroy the plan.', label:'GridRule', kind:'Concept illustration',
    description:'An irreversible action can make a nearby success incompatible with the final goal.',
    readUrl:'/gridrule/', styles:gridStyles,
    stages:[
      {title:'One key. Two possible doors.',caption:'The agent collects the only key. Opening either the side door or the exit gate consumes it.'},
      {title:'The nearby door opens—and the task fails.',caption:'The side door is a completed subgoal, but it spends the key. The exit gate remains locked and the goal is unreachable.'},
      {title:'Rewind to compare a different plan.',caption:'The same layout starts again with the key unspent. This alternate route saves it for the required gate.'},
      {title:'Spend the key where the goal requires it.',caption:'The agent passes the side door, collects the key, and opens the exit gate. The path to the exit remains viable.'},
      {title:'Preserve the plan, then finish it.',caption:'The alternate route reaches the exit. The useful subgoal was the one that preserved a path to completion.'}
    ], render:gridFrame
  }
};
