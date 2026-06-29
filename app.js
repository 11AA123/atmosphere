(function () {
  const display  = document.getElementById('display');
  const cursor   = document.getElementById('cursor');
  const countEl  = document.getElementById('count-value');
  const hint     = document.getElementById('hint');

  const STORAGE_KEY = 'atm_vaporized';
  const FADE_MS     = 5000;

  let chars     = [];
  let vaporized = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);

  countEl.textContent = vaporized;

  document.addEventListener('keydown', onKey);
  document.addEventListener('paste', onPaste);

  function onKey(e) {
    if (e.metaKey || e.ctrlKey) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      removeChar();
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      addChar('\n');
      return;
    }

    if (e.key.length === 1) {
      e.preventDefault();
      addChar(e.key);
    }
  }

  function onPaste(e) {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text/plain');
    for (const ch of text) {
      if (ch !== '\r') addChar(ch === '\n' ? '\n' : ch);
    }
  }

  function addChar(ch) {
    const isNewline = ch === '\n';

    hint.classList.add('hidden');

    const span = document.createElement('span');
    span.className = 'char' + (isNewline ? ' newline' : '');

    if (isNewline) {
      span.appendChild(document.createElement('br'));
    } else {
      span.textContent = ch;
    }

    display.insertBefore(span, cursor);

    const entry = { span };

    entry.timerId = setTimeout(() => {
      span.remove();

      const i = chars.indexOf(entry);
      if (i !== -1) chars.splice(i, 1);

      if (!isNewline) {
        vaporized++;
        localStorage.setItem(STORAGE_KEY, vaporized);
        popCount();
      }

      if (chars.length === 0) hint.classList.remove('hidden');
    }, FADE_MS);

    chars.push(entry);
  }

  function removeChar() {
    if (!chars.length) return;

    const entry = chars.pop();
    clearTimeout(entry.timerId);
    entry.span.remove();

    if (!chars.length) hint.classList.remove('hidden');
  }

  function popCount() {
    countEl.textContent = vaporized;
    countEl.classList.remove('popping');
    void countEl.offsetWidth;
    countEl.classList.add('popping');
  }
})();
