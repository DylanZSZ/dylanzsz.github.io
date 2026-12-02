const causalStyles = `
.rd-causal-models{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0}
.rd-causal-model{border:1px solid var(--rd-line);border-radius:14px;padding:14px;background:var(--rd-paper);min-width:0}
.rd-causal-model svg{width:100%;max-width:320px;display:block;margin:auto;overflow:visible}
.rd-causal-model h4{font-size:16px;margin:0 0 4px;color:var(--rd-ink)}
.rd-causal-model.chosen{border-color:var(--rd-accent);background:var(--rd-soft)}
.rd-causal-model.eliminated{opacity:.6;border-style:dashed}
.rd-causal-observations{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums;font-size:15px}
.rd-causal-observations th,.rd-causal-observations td{text-align:center;padding:8px 5px;border-bottom:1px solid var(--rd-line)}
.rd-causal-observations th{font-size:13px;color:var(--rd-muted);font-weight:600}
.rd-causal-values{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
.rd-causal-value{text-align:center;padding:12px 6px;border-radius:12px;background:var(--rd-soft)}
.rd-causal-value strong{display:block;font-size:30px;font-variant-numeric:tabular-nums;line-height:1.2;margin:6px 0;color:var(--rd-accent)}
.rd-causal-value span{font-size:13px;color:var(--rd-muted)}
.rd-causal-answer{margin-top:16px;border-top:1px solid var(--rd-line);padding-top:16px}
.rd-causal-answer [hidden]{display:none}
@media(max-width:560px){.rd-causal-models{grid-template-columns:1fr}.rd-causal-model svg{max-width:290px}.rd-causal-values{gap:5px}.rd-causal-value{padding:10px 3px}}
`;

function theoryGraph(chain) {
  const color = 'var(--rd-accent)';
  const nodes = [[35,68,'T'],[140,68,'C'],[245,68,'F']];
  const arrows = chain
    ? '<path d="M61 68H108M166 68H213"/><path d="m101 62 8 6-8 6m105-12 8 6-8 6"/>'
    : '<path d="M61 68H108M49 89C102 142 194 142 231 89"/><path d="m101 62 8 6-8 6m121 31 10-4-2 11"/>';
  return `<svg viewBox="0 0 280 145" role="img" aria-label="${chain ? 'Chain: temperature causes conductivity, which causes frequency' : 'Fork: temperature causes both conductivity and frequency'}"><g fill="none" stroke="${color}" stroke-width="2.5">${arrows}</g>${nodes.map(([x,y,t])=>`<circle cx="${x}" cy="${y}" r="25" fill="var(--rd-soft)" stroke="${color}"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="18" font-weight="700" fill="var(--rd-ink)">${t}</text>`).join('')}</svg>`;
}

