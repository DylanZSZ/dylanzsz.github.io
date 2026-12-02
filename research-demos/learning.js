/* Small, self-contained explanations of the research ideas. */
const learningStyles = `
.rd-olive-task { font-size:1.08rem; line-height:1.6; margin:0 0 1rem }
.rd-olive-task strong { color:var(--rd-accent) }
.rd-olive-lines { list-style:none; padding:0; margin:.8rem 0; display:grid; gap:.65rem }
.rd-olive-line { display:grid; grid-template-columns:1.65rem 1fr; align-items:start; gap:.6rem; padding:.7rem .8rem; border:1px solid var(--rd-line); border-radius:10px; background:var(--rd-paper) }
.rd-olive-line b { color:var(--rd-muted); font-size:.8rem; padding-top:.15rem }
.rd-olive-line p { margin:0; line-height:1.5 }
.rd-olive-line.teacher { border-color:var(--rd-accent); background:var(--rd-soft) }
.rd-olive-line.teacher b { color:var(--rd-accent) }
.rd-olive-line.context { opacity:.62; border-style:dashed }
.rd-olive-wait { min-height:150px; display:grid; align-content:center; text-align:center; color:var(--rd-muted); padding:1rem }
.rd-olive-wait svg { width:88px; margin:0 auto .8rem }
.rd-olive-mask { display:flex; flex-wrap:wrap; gap:.5rem; padding:.8rem 0 }
.rd-olive-mask span { padding:.5rem .8rem; border:1px dashed var(--rd-line); border-radius:8px; color:var(--rd-muted); font-size:.85rem }
.rd-olive-mask .learn { border:1px solid var(--rd-accent); color:var(--rd-accent); background:var(--rd-soft) }
.rd-measure-budget { display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap; margin:0 0 1rem }
.rd-measure-credits { display:flex; gap:4px; margin-top:.5rem }
.rd-measure-credits i { display:block; width:12px; height:18px; border:1px solid var(--rd-accent); border-radius:3px; background:var(--rd-accent) }
.rd-measure-credits i.spent { background:transparent; opacity:.25 }
.rd-measure-candidates { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:.75rem }
.rd-measure-candidate { border:1px solid var(--rd-line); border-radius:14px; padding:1rem; background:var(--rd-paper); min-width:0 }
.rd-measure-candidate.selected { border:2px solid var(--rd-accent); padding:calc(1rem - 1px) }
.rd-measure-candidate.winner { background:var(--rd-soft) }
.rd-measure-name { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:.4rem; margin-bottom:.65rem }
.rd-measure-name strong { font-size:1.15rem }
.rd-measure-score { display:grid; grid-template-columns:3rem 1fr 2rem; align-items:center; gap:.4rem; font-size:.875rem; margin:.65rem 0 }
.rd-measure-score b { text-align:right; font-variant-numeric:tabular-nums; color:var(--rd-ink) }
.rd-measure-track { height:7px; border-radius:5px; background:var(--rd-line); overflow:hidden }
.rd-measure-track i { display:block; height:100%; border-radius:5px; background:var(--rd-accent) }
.rd-measure-score.target i { background:var(--rd-green) }
.rd-measure-buttons { display:grid; grid-template-columns:1fr 1fr; gap:.35rem; margin-top:.8rem }
.rd-measure-buttons button { padding:.5rem .35rem; font-size:.875rem; min-height:44px }
.rd-measure-buttons .pick { grid-column:1/-1 }
.rd-measure-explainer { margin:.85rem 0 0; font-size:.85rem; color:var(--rd-muted); line-height:1.55 }
.rd-measure-rankchart { max-width:570px; margin:1rem auto 0 }
.rd-measure-rankheading { display:flex; justify-content:space-between; font-size:.875rem; color:var(--rd-muted); margin-bottom:.5rem }
.rd-measure-ranking { display:grid; grid-template-columns:52px minmax(0,1fr) 52px; gap:.6rem; align-items:start }
.rd-measure-ranking ol { margin:3px 0 0; padding-left:1.4rem; font-size:.875rem; color:var(--rd-ink) }
.rd-measure-ranking li { height:34px; line-height:34px; padding-left:.1rem }
.rd-measure-ranks { width:100%; height:210px; display:block }
@media(max-width:650px){.rd-measure-candidates{grid-template-columns:repeat(2,minmax(0,1fr))}.rd-measure-candidate{padding:.8rem}.rd-measure-candidate.selected{padding:calc(.8rem - 1px)}.rd-measure-budget .rd-controls{width:100%}.rd-measure-buttons button{font-size:.875rem}}
@media(prefers-reduced-motion:no-preference){.rd-olive-line.teacher{animation:rd-learning-in .3s ease-out}@keyframes rd-learning-in{from{opacity:.3;transform:translateY(4px)}to{opacity:1;transform:none}}}
`;

