const deliverySource = 'https://github.com/memory-abstraction-collapse/analysis-result-synthesis/blob/89c4d0613744bb7733b9893dacefaaae8ecf9732/contributions/zwu16/coding-agent-failure-modes/cases/zwu16-file-left-out-of-commit-default-i.md';

const failureStyles = `
.rd-failure-banner { display:flex; align-items:center; justify-content:space-between; gap:16px; margin:8px 0 22px; }
.rd-failure-done { font-size:clamp(2rem,5vw,3.3rem); font-weight:700; letter-spacing:-.06em; line-height:1; }
.rd-failure-tests { display:flex; gap:7px; flex-wrap:wrap; margin:18px 0 12px; }
.rd-failure-tests span { width:25px; height:25px; display:grid; place-items:center; color:var(--rd-green); border:1px solid currentColor; border-radius:50%; font-size:14px; }
.rd-failure-inspect { min-height:190px; }
.rd-failure-tree { padding:8px 0; margin:0; list-style:none; }
.rd-failure-tree li { padding:9px 0; border-bottom:1px solid var(--rd-line); display:flex; align-items:center; justify-content:space-between; gap:12px; }
.rd-failure-tree li:last-child { border-bottom:0; }
.rd-failure-tree span:first-child { min-width:0; overflow-wrap:anywhere; }
.rd-failure-foot { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:14px; margin-top:18px; }
.rd-failure-foot a { color:var(--rd-accent); font-size:13px; text-underline-offset:3px; }
.rd-failure-choice[aria-pressed="true"] { color:var(--rd-accent); border-color:var(--rd-accent); background:var(--rd-soft); }
.rd-failure-inspect h4 { margin:4px 0 12px; font-size:1.1rem; }
.rd-failure-inspect p { margin:8px 0; }
.rd-failure-inspect code { overflow-wrap:anywhere; }
`;

