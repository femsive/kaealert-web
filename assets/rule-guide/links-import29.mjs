import {currentLanguage} from '../rule-exchange/i18n-import29.mjs?v=d91fd4a3559b';
const labels = {ko:'규칙 사용 가이드', en:'Rule guide', ja:'ルール活用ガイド'};
const link = document.querySelector('[data-rule-guide-link]');
function refresh() { link.textContent = labels[currentLanguage()]; }
document.addEventListener('kaealert-language-change',refresh);
refresh();