function mountOlive(root) {
  root.innerHTML = '<div data-learning-view></div><span role="status" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></span>';
  const view = root.querySelector('[data-learning-view]');
  const status = root.querySelector('[role="status"]');
  const student = [
    'The discount is 25% of $80: $20.',
    'The discounted price is $80 − $20 = $60.',
    'The tax is 10% of $80: $8.',
    'The final price is $60 + $8 = $68.'
  ];
  const continuation = {
    1: ['The discounted price is $80 − $20 = $60.', 'Tax applies to $60, so the tax is $6.', 'The final price is $60 + $6 = $66.'],
    2: ['Tax applies to the discounted $60, so the tax is $6.', 'The final price is $60 + $6 = $66.'],
    3: ['The $8 tax used the original price. The taxable amount is the discounted $60.', 'The tax is $6. The final price is $60 + $6 = $66.'],
    4: ['Rechecking the tax: it must be 10% of the discounted $60, which is $6.', 'Correcting that step gives a final price of $60 + $6 = $66.']
  };
  let shown = 1;
  let helped = false;
  let mask = false;
  let message = '';
  function render(focus) {
    view.innerHTML = `
      <p class="rd-olive-task">A jacket costs <strong>$80</strong>. Apply a <strong>25% discount</strong>, then <strong>10% tax on the discounted price</strong>. What is the final price?</p>
      <div class="rd-grid">
        <section class="rd-card" aria-label="Student attempt">
          <p class="rd-label">Student attempt · ${shown} ${shown === 1 ? 'step' : 'steps'}</p>
          <ol class="rd-olive-lines">${student.slice(0, shown).map((line, i) => `<li class="rd-olive-line ${mask ? 'context' : ''}"><b>${i + 1}</b><p>${line}</p></li>`).join('')}</ol>
          ${!helped ? `<div class="rd-controls"><button type="button" class="rd-btn" data-action="next" ${shown === 4 ? 'disabled' : ''}>Let student continue</button><button type="button" class="rd-btn primary" data-action="help">Ask teacher to continue</button></div>` : '<p class="rd-note">The teacher receives this exact prefix, including any mistake.</p>'}
        </section>
        <section class="rd-card soft" aria-label="Teacher continuation">
          <p class="rd-label">Teacher continuation</p>
          ${helped ? `<ol class="rd-olive-lines">${continuation[shown].map((line, i) => `<li class="rd-olive-line teacher"><b>${shown + i + 1}</b><p>${line}</p></li>`).join('')}</ol><div class="rd-controls"><button type="button" class="rd-btn primary" data-action="mask" aria-pressed="${mask}">${mask ? 'Hide learning targets' : 'Show learning targets'}</button></div>` : `<div class="rd-olive-wait"><svg viewBox="0 0 88 70" aria-hidden="true"><path d="M8 35h20m32 0h20" stroke="var(--rd-line)" stroke-width="2"/><rect x="29" y="16" width="30" height="38" rx="10" fill="var(--rd-soft)" stroke="var(--rd-accent)" stroke-width="1.5"/><circle cx="44" cy="35" r="5" fill="var(--rd-accent)"/></svg><span>You decide where to hand over.</span></div>`}
        </section>
      </div>
      ${mask ? `<div class="rd-olive-mask" aria-label="Training loss mask"><span>Prompt + student prefix: context</span><span class="learn">Teacher continuation: learning targets</span></div><p class="rd-feedback good">The student learns the teacher’s continuation from the state it actually reached. Its original attempt stays in context and is excluded from the loss.</p>` : helped ? `<p class="rd-feedback">${shown >= 3 ? 'The teacher repairs the tax calculation while continuing from the student’s own attempt.' : 'The teacher supplies the next connected steps from this student prefix.'} The completed answer is $66.</p>` : '<p class="rd-note">Advance the attempt, or hand over now.</p>'}
      ${helped ? '<p class="rd-note">This worked example lets you choose the handoff. The reported OLIVE experiments use fixed prefix lengths.</p>' : ''}
      `;
    status.textContent = message;
    if (focus) root.querySelector(`[data-action="${focus}"]`)?.focus({ preventScroll: true });
  }
  function handle(event) {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'next' && !helped && shown < 4) {
      shown++;
      message = `Student step ${shown}: ${student[shown - 1]}`;
      render(shown === 4 ? 'help' : 'next');
    } else if (action === 'help' && !helped) {
      helped = true;
      message = `Teacher continues after ${shown} student ${shown === 1 ? 'step' : 'steps'}. The final price is 66 dollars.`;
      render('mask');
    } else if (action === 'mask' && helped) {
      mask = !mask;
      message = mask ? 'Learning targets highlighted. Only the teacher continuation receives training loss.' : 'Learning target highlight hidden.';
      render('mask');
    }
  }
  root.addEventListener('click', handle);
  render();
  return () => root.removeEventListener('click', handle);
}

