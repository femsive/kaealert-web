import { bindCopy } from './copy.mjs';
import { currentLanguage } from './i18n-import29.mjs?v=d91fd4a3559b';
import { getGuide, guideUi } from './ai-strings-first.mjs?v=2f2f1098f6a3';


const source = document.querySelector('#ai-instructions');
const copy = document.querySelector('#copy-guide');
const status = document.querySelector('#guide-copy-status');
let revision = 0;

function updateGuide() {
  const language = currentLanguage();
  const labels = guideUi[language];
  for (const node of document.querySelectorAll('[data-guide-label]')) {
    node.textContent = labels[node.dataset.guideLabel];
  }
  document.title = labels.title + ' · KAEALert';

  source.value = getGuide(language);
  revision++;
  status.textContent = '';
  status.dataset.tone = '';
}


document.addEventListener('kaealert-language-change', updateGuide);
updateGuide();
copy.disabled = false;
bindCopy(copy, source, (copied) => {
  const labels = guideUi[currentLanguage()];
  status.dataset.tone = copied ? 'ok' : 'error';
  status.textContent = copied ? labels.copied : labels.error;
}, { version: () => revision });
