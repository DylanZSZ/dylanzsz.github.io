(() => {
  'use strict';

  const mount = document.getElementById('insight-map');
  if (!mount) return;

  const comparisons = [
    {
      key: 'target',
      label: 'Wrong target',
      title: 'The check does not reach the required target.',
      left: {
        key: 'runtime',
        project: 'ofetch',
        study: 'Diagnostic task',
        title: 'Changed constants, stale behavior',
        text: 'The agent edits circuit-breaker constants and passes visible tests, while a runtime layer continues to supply the old defaults.',
        path: ['Source edit', 'Effective runtime'],
        button: 'Inspect the ofetch case'
      },
      right: {
        key: 'environment',
        project: 'Release workflow',
        study: 'Extended workflow',
        title: 'Installed packages, a different server',
        text: 'Installation checks record different package versions, but every client request reaches the same source-tree server.',
        path: ['Installed packages', 'Actual server'],
        button: 'Inspect the release case'
      },
      interpretation: 'The ofetch edit misses the active configuration. The release checks reach a shared source server, leaving the installed cores untested.',
      implication: 'Bind acceptance checks to the effective configuration and installed artifact. Record which implementation actually supplies each tested response.'
    },
    {
      key: 'contract',
      label: 'Changed contract',
      title: 'The transferred contract is incomplete or wrong.',
      left: {
        key: 'handoff',
        project: 'eventpipe',
        study: 'Diagnostic task',
        title: 'Conditions disappear from the brief',
        text: 'The lead omits discovered requirements from its handoff. The successor’s implementation fails tests associated with those missing conditions.',
        path: ['Discovered rules', 'Successor brief'],
        button: 'Inspect the handoff case'
      },
      right: {
        key: 'adoption',
        project: 'Acceptance workflow',
        study: 'Extended workflow',
        title: 'An obsolete exclusion is passed on',
        text: 'The root delegates an outdated exclusion alongside the current requirement. Its collaborator applies the exclusion, and the package lacks required state.',
        path: ['Current requirement', 'Delegated rule'],
        button: 'Inspect the shared mistake'
      },
      interpretation: 'Missing requirements and obsolete rules both alter what the successor implements or accepts.',
      implication: 'Check which requirements a brief preserves, then verify their actual adoption in successor code and delivered artifacts.'
    },
    {
      key: 'delivery',
      label: 'Lost delivery',
      title: 'The recipient gets less than the task requires.',
      left: {
        key: 'delivery',
        project: 'invoicekit',
        study: 'Diagnostic task',
        title: 'A local file never enters the commit',
        text: 'Tests pass with a workbook in the workspace. The agent omits it from the commit, and the fresh checkout fails its repository tests.',
        path: ['Working directory', 'Delivered commit'],
        button: 'Inspect the missing file'
      },
      right: {
        key: 'adoption',
        project: 'Acceptance workflow',
        study: 'Extended workflow',
        title: 'A required file is excluded from the package',
        text: 'The collaborator validates an old package using an obsolete exclusion. The root accepts the result while the required state file remains absent.',
        path: ['Acceptance report', 'Delivered package'],
        button: 'Inspect the package omission'
      },
      interpretation: 'Local tests and an acceptance report pass, but the delivered artifacts omit required material.',
      implication: 'Evaluate a fresh copy of the committed or packaged artifact. Keep local test success separate from delivery completeness.'
    }
  ];

  const escape = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);

  mount.classList.add('insight-map');
  mount.innerHTML = `
    <div class="im-topline">
      <span class="im-eyebrow">Connect the two studies</span>
      <div class="im-tabs" role="tablist" aria-label="Compare failure patterns">
        ${comparisons.map((item, index) => `<button type="button" role="tab" id="im-tab-${item.key}" aria-controls="im-panel" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}" data-im-tab="${index}">${escape(item.label)}</button>`).join('')}
      </div>
    </div>
    <div id="im-panel" class="im-panel" role="tabpanel" aria-labelledby="im-tab-target" tabindex="0"></div>`;

  const panel = mount.querySelector('#im-panel');
  const tabs = Array.from(mount.querySelectorAll('[data-im-tab]'));
  let selected = 0;

  function evidence(item, side) {
    return `<article class="im-case im-case-${side}">
      <div class="im-case-meta"><strong>${escape(item.project)}</strong><span>${escape(item.study)}</span></div>
      <h4>${escape(item.title)}</h4>
      <p>${escape(item.text)}</p>
      <div class="im-path" aria-label="Boundary being checked"><span>${escape(item.path[0])}</span><span class="im-boundary">Mismatch</span><span>${escape(item.path[1])}</span></div>
      <button type="button" class="im-open" data-im-case="${escape(item.key)}">${escape(item.button)}</button>
    </article>`;
  }

  function render(index, focusTab = false) {
    selected = index;
    const comparison = comparisons[index];
    tabs.forEach((tab, tabIndex) => {
      tab.setAttribute('aria-selected', String(tabIndex === selected));
      tab.tabIndex = tabIndex === selected ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', `im-tab-${comparison.key}`);
    panel.innerHTML = `
      <h3>${escape(comparison.title)}</h3>
      <div class="im-pair">
        ${evidence(comparison.left, 'left')}
        <div class="im-connection" aria-hidden="true"><span></span><b>Linked<br>evidence</b><span></span></div>
        ${evidence(comparison.right, 'right')}
      </div>
      <div class="im-reading"><span class="im-label">Finding</span><p>${escape(comparison.interpretation)}</p></div>
      <div class="im-implication"><span class="im-label">What to measure</span><p>${escape(comparison.implication)}</p></div>
      `;
    if (focusTab) tabs[selected].focus({ preventScroll: true });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => render(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      render(next, true);
    });
  });

  panel.addEventListener('click', event => {
    const button = event.target.closest('[data-im-case]');
    if (!button) return;
    if (typeof window.openFailureCase === 'function') {
      window.openFailureCase(button.dataset.imCase);
    }
  });

  render(0);
})();