function mountMeasurement(root) {
  root.innerHTML = '<div data-learning-view></div><span role="status" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></span>';
  const view = root.querySelector('[data-learning-view]');
  const status = root.querySelector('[role="status"]');
  // Deliberately illustrative scores: this simulation explains selection under a budget.
  const candidates = [
    { id: 'A', proxy: 92, target: 58 },
    { id: 'B', proxy: 88, target: 64 },
    { id: 'C', proxy: 82, target: 90 },
    { id: 'D', proxy: 76, target: 72 },
    { id: 'E', proxy: 71, target: 86 },
    { id: 'F', proxy: 65, target: 60 }
  ];
  const knownProxy = new Set();
  const knownTarget = new Set();
  let remaining = 12;
  let selected = '';
  let showRanks = false;
  let message = '';
  const top = candidates.reduce((a, b) => a.target > b.target ? a : b);
  function rankGraphic() {
    const left = [...candidates].sort((a, b) => b.proxy - a.proxy);
    const right = [...candidates].sort((a, b) => b.target - a.target);
    return `<div class="rd-measure-rankchart"><div class="rd-measure-rankheading"><span>Proxy rank</span><span>Target rank</span></div><div class="rd-measure-ranking"><ol aria-label="Proxy ranking">${left.map(c => `<li>${c.id}</li>`).join('')}</ol><svg class="rd-measure-ranks" viewBox="0 0 300 210" preserveAspectRatio="none" role="img" aria-label="Recipe A falls from first to last. Recipe C rises from third to first.">
      ${left.map((c, i) => {
        const j = right.findIndex(v => v.id === c.id);
        const y1 = 20 + i * 34, y2 = 20 + j * 34;
        const color = c.id === 'A' ? 'var(--rd-coral)' : c.id === 'C' ? 'var(--rd-accent)' : 'var(--rd-line)';
        return `<path d="M4 ${y1} C110 ${y1} 190 ${y2} 296 ${y2}" fill="none" stroke="${color}" stroke-width="${c.id === 'A' || c.id === 'C' ? '3' : '1.5'}"/><circle cx="4" cy="${y1}" r="4" fill="${color}"/><circle cx="296" cy="${y2}" r="4" fill="${color}"/>`;
      }).join('')}
      </svg><ol aria-label="Target ranking">${right.map(c => `<li>${c.id}</li>`).join('')}</ol></div></div>`;
  }
  function render(focus) {
    const proxyCost = candidates.filter(c => !knownProxy.has(c.id)).length;
    const chosen = candidates.find(c => c.id === selected);
    view.innerHTML = `
      <div class="rd-measure-budget"><div><span class="rd-label">Your experiment budget</span><div><strong class="rd-value">${remaining}</strong> <span class="rd-note">of 12 credits left</span></div><div class="rd-measure-credits" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i class="${i >= remaining ? 'spent' : ''}"></i>`).join('')}</div></div><div class="rd-controls"><button type="button" class="rd-btn" data-action="all" ${selected || proxyCost === 0 || remaining < proxyCost ? 'disabled' : ''}>${proxyCost === 0 ? 'All proxies measured' : `Run all proxies · ${proxyCost} credits`}</button></div></div>
      <div class="rd-measure-candidates" aria-label="Six candidate training recipes">
        ${candidates.map(c => {
          const p = selected || knownProxy.has(c.id), t = selected || knownTarget.has(c.id);
          return `<article class="rd-measure-candidate ${selected === c.id ? 'selected' : ''} ${selected && c.id === top.id ? 'winner' : ''}" aria-label="Candidate ${c.id}">
            <div class="rd-measure-name"><strong>Recipe ${c.id}</strong>${selected === c.id ? '<span class="rd-tag">Your pick</span>' : selected && c.id === top.id ? '<span class="rd-tag good">Best target</span>' : ''}</div>
            <div class="rd-measure-score"><span>Proxy</span><span class="rd-measure-track" aria-hidden="true"><i style="width:${p ? c.proxy : 0}%"></i></span><b>${p ? c.proxy : '?'}</b></div>
            <div class="rd-measure-score target"><span>Target</span><span class="rd-measure-track" aria-hidden="true"><i style="width:${t ? c.target : 0}%"></i></span><b>${t ? c.target : '?'}</b></div>
            ${!selected ? `<div class="rd-measure-buttons"><button type="button" class="rd-btn" data-action="proxy" data-id="${c.id}" aria-label="Measure recipe ${c.id} proxy for 1 credit" ${knownProxy.has(c.id) || remaining < 1 ? 'disabled' : ''}>Proxy · 1</button><button type="button" class="rd-btn" data-action="target" data-id="${c.id}" aria-label="Measure recipe ${c.id} target for 4 credits" ${knownTarget.has(c.id) || remaining < 4 ? 'disabled' : ''}>Target · 4</button><button type="button" class="rd-btn pick" data-action="pick" data-id="${c.id}">Choose ${c.id}</button></div>` : ''}
          </article>`;
        }).join('')}
      </div>
      ${chosen ? `<div class="rd-feedback ${chosen.id === top.id ? 'good' : 'bad'}"><strong>${chosen.id === top.id ? 'You selected the highest target score.' : `Recipe ${chosen.id} scores ${chosen.target} on the target. Recipe C reaches 90.`}</strong><p>The proxy winner is A, yet it finishes last on the target. A cheap, repeatable measurement can select the wrong recipe.</p><p class="rd-note">You spent ${12 - remaining} credits before choosing. All scores are now revealed.</p></div><div class="rd-controls"><button type="button" class="rd-btn" data-action="ranks" aria-expanded="${showRanks}">${showRanks ? 'Hide ranking comparison' : 'See the ranking reversal'}</button></div>${showRanks ? rankGraphic() : ''}` : '<p class="rd-measure-explainer">Spend credits on cheap proxy tests or more costly target tests, then choose a recipe. Higher scores are better.</p>'}
      <p class="rd-note">Illustrative scores on a 0–100 scale. Credits are the simulation’s cost unit.</p>
      `;
    status.textContent = message;
    if (focus) root.querySelector(focus)?.focus({ preventScroll: true });
  }
  function handle(event) {
    const button = event.target.closest('button[data-action]');
    if (!button || button.disabled) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    const candidate = candidates.find(c => c.id === id);
    if (action === 'all' && !selected) {
      const cost = candidates.filter(c => !knownProxy.has(c.id)).length;
      if (remaining < cost) return;
      remaining -= cost;
      candidates.forEach(c => knownProxy.add(c.id));
      message = `All proxy scores revealed. Recipe A leads with 92. ${remaining} credits remain.`;
      render('[data-action="pick"][data-id="A"]');
    } else if ((action === 'proxy' || action === 'target') && candidate && !selected) {
      const known = action === 'proxy' ? knownProxy : knownTarget;
      const cost = action === 'proxy' ? 1 : 4;
      if (known.has(id) || remaining < cost) return;
      remaining -= cost;
      known.add(id);
      message = `Recipe ${id} ${action} score: ${candidate[action]}. ${remaining} credits remain.`;
      render(`[data-action="pick"][data-id="${id}"]`);
    } else if (action === 'pick' && candidate && !selected) {
      selected = id;
      message = `You selected recipe ${id}, with target score ${candidate.target}. Highest target score: recipe C, 90. All scores revealed.`;
      render('[data-action="ranks"]');
    } else if (action === 'ranks' && selected) {
      showRanks = !showRanks;
      message = showRanks ? 'Recipe A falls from first on the proxy to last on the target. Recipe C rises from third to first.' : 'Ranking comparison hidden.';
      render('[data-action="ranks"]');
    }
  }
  root.addEventListener('click', handle);
  render();
  return () => root.removeEventListener('click', handle);
}

export const demos = {
  olive: {
    title: 'When would you ask for help?',
    label: 'OLIVE',
    kind: 'Worked example',
    description: 'Let a student try. Choose a handoff point and see what the teacher continues.',
    readUrl: '/olive/#method',
    styles: learningStyles,
    mount: mountOlive
  },
  measurement: {
    title: 'Spend your research budget.',
    label: 'Measurement',
    kind: 'Interactive simulation',
    description: 'Six recipes. Twelve credits. Find the recipe that works on the target you care about.',
    readUrl: '/measurement-bottleneck/#collapse',
    styles: learningStyles,
    mount: mountMeasurement
  }
};
