import { bindCopy } from './copy.mjs';
import { currentLanguage } from './i18n.mjs';
import { examples, exampleText } from './ai-examples.mjs';
import { getGuide, guideUi, guideExamples } from './ai-strings.mjs';

const format = document.querySelector('#guide-format');
const source = document.querySelector('#ai-instructions');
const copy = document.querySelector('#copy-guide');
const status = document.querySelector('#guide-copy-status');
const sampleList = document.querySelector('#ai-examples');
const exampleView = document.querySelector('#ai-example-template');
let revision = 0;

function updateGuide() {
  const language = currentLanguage();
  const labels = guideUi[language];
  for (const node of document.querySelectorAll('[data-guide-label]')) {
    node.textContent = labels[node.dataset.guideLabel];
  }
  document.title = labels.title + ' · KAEALert';
  const mode = format.value;
  source.value = getGuide(language, mode);
  const samples = mode === 'latest'
    ? Object.entries(examples.latest) : [['legacyExample', examples.legacy[mode]]];
  sampleList.replaceChildren(...samples.map(([key, example]) => {
    const item = exampleView.content.cloneNode(true);
    item.querySelector('summary').textContent = labels[key];
    item.querySelector('p').textContent = guideExamples[language][mode === 'latest' ? key : mode];
    const code = item.querySelector('code');
    code.dataset.exampleId = mode === 'latest' ? key : mode;
    code.textContent = exampleText(example);
    return item;
  }));
  revision++;
  status.textContent = '';
  status.dataset.tone = '';
}

format.addEventListener('change', updateGuide);
document.addEventListener('kaealert-language-change', updateGuide);
updateGuide();
copy.disabled = false;
bindCopy(copy, source, (copied) => {
  const labels = guideUi[currentLanguage()];
  status.dataset.tone = copied ? 'ok' : 'error';
  status.textContent = copied ? labels.copied : labels.error;
}, { version: () => revision });
