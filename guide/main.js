const heldLayer = ({ ctrlKey, altKey, metaKey, shiftKey }) => {
  const hyper = ctrlKey && altKey && metaKey;
  const held = {
    Hyper: hyper,
    Control: ctrlKey && !hyper,
    Option: altKey && !hyper,
    Shift: shiftKey,
    Cmd: metaKey && !hyper,
  };
  return MODIFIERS.filter((modifier) => held[modifier]).join('+');
};

$('dock').onclick = ({ target }) => {
  const button = target.closest('button');
  if (!button) return;
  $('search').value = '';
  selectContext(button.dataset.context);
  renderList();
};

$('layers').onclick = ({ target }) => {
  const button = target.closest('button');
  if (button) selectLayer(button.dataset.layer);
};

$('board').onclick = ({ target }) => {
  const key = target.closest('button');
  if (!key) return;
  selectRow(findRow(key.dataset.id));
  $('board').querySelector('.chosen').focus(); // The board was redrawn, so put focus back
};

$('list').onclick = ({ target }) => {
  const star = target.closest('[data-star]');
  if (star) {
    Store.toggleStar(star.dataset.star);
    renderList();
    $('list').querySelector(`[data-star="${CSS.escape(star.dataset.star)}"]`).focus();
    return;
  }
  const pick = target.closest('[data-id]');
  if (pick) selectRow(findRow(pick.dataset.id));
};

$('search').oninput = () => {
  if (!$('search').value) selectContext(APPS); // Or the last match's app would stay selected
  renderList();
  const first = sections()[0]?.[1][0];
  if ($('search').value && first) selectRow(first);
};

$('print').onclick = () => print();
$('practise').onclick = setupPractice;
$('history').onclick = showHistory;

$('dialog').onclose = () => {
  round = null;
  renderList();
};

document.addEventListener('keydown', (event) => {
  if ($('dialog').open) {
    const modified = event.metaKey || event.ctrlKey || event.altKey || event.repeat;
    if (round?.mode === MODE.MATCH && !round.done && !modified && /^[1-4]$/.test(event.key)) gradeAnswer(round.options[event.key - 1]);
    return;
  }
  const layer = heldLayer(event);
  // Shift alone is ordinary typing, so it would make the keyboard flicker
  if (layer && layer !== 'Shift') return holdLayer(layer);
  if (event.key !== '/' || event.target === $('search')) return;
  event.preventDefault();
  $('search').focus();
  $('search').select();
});

document.addEventListener('keyup', (event) => {
  if (view.held) holdLayer(heldLayer(event));
});

// The shortcut may have switched apps, so keyup never arrives
window.addEventListener('blur', () => {
  if (view.held) holdLayer('');
});

// Paper has no tabs, so print the Apps keyboard and its keys, then the other keyboards, then every shortcut by group
window.addEventListener('beforeprint', () => {
  drawBoard(APPS, 'Hyper'); // Whatever tab is open, page 1 is the Apps keyboard over its keys
  renderList(keyGroups(shownIn(APPS, 'Hyper')));
  renderSheet();
});

window.addEventListener('afterprint', () => {
  $('sheet').innerHTML = '';
  renderBoard();
  renderList();
});

Store.load();
selectContext(APPS);
renderList();
