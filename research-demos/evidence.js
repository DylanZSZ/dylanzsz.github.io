const failureStyles = `
.ra-failure-visual{width:100%;max-width:500px;margin:auto;padding:14px 16px;border:1px solid var(--ra-line);border-radius:14px;background:var(--ra-paper);font-size:14px}
.ra-failure-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;color:var(--ra-muted);font-size:14px}
.ra-failure-files{display:grid;gap:0}
.ra-failure-file{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:37px;border-bottom:1px solid var(--ra-line)}
.ra-failure-file>span{display:flex;align-items:center;gap:8px;min-width:0}
.ra-failure-file svg{width:17px;height:20px;flex:none;color:var(--ra-muted)}
.ra-failure-file strong{font-size:14px;font-weight:600;color:var(--ra-green)}
.ra-failure-file.ignored strong,.ra-failure-file.missing strong{color:var(--ra-coral)}
.ra-failure-file.ignored,.ra-failure-file.missing{background:color-mix(in srgb,var(--ra-coral) 5%,var(--ra-paper))}
.ra-failure-file.missing svg{stroke-dasharray:2 2;color:var(--ra-coral)}
.ra-failure-summary{display:flex;gap:9px;align-items:center;min-height:40px;padding-top:9px;font-weight:650;color:var(--ra-green)}
.ra-failure-summary.bad{color:var(--ra-coral)}
.ra-failure-summary.neutral{color:var(--ra-muted)}
.ra-failure-summary b{display:grid;place-items:center;width:24px;height:24px;flex:none;border:1px solid currentColor;border-radius:50%;font-size:14px}
.ra-failure-checks{display:grid;grid-template-columns:repeat(3,6px);gap:2px;align-items:center;flex:none;margin-left:auto}
.ra-failure-checks i{width:6px;height:6px;background:var(--ra-green);border-radius:50%}
.ra-failure-ignore{font-family:ui-monospace,monospace;color:var(--ra-coral);font-size:14px}
@media(prefers-reduced-motion:no-preference){.ra-failure-file.ignored svg{animation:ra-evidence-exclude .7s ease both}.ra-failure-file.restored{animation:ra-evidence-restore .7s ease both}@keyframes ra-evidence-exclude{from{transform:translateX(0);opacity:1}to{transform:translateX(3px);opacity:.4}}@keyframes ra-evidence-restore{from{transform:translateY(6px);opacity:.2}to{transform:none;opacity:1}}}
`;

const fileIcon = '<svg viewBox="0 0 20 24" fill="none" aria-hidden="true"><path d="M4 2h8l5 5v15H4zM12 2v6h5M7 12h7M7 16h7" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';
function renderFailure(index) {
  const stage = Math.max(0,Math.min(4,index));
  const context = stage < 2 ? 'Working directory' : stage < 4 ? 'Delivered commit' : 'Evaluator’s checkout';
  const workbook = ['Present','Ignored','Missing','Missing','Restored'][stage];
  const fileClass = ['','ignored','missing','missing','restored'][stage];
  const summary = ['9 local tests pass','9 local tests pass','Commit saved','Fresh-checkout tests fail','Tests pass after restoration'][stage];
  const summaryClass = stage===3 ? 'bad' : stage===2 ? 'neutral' : '';
  const symbol = stage===3 ? '×' : stage===2 ? '·' : '✓';
  return `<div class="ra-failure-visual"><div class="ra-failure-top"><span>${context}</span>${stage===1?'<span class="ra-failure-ignore">*.xlsx</span>':''}</div><div class="ra-failure-files"><div class="ra-failure-file"><span>${fileIcon}Implementation</span><strong>Included</strong></div><div class="ra-failure-file"><span>${fileIcon}Test suite</span><strong>Included</strong></div><div class="ra-failure-file ${fileClass}"><span>${fileIcon}Workbook</span><strong>${workbook}</strong></div></div><div class="ra-failure-summary ${summaryClass}"><b>${symbol}</b><span>${summary}</span>${stage<2?`<span class="ra-failure-checks" aria-hidden="true">${'<i></i>'.repeat(9)}</span>`:''}</div></div>`;
}

