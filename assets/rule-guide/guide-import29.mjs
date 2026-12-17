import {currentLanguage} from '../rule-exchange/i18n-import29.mjs?v=d91fd4a3559b';
import { guideContent } from './content-first.mjs?v=f547ac2a1f3f';

const ui = {
  ko: {
    skip:'본문으로 건너뛰기', brand:'깨알', menu:'주 메뉴', title:'규칙 사용 가이드', language:'언어',
    builder:'규칙 만들기', help:'사용 설명서', faq:'FAQ', ai:'외부 AI 안내', privacy:'개인정보',
    toc:'이 페이지에서', general:'일반 규칙', advanced:'고급 규칙', topics:'조건 조합과 평가 순서',
    advancedCheck:'추출 키와 적용 조건', advancedTip:'새 고급 규칙은 꺼진 상태로 저장됩니다. 설정과 적용 앱을 확인한 뒤 켜세요. 필요한 키가 없거나 중복돼 하나로 정할 수 없거나 제외 조건에 맞으면 해당 고급 단계는 건너뜁니다. 선행 규칙이 평가를 끝낸 알림은 이 단계에 도달하지 않습니다.'
  },
  en: {
    skip:'Skip to content', brand:'KAEALert', menu:'Main navigation', title:'Rule guide', language:'Language',
    builder:'Create rules', help:'User guide', faq:'FAQ', ai:'External AI guide', privacy:'Privacy',
    toc:'On this page', general:'General rules', advanced:'Advanced rules', topics:'Combining and evaluating conditions',
    advancedCheck:'Extracted keys and eligibility', advancedTip:'New advanced rules start disabled. Verify the settings and monitored app before enabling one. If a required key is missing or ambiguous, or if the notification matches an exclusion, the advanced stage is skipped. A notification never reaches this stage if an earlier rule ends evaluation.'
  },
  ja: {
    skip:'本文へ移動', brand:'KAEALert', menu:'メインメニュー', title:'ルール活用ガイド', language:'言語',
    builder:'ルールを作成', help:'使い方ガイド', faq:'よくある質問', ai:'外部AIガイド', privacy:'プライバシー',
    toc:'このページの内容', general:'一般ルール', advanced:'高度なルール', topics:'条件の組み合わせと評価順序',
    advancedCheck:'抽出キーと適用条件', advancedTip:'新しい高度なルールはオフで保存されます。対象アプリと設定を確認してからオンにしてください。必須キーが欠けているか、重複して1つに定められない、または除外条件に該当する場合、この高度な処理はスキップされます。先行ルールが評価を終了した通知はこの処理まで進みません。'
  }
};

const encode = value => String(value ?? '').replace(/[&<>"']/gu, ch => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[ch]);
const topicBody = value => (Array.isArray(value) ? value : [value]).map(para => '<p>'+encode(para)+'</p>').join('');

function topic(item, open) {
  return '<details id="'+encode(item.id)+'" class="rule-topic" '+(open?'open':'')+
    '><summary>'+encode(item.title)+'</summary>'+topicBody(item.body)+'</details>';
}

const tocLink = (id,title,isGroup) => '<a class="toc-'+(isGroup?'group':'child')+'" href="#'+encode(id)+'">'+encode(title)+'</a>';

function render() {
  const lang = currentLanguage();
  const t = ui[lang], g = guideContent[lang];
  document.querySelectorAll('[data-ui]').forEach(el => { el.textContent=t[el.dataset.ui]; });
  document.querySelectorAll('[data-ui-label]').forEach(el => { el.setAttribute('aria-label',t[el.dataset.uiLabel]); });
  document.title = t.title+' · '+t.brand;
  document.querySelector('#guide-intro').textContent = g.intro;
  document.querySelector('#guide-toc').innerHTML = '<strong>'+encode(t.toc)+'</strong>'+
    tocLink('general',t.general,true)+tocLink('topics',t.topics,true)+tocLink('advanced',t.advanced,true);
  document.querySelector('#guide-content').innerHTML =
    '<section class="guide-section" id="general"><h2>'+encode(t.general)+'</h2><dl>'+
    g.operators.map(item=>'<dt id="'+encode(item.id)+'"><strong>'+encode(item.title)+'</strong></dt><dd>'+topicBody(item.body)+'</dd>').join('')+'</dl></section>'+
    '<section class="guide-section" id="topics"><h2>'+encode(t.topics)+'</h2>'+
    g.topics.map(item=>topic(item,item.id==='combine')).join('')+'</section>'+
    '<section class="guide-section" id="advanced"><h2>'+encode(t.advanced)+'</h2>'+
    topic({id:'advanced-keys',title:t.advancedCheck,body:[t.advancedTip,g.order]},true)+
    g.advanced.map(item=>'<h3 id="'+encode(item.id)+'">'+encode(item.title)+'</h3>'+topicBody(item.body)).join('')+'</section>';
}

document.addEventListener('kaealert-language-change',render);
render();
if (location.hash) {
  requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
}