function mountCausal(root) {
  let intervention = null;
  root.innerHTML = `<div class="rd-grid">
    <div class="rd-card">
      <p class="rd-label">Before the experiment</p>
      <table class="rd-causal-observations"><caption class="rd-note">Three observations, two possible explanations.</caption><thead><tr><th>Sample</th><th>T</th><th>C</th><th>F</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>2</td><td>2</td><td>2</td><td>2</td></tr><tr><td>3</td><td>3</td><td>3</td><td>3</td></tr></tbody></table>
      <p class="rd-note">T = temperature · C = conductivity · F = frequency. Values use normalized units.</p>
      <p>Both theories predict every observation. Choose an experiment that separates them.</p>
    </div>
    <div class="rd-card soft">
      <p class="rd-label">Your laboratory · 1 experiment</p>
      <p>Start from T = C = F = 2. Add 2 units to one variable’s equation and observe what follows.</p>
      <div class="rd-controls"><button class="rd-btn" type="button" data-intervene="T">Shift T +2</button><button class="rd-btn" type="button" data-intervene="C">Shift C +2</button><button class="rd-btn" type="button" data-intervene="F">Shift F +2</button></div>
      <div class="rd-causal-values" aria-label="Laboratory readings"><div class="rd-causal-value"><span>Temperature</span><strong data-reading="T">2</strong></div><div class="rd-causal-value"><span>Conductivity</span><strong data-reading="C">2</strong></div><div class="rd-causal-value"><span>Frequency</span><strong data-reading="F">2</strong></div></div>
    </div>
  </div>
  <div class="rd-causal-models">
    <div class="rd-causal-model" data-model="chain"><h4>The chain</h4>${theoryGraph(true)}<p class="rd-note">T = U · C = T · F = C</p><button type="button" class="rd-btn" data-answer="chain" disabled>The chain explains it</button></div>
    <div class="rd-causal-model" data-model="fork"><h4>The fork</h4>${theoryGraph(false)}<p class="rd-note">T = U · C = T · F = T</p><button type="button" class="rd-btn" data-answer="fork" disabled>The fork explains it</button></div>
  </div>
  <div class="rd-feedback" role="status" aria-live="polite" data-causal-feedback>Which variable will you perturb?</div>`;
  const feedback = root.querySelector('[data-causal-feedback]');
  function onClick(event) {
    const experiment = event.target.closest('[data-intervene]');
    const answer = event.target.closest('[data-answer]');
    if (experiment && !intervention) {
      intervention = experiment.dataset.intervene;
      const readings = intervention === 'T' ? [4,4,4] : intervention === 'C' ? [2,4,4] : [2,2,4];
      ['T','C','F'].forEach((key,index)=>{root.querySelector(`[data-reading="${key}"]`).textContent=readings[index];});
      root.querySelectorAll('[data-intervene]').forEach(button=>{button.disabled=true;button.setAttribute('aria-pressed',String(button===experiment));});
      root.querySelectorAll('[data-answer]').forEach(button=>{button.disabled=false;});
      feedback.className = 'rd-feedback';
      feedback.textContent = intervention === 'C'
        ? 'Conductivity rose to 4, and frequency followed. The temperature stayed at 2. Which theory can produce all three readings?'
        : intervention === 'T'
          ? 'All three values rose to 4. Both theories predict this. You changed their shared upstream cause, so the experiment leaves the direction into frequency unresolved.'
          : 'Only frequency rose to 4. Both theories predict this. Changing the final variable reveals nothing about which variable caused it.';
      root.querySelector('[data-answer="chain"]').focus({preventScroll:true});
    } else if (answer && intervention) {
      const selected = answer.dataset.answer;
      root.querySelectorAll('[data-answer]').forEach(button=>button.setAttribute('aria-pressed',String(button===answer)));
      root.querySelectorAll('[data-model]').forEach(card=>{card.classList.toggle('chosen',card.dataset.model===selected);card.classList.toggle('eliminated',intervention==='C'&&card.dataset.model==='fork');});
      if (intervention !== 'C') {
        feedback.className='rd-feedback';
        feedback.textContent='The hidden world is the chain, but your experiment fits both theories. A correct guess would still leave the mechanism unidentified. Reset and perturb conductivity to separate the explanations.';
      } else if (selected === 'chain') {
        feedback.className='rd-feedback good';
        feedback.textContent='Mechanism identified. The fork predicts F = 2 after shifting C; the observed F = 4 rules it out. Your choice of experiment made the difference.';
      } else {
        feedback.className='rd-feedback bad';
        feedback.textContent='The fork predicts frequency stays at 2 when conductivity changes. You observed 4. Follow the response through the other graph.';
      }
    }
  }
  root.addEventListener('click',onClick);
  return ()=>root.removeEventListener('click',onClick);
}

const gridStyles = `
.rd-gridrule-layout{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);gap:20px;align-items:start}
.rd-gridrule-board{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;background:var(--rd-soft);padding:10px;border:1px solid var(--rd-line);border-radius:16px;max-width:430px;margin:0 auto;outline-offset:5px}
.rd-gridrule-board:focus-visible{outline:3px solid var(--rd-accent)}
.rd-gridrule-cell{aspect-ratio:1;min-width:0;display:grid;place-items:center;border-radius:6px;background:var(--rd-paper);position:relative;color:var(--rd-muted);font-size:18px;font-weight:700;border:1px solid var(--rd-line)}
.rd-gridrule-cell.wall{background:var(--rd-line);border-color:transparent;opacity:.7}
.rd-gridrule-cell.key{color:var(--rd-accent);background:var(--rd-soft)}
.rd-gridrule-cell.door{color:var(--rd-coral);border:2px solid var(--rd-coral)}
.rd-gridrule-cell.gate{color:var(--rd-accent);border:2px solid var(--rd-accent)}
.rd-gridrule-cell.exit{color:var(--rd-green);background:color-mix(in srgb,var(--rd-green) 10%,var(--rd-paper));border:2px solid var(--rd-green)}
.rd-gridrule-cell.target:after{content:'';position:absolute;inset:3px;border:2px dashed var(--rd-accent);border-radius:3px}
.rd-gridrule-cell.player{background:var(--rd-accent);color:#fff;border-color:var(--rd-accent)}
.rd-gridrule-cell.player:after{display:none}
.rd-gridrule-legend{display:flex;gap:7px 13px;flex-wrap:wrap;margin:14px 0;font-size:13px;color:var(--rd-muted)}
.rd-gridrule-legend b{color:var(--rd-ink)}
.rd-gridrule-pad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:230px;max-width:100%;margin:16px auto 0}
.rd-gridrule-pad button{min-height:44px;padding:8px}
.rd-gridrule-pad [data-move="up"]{grid-column:2}
.rd-gridrule-pad [data-move="left"]{grid-column:1;grid-row:2}
.rd-gridrule-pad [data-move="down"]{grid-column:2;grid-row:2}
.rd-gridrule-pad [data-move="right"]{grid-column:3;grid-row:2}
.rd-gridrule-facts{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.rd-gridrule-subgoals{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.rd-gridrule-subgoals button{text-align:left}
.rd-gridrule-controls .rd-label{margin-top:0}
.rd-gridrule-mode{margin-bottom:16px}
@media(max-width:720px){.rd-gridrule-layout{grid-template-columns:1fr}.rd-gridrule-board{max-width:380px}.rd-gridrule-controls{padding-top:0}}
`;