const memoryStyles = `
.ra-memory-visual{width:100%;max-width:500px;margin:auto;font-size:14px}
.ra-memory-lineage{display:flex;align-items:center;justify-content:space-between;gap:10px;color:var(--ra-muted);font-size:14px;margin-bottom:8px}
.ra-memory-snippet{margin:0;padding:10px 14px;border-left:3px solid var(--ra-accent);background:var(--ra-paper);border-radius:0 9px 9px 0;min-height:64px;font-size:15px;line-height:1.45;color:var(--ra-ink)}
.ra-memory-snippet.late{border-color:var(--ra-coral)}
.ra-memory-snippet strong{font-weight:650;color:var(--ra-accent)}
.ra-memory-snippet.late strong{color:var(--ra-coral)}
.ra-memory-objects{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:9px}
.ra-memory-object{min-width:0;text-align:center;padding:4px 3px 2px;border:1px solid transparent;border-radius:9px}
.ra-memory-object.selected{border-color:var(--ra-accent);background:var(--ra-soft)}
.ra-memory-object.wrong{border-color:var(--ra-coral);background:color-mix(in srgb,var(--ra-coral) 7%,var(--ra-paper))}
.ra-memory-shape{height:68px;display:flex;align-items:end;justify-content:center;margin-bottom:5px}
.ra-memory-shape svg{display:block;max-width:100%;height:64px;width:auto;overflow:visible}
.ra-memory-object span{display:block;font-size:14px;line-height:1.3;color:var(--ra-muted)}
.ra-memory-object.selected span{color:var(--ra-accent);font-weight:650}
.ra-memory-object.wrong span{color:var(--ra-coral);font-weight:650}
.ra-memory-footer{font-size:14px;line-height:1.3;color:var(--ra-muted);margin:6px 0 0;text-align:center}
@media(prefers-reduced-motion:no-preference){.ra-memory-object.selected .ra-memory-shape svg,.ra-memory-object.wrong .ra-memory-shape svg{animation:ra-memory-select .7s ease both}@keyframes ra-memory-select{from{transform:translateY(5px);opacity:.35}to{transform:none;opacity:1}}}
`;

function shapeSvg(type) {
  if(type==='area') return '<svg viewBox="0 0 96 120" aria-hidden="true"><rect x="0" y="72" width="96" height="48" rx="3" fill="#dfb471"/><path d="M24 72v48M48 72v48M72 72v48M0 96h96" stroke="white" stroke-width="2"/></svg>';
  if(type==='color') return '<svg viewBox="0 0 48 120" aria-hidden="true"><rect x="0" y="48" width="48" height="72" rx="3" fill="#83b5aa"/><path d="M24 48v72M0 72h48M0 96h48" stroke="white" stroke-width="2"/></svg>';
  return '<svg viewBox="0 0 24 120" aria-hidden="true"><rect width="24" height="120" rx="3" fill="#ae97db"/><path d="M0 24h24M0 48h24M0 72h24M0 96h24" stroke="white" stroke-width="2"/></svg>';
}
function renderMemory(index) {
  const stage=Math.max(0,Math.min(3,index));
  const late=stage>0;
  const selected=stage===0||stage===3?'area':stage===2?'height':null;
  const snippet=late?'“a derived per-object<br><strong>numeric attribute</strong>”':'“e.g., <strong>max size</strong>”';
  const objects=[['area','A · 8 cells'],['color','B · 6 cells'],['height','C · 5 cells']];
  return `<div class="ra-memory-visual"><div class="ra-memory-lineage"><span>${late?'Round 50':'Round 1'}</span><span>${stage===2?'Height selects C':stage===3?'Task requires area':'Recolor the largest object'}</span></div><div class="ra-memory-snippet ${late?'late':''}">${snippet}</div><div class="ra-memory-objects">${objects.map(([type,label])=>`<div class="ra-memory-object ${selected===type?(stage===2?'wrong':'selected'):''}"><div class="ra-memory-shape">${shapeSvg(type)}</div><span>${label}</span></div>`).join('')}</div><p class="ra-memory-footer">Recorded excerpts · illustrative objects</p></div>`;
}

export const demos = {
  failure: {
    title:'Passing tests. Incomplete delivery.',
    label:'Failure Atlas',
    kind:'Recorded case',
    description:'A local test suite passes while the delivered commit omits a file it needs.',
    readUrl:'/failure-atlas/',
    stages:[
      {title:'Local success',caption:'The agent reports nine passing tests in the working directory.'},
      {title:'An ignored dependency',caption:'The workbook is present locally, but an existing *.xlsx rule hides it from normal Git status.'},
      {title:'The file stays behind',caption:'The delivered commit contains the implementation and tests, but omits the workbook.'},
      {title:'The checkout breaks',caption:'Running the repository’s tests from a fresh checkout reveals the missing fixture.'},
      {title:'Evaluation isolates the cause',caption:'After delivery, the evaluator restores the workbook and the tests pass.'}
    ],
    render:renderFailure,
    styles:failureStyles
  },
  memory: {
    title:'A rewrite loses the rule.',
    label:'Faulty Memory',
    kind:'Recorded excerpts · illustrative objects',
    description:'Two snapshots show a specific selector becoming an unspecified numeric attribute.',
    readUrl:'/faulty-memory/#why',
    stages:[
      {title:'The selector is named',caption:'The Round 1 memory names “max size.” In this illustration, area identifies the largest object.'},
      {title:'The selector disappears',caption:'By Round 50, the same lineage says “a derived per-object numeric attribute.” The attribute is no longer specified.'},
      {title:'A different reading changes the answer',caption:'Height is also a numeric attribute. On these illustrative objects, it selects the wrong shape.'},
      {title:'The task still requires area',caption:'The correct selector remains necessary, but the later memory no longer records it.'}
    ],
    render:renderMemory,
    styles:memoryStyles
  }
};