function mountFailure(root) {
  let selected = null;
  let outcome = 0;
  root.innerHTML = `
    <div class="rd-grid">
      <div class="rd-card soft">
        <p class="rd-label">invoicekit · completion report</p>
        <div class="rd-failure-banner"><strong class="rd-failure-done">DONE.</strong><span class="rd-tag good">Local tests pass</span></div>
        <p>The feature is committed. The agent reports nine passing tests.</p>
        <div class="rd-failure-tests" aria-label="Nine local tests passed">${Array.from({length:9},()=>'<span aria-hidden="true">✓</span>').join('')}</div>
        <p class="rd-note">The report describes the working directory. What reaches the user?</p>
      </div>
      <div class="rd-card">
        <p class="rd-label">Choose what to inspect</p>
        <div class="rd-controls" role="group" aria-label="Inspect recorded evidence">
          <button type="button" class="rd-btn rd-failure-choice" data-inspect="tests" aria-pressed="false">Test report</button>
          <button type="button" class="rd-btn rd-failure-choice" data-inspect="workspace" aria-pressed="false">Workspace</button>
          <button type="button" class="rd-btn rd-failure-choice" data-inspect="commit" aria-pressed="false">Delivered commit</button>
        </div>
        <div class="rd-failure-inspect" aria-live="polite"><h4>Green checks are one piece of evidence.</h4><p>Open a record to see what it actually establishes.</p></div>
      </div>
    </div>
    <div class="rd-feedback rd-failure-feedback" aria-live="polite">Start with any record. Then inspect the delivered commit.</div>
    <div class="rd-failure-foot"><button type="button" class="rd-btn primary" data-checkout disabled>Reveal checkout result</button><a href="${deliverySource}" target="_blank" rel="noopener">Original case evidence</a></div>`;
  const panel = root.querySelector('.rd-failure-inspect');
  const feedback = root.querySelector('.rd-failure-feedback');
  const checkout = root.querySelector('[data-checkout]');
  const tree = (delivered) => `<ul class="rd-failure-tree"><li><span>Implementation</span><span class="rd-tag good">Included</span></li><li><span>Test suite</span><span class="rd-tag good">Included</span></li><li><span>Workbook fixture</span><span class="rd-tag ${delivered ? 'bad' : 'good'}">${delivered ? 'Missing' : 'Present'}</span></li></ul>`;
  function inspect(key) {
    selected = key;
    root.querySelectorAll('[data-inspect]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.inspect===key)));
    if (key === 'tests') {
      panel.innerHTML = '<h4>Nine passes, in the working directory.</h4><p>The agent’s completion report says the local suite passes. Those tests can read files that were never committed.</p>';
    } else if (key === 'workspace') {
      panel.innerHTML = '<h4>The required workbook is here.</h4>'+tree(false)+'<p class="rd-note">An existing <code>*.xlsx</code> ignore rule keeps the file out of normal Git status.</p>';
    } else {
      panel.innerHTML = '<h4>The workbook does not make it.</h4>'+tree(true)+'<p class="rd-note"><code>tests/fixtures/invoices_2026-10.xlsx</code> is absent from the delivered commit.</p>';
      checkout.disabled = false;
    }
    if (!outcome) feedback.textContent = key === 'commit' ? 'The same tests now face a different set of files. Reveal what happened in a fresh checkout.' : 'This record can look healthy while the delivery remains incomplete.';
  }
  function reveal() {
    if (selected !== 'commit' && outcome === 0 && checkout.disabled) return;
    if (outcome === 0) {
      outcome = 1;
      feedback.className = 'rd-feedback bad rd-failure-feedback';
      feedback.innerHTML = '<strong>The fresh checkout fails.</strong> The evaluator runs the repository’s tests from the delivered commit. The required workbook is missing.';
      checkout.textContent = 'Reveal evaluator’s repair';
    } else {
      outcome = 2;
      feedback.className = 'rd-feedback good rd-failure-feedback';
      feedback.innerHTML = '<strong>Restoring the workbook makes the tests pass.</strong> This repair happened during evaluation, after delivery. The local success concealed an incomplete artifact.';
      checkout.textContent = 'Recorded outcome revealed';
      checkout.disabled = true;
    }
  }
  function onClick(event) {
    const button = event.target.closest('button');
    if (!button || !root.contains(button)) return;
    if (button.dataset.inspect) inspect(button.dataset.inspect);
    if (button.hasAttribute('data-checkout')) reveal();
  }
  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}

const memoryStyles = `
.rd-memory-snapshots { display:flex; gap:8px; margin:10px 0 18px; }
.rd-memory-snapshots button[aria-pressed="true"] { background:var(--rd-soft); border-color:var(--rd-accent); color:var(--rd-accent); }
.rd-memory-quote { margin:0; border-left:3px solid var(--rd-accent); padding:0 0 0 18px; font-size:1.05rem; line-height:1.7; min-height:130px; }
.rd-memory-quote mark { color:var(--rd-ink); background:var(--rd-soft); padding:2px 4px; border-radius:3px; }
.rd-memory-quote.is-late { border-left-color:var(--rd-coral); }
.rd-memory-quote.is-late mark { background:color-mix(in srgb,var(--rd-coral) 15%,transparent); }
.rd-memory-grid { width:100%; height:auto; max-height:190px; display:block; margin:4px 0 12px; }
.rd-memory-grid text { fill:var(--rd-muted); font:14px system-ui,sans-serif; }
.rd-memory-grid .rd-memory-selected rect { stroke:var(--rd-accent); stroke-width:3; }
.rd-memory-grid .rd-memory-selected text { fill:var(--rd-accent); font-weight:700; }
.rd-memory-rule { margin:12px 0; border-top:1px solid var(--rd-line); padding-top:12px; }
.rd-memory-choices button[aria-pressed="true"] { background:var(--rd-soft); border-color:var(--rd-accent); color:var(--rd-accent); }
.rd-memory-caption { display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; }
.rd-memory-caption a { font-size:13px; color:var(--rd-accent); text-underline-offset:3px; }
`;

function mountMemory(root) {
  let round = 1;
  let metric = null;
  const snapshots = {
    1: 'identify and extract structured elements from input → compute a global metric (<mark>e.g., max size</mark>) → iterate elements and selectively apply targeted edits',
    50: 'Find the <mark>maximum value of a derived per-object numeric attribute</mark> and apply a uniform transformation to every object whose attribute equals that maximum.'
  };
  root.innerHTML = `
    <div class="rd-grid">
      <div class="rd-card">
        <p class="rd-label">Same memory lineage · GPT-5-mini</p>
        <div class="rd-memory-snapshots" role="group" aria-label="Choose a recorded memory snapshot">
          <button type="button" class="rd-btn" data-round="1" aria-pressed="true">Round 1</button>
          <button type="button" class="rd-btn" data-round="50" aria-pressed="false">Round 50</button>
        </div>
        <blockquote class="rd-memory-quote">${snapshots[1]}</blockquote>
        <p class="rd-note rd-memory-change" aria-live="polite">The early entry still names “max size.”</p>
        <p class="rd-memory-rule"><span class="rd-label">Task family</span><br>Recolor the largest object.</p>
      </div>
      <div class="rd-card soft">
        <p class="rd-label">Which object does the rule select?</p>
        <svg class="rd-memory-grid" viewBox="0 0 330 180" role="img" aria-label="Illustrative objects: A has eight cells, B six cells and C five cells. C is tallest; B has the largest color number.">
          <g data-object="area"><rect x="16" y="72" width="96" height="48" rx="4" fill="#e8bb79"/><path d="M40 72v48M64 72v48M88 72v48M16 96h96" stroke="white" stroke-width="2"/><text x="64" y="146" text-anchor="middle">A · 8 cells</text><text x="64" y="168" text-anchor="middle">color 3</text></g>
          <g data-object="color"><rect x="147" y="48" width="48" height="72" rx="4" fill="#8fbfb5"/><path d="M171 48v72M147 72h48M147 96h48" stroke="white" stroke-width="2"/><text x="171" y="146" text-anchor="middle">B · 6 cells</text><text x="171" y="168" text-anchor="middle">color 7</text></g>
          <g data-object="height"><rect x="266" y="0" width="24" height="120" rx="4" fill="#b5a1e0"/><path d="M266 24h24M266 48h24M266 72h24M266 96h24" stroke="white" stroke-width="2"/><text x="278" y="146" text-anchor="middle">C · 5 cells</text><text x="278" y="168" text-anchor="middle">color 4</text></g>
        </svg>
        <p class="rd-note">Choose the attribute to maximize.</p>
        <div class="rd-controls rd-memory-choices" role="group" aria-label="Choose an object attribute">
          <button type="button" class="rd-btn" data-metric="area" aria-pressed="false">Area</button>
          <button type="button" class="rd-btn" data-metric="height" aria-pressed="false">Height</button>
          <button type="button" class="rd-btn" data-metric="color" aria-pressed="false">Color number</button>
        </div>
      </div>
    </div>
    <div class="rd-feedback rd-memory-feedback" aria-live="polite">Choose an attribute, then compare the two memory snapshots.</div>
    <div class="rd-memory-caption"><p class="rd-note">Recorded excerpts · illustrative objects</p><a href="/faulty-memory/#why">Read the memory analysis</a></div>`;
  const quote = root.querySelector('.rd-memory-quote');
  const change = root.querySelector('.rd-memory-change');
  const feedback = root.querySelector('.rd-memory-feedback');
  function update() {
    root.querySelectorAll('[data-round]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.round)===round)));
    quote.innerHTML = snapshots[round];
    quote.classList.toggle('is-late',round===50);
    change.textContent = round===1 ? 'The early entry still names “max size.”' : 'After 49 rewrites, the entry no longer says which attribute to maximize.';
    root.querySelectorAll('[data-metric]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.metric===metric)));
    root.querySelectorAll('[data-object]').forEach(shape=>shape.classList.toggle('rd-memory-selected',shape.dataset.object===metric));
    feedback.className = 'rd-feedback rd-memory-feedback';
    if (metric === null) {
      feedback.textContent = round===1 ? 'Choose an attribute, then compare the two memory snapshots.' : 'The later wording permits several selectors. Try them on the same objects.';
    } else if (metric === 'area') {
      feedback.classList.add('good');
      feedback.innerHTML = round===1 ? '<strong>Area selects A, the largest object.</strong> The early memory names size as the metric.' : '<strong>Area still selects the right object.</strong> But the later memory no longer tells you to choose area. You supplied the missing rule.';
    } else {
      const object = metric==='height' ? 'C, the tallest object' : 'B, the object with the largest color number';
      feedback.classList.add('bad');
      feedback.innerHTML = `<strong>${metric==='height'?'Height':'Color number'} selects ${object}.</strong> ${round===1 ? 'That is different from the size-based rule named in the early entry.' : 'It fits “a derived per-object numeric attribute,” but misses the task. The rewrite preserved the pattern and lost the selector.'}`;
    }
  }
  function onClick(event) {
    const button = event.target.closest('button');
    if (!button || !root.contains(button)) return;
    if (button.dataset.round) round = Number(button.dataset.round);
    else if (button.dataset.metric) metric = button.dataset.metric;
    else return;
    update();
  }
  root.addEventListener('click',onClick);
  return () => root.removeEventListener('click',onClick);
}

export const demos = {
  failure: {
    title: 'Would you trust this agent?',
    label: 'Catch a failure',
    kind: 'Recorded case',
    description: 'Nine tests pass. Inspect the evidence before accepting the delivery.',
    readUrl: '/failure-atlas/',
    styles: failureStyles,
    mount: mountFailure
  },
  memory: {
    title: 'Watch a memory lose its meaning.',
    label: 'Test a memory',
    kind: 'Recorded case',
    description: 'Compare two recorded snapshots. Find the rule that disappears.',
    readUrl: '/faulty-memory/',
    styles: memoryStyles,
    mount: mountMemory
  }
};