const layout = ['#######','##D####','S.K..GE','.....##','#######'];
const targets = {key:[2,2],side:[2,1],gate:[5,2],exit:[6,2]};
function mountGrid(root) {
  let mode='consumable', position=[0,2], hasKey=false, keyTaken=false, sideOpen=false, gateOpen=false, moves=0, done=false, target='key';
  root.innerHTML=`<div class="rd-gridrule-layout">
    <div>
      <div class="rd-gridrule-board" tabindex="0" role="group" aria-label="Grid puzzle. Use arrow keys to move." data-grid-board></div>
      <div class="rd-gridrule-legend"><span><b>●</b> You</span><span><b>K</b> Key</span><span><b>D</b> Side door</span><span><b>G</b> Exit gate</span><span><b>E</b> Exit</span></div>
      <div class="rd-gridrule-pad" aria-label="Movement controls"><button type="button" class="rd-btn" data-move="up" aria-label="Move up">Up</button><button type="button" class="rd-btn" data-move="left" aria-label="Move left">Left</button><button type="button" class="rd-btn" data-move="down" aria-label="Move down">Down</button><button type="button" class="rd-btn" data-move="right" aria-label="Move right">Right</button></div>
      <p class="rd-note">Focus the grid to use arrow keys, or use the direction buttons.</p>
    </div>
    <div class="rd-card rd-gridrule-controls">
      <p class="rd-label">Reach the exit. Keep a viable plan.</p>
      <p>One key opens either door. Walking into a door spends the key in the one-use setting.</p>
      <div class="rd-controls rd-gridrule-mode" aria-label="Key rule"><button type="button" class="rd-btn primary" data-rule="consumable" aria-pressed="true">One-use key</button><button type="button" class="rd-btn" data-rule="reusable" aria-pressed="false">Reusable key</button></div>
      <p class="rd-label">Choose your next subgoal</p>
      <div class="rd-gridrule-subgoals"><button type="button" class="rd-btn" data-goal="key" aria-pressed="true">Collect the key</button><button type="button" class="rd-btn" data-goal="side" aria-pressed="false">Open the side door</button><button type="button" class="rd-btn" data-goal="gate" aria-pressed="false">Open the exit gate</button><button type="button" class="rd-btn" data-goal="exit" aria-pressed="false">Reach the exit</button></div>
      <div class="rd-gridrule-facts"><span class="rd-tag" data-grid-inventory>Key: not collected</span><span class="rd-tag" data-grid-moves>Moves: 0</span></div>
      <div class="rd-feedback" role="status" aria-live="polite" data-grid-feedback>Collect the key, then decide which door advances the full task.</div>
      <p class="rd-note">Changing the key rule restarts the same layout.</p>
      <a href="/gridrule/environment.html">Explore the full environment</a>
    </div>
  </div>`;
  const board=root.querySelector('[data-grid-board]');
  const feedback=root.querySelector('[data-grid-feedback]');
  function paint() {
    board.innerHTML=layout.map((row,y)=>[...row].map((cell,x)=>{
      let label=cell, classes='rd-gridrule-cell';
      if(cell==='#'){classes+=' wall';label='';}
      else if(cell==='K'&&!keyTaken)classes+=' key';
      else if(cell==='D'&&!sideOpen)classes+=' door';
      else if(cell==='G'&&!gateOpen)classes+=' gate';
      else if(cell==='E')classes+=' exit';
      else label='';
      if(targets[target][0]===x&&targets[target][1]===y)classes+=' target';
      if(position[0]===x&&position[1]===y){classes+=' player';label='●';}
      return `<span class="${classes}" aria-hidden="true">${label}</span>`;
    }).join('')).join('');
    board.setAttribute('aria-label',`Grid puzzle. You are at column ${position[0]+1}, row ${position[1]+1}. ${hasKey?'You have the key.':keyTaken?'The key has been spent.':'The key is at column 3, row 3.'} Use arrow keys to move.`);
    root.querySelector('[data-grid-inventory]').textContent=hasKey?'Key: in hand':keyTaken?'Key: spent':'Key: not collected';
    root.querySelector('[data-grid-moves]').textContent='Moves: '+moves;
    root.querySelectorAll('[data-move]').forEach(button=>button.disabled=done);
    root.querySelectorAll('[data-goal]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.goal===target)));
  }
  function say(text,kind='') {feedback.className='rd-feedback'+(kind?' '+kind:'');feedback.textContent=text;}
  function restart(nextMode) {
    mode=nextMode;position=[0,2];hasKey=false;keyTaken=false;sideOpen=false;gateOpen=false;moves=0;done=false;target='key';
    root.querySelectorAll('[data-rule]').forEach(button=>{button.setAttribute('aria-pressed',String(button.dataset.rule===mode));button.classList.toggle('primary',button.dataset.rule===mode);});
    say(mode==='consumable'?'One-use key: opening either door consumes the only key. Plan before committing.':'Reusable key: the same key survives both doors. Try the side door and recover.');paint();
  }
  function move(direction) {
    if(done)return;
    const delta={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[direction];
    const nx=position[0]+delta[0],ny=position[1]+delta[1];
    const cell=layout[ny]&&layout[ny][nx];
    if(!cell||cell==='#'){say('A wall blocks that move. Choose another direction.');return;}
    if((cell==='D'&&!sideOpen)||(cell==='G'&&!gateOpen)){
      if(!hasKey){say('This door is locked. You need the key.');return;}
      if(cell==='D')sideOpen=true;else gateOpen=true;
      if(mode==='consumable')hasKey=false;
    }
    position=[nx,ny];moves++;
    if(cell==='K'&&!keyTaken){hasKey=true;keyTaken=true;say('Key collected. The side door is nearby; the exit gate is farther right. Which one belongs in your plan?');}
    else if(cell==='D'&&mode==='consumable'&&!gateOpen){done=true;say('A subgoal succeeded, but the task is now impossible. The side door used the only key; the exit gate is still locked. Try the reusable-key control on the same map.','bad');}
    else if(cell==='D'){say('Side door opened. The reusable key remains in hand, so you can return to the main corridor and reach the exit.');}
    else if(cell==='G'){say('Exit gate opened. Move right once more to complete the task.');}
    else if(cell==='E'){done=true;say(mode==='consumable'?'Exit reached. Saving the key for the necessary gate kept the task solvable. Useful subgoals preserve the path to the final goal.':'Exit reached. Reusable keys make a detour recoverable. Changing one rule changes the cost of the same decision.','good');}
    else {const isTarget=position[0]===targets[target][0]&&position[1]===targets[target][1];say(isTarget?'Subgoal reached. Choose what must happen next.':`Moved ${direction}. ${hasKey?'Key in hand.':gateOpen?'The exit gate is open.':keyTaken?'The key has been spent.':'The key is still ahead.'}`);}
    paint();
  }
  function onClick(event) {
    const moveButton=event.target.closest('[data-move]');
    const goalButton=event.target.closest('[data-goal]');
    const ruleButton=event.target.closest('[data-rule]');
    if(moveButton)move(moveButton.dataset.move);
    else if(ruleButton)restart(ruleButton.dataset.rule);
    else if(goalButton){target=goalButton.dataset.goal;paint();if(!done)say('Subgoal selected: '+goalButton.textContent.toLowerCase()+'. Its cell is outlined on the map.');}
  }
  function onKey(event) {
    const direction={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[event.key];
    if(direction&&event.target===board){event.preventDefault();move(direction);}
  }
  root.addEventListener('click',onClick);board.addEventListener('keydown',onKey);paint();
  return ()=>{root.removeEventListener('click',onClick);board.removeEventListener('keydown',onKey);};
}

export const demos = {
  causal: {
    title:'You get one experiment.',label:'Causal Lab',kind:'Interactive simulation',
    description:'Two theories fit the data. Choose the intervention that tells them apart.',
    readUrl:'/causal-lab-benchmark/',styles:causalStyles,mount:mountCausal
  },
  gridrule: {
    title:'A good move can end the game.',label:'GridRule',kind:'Interactive simulation',
    description:'Choose a subgoal, collect a key, and keep a route to the exit.',
    readUrl:'/gridrule/',styles:gridStyles,mount:mountGrid
  }
};
