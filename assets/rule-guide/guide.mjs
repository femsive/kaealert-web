import {currentLanguage} from '../rule-exchange/i18n.mjs?v=2c4f0c45ff5a';
import {general, advanced, screens} from './content.mjs';
import {additionalScreens} from './settings-screens.mjs';
import {renderNotice} from './notifications.mjs';
import {renderTimeline, initTimeline} from './timeline.mjs';
import {resultCopy} from './result-copy.mjs';

const ui = {
  ko: {
    skip:'본문으로 건너뛰기', brand:'깨알', menu:'주 메뉴', title:'규칙 사용 가이드', language:'언어',
    builder:'규칙 만들기', help:'사용 설명서', faq:'FAQ', ai:'외부 AI 안내', privacy:'개인정보',
    toc:'이 페이지에서', general:'일반 규칙', advanced:'고급 규칙', topics:'조건 조합과 평가 순서',
    setup:'설명용 설정', assumption:'이 예에서 알람이 울리는 조건', examples:'합성 수신 알림',
    match:'조건 판정', result:'최종 알람', note:'설정할 때', alertTitle:'제목', body:'본문', empty:'(비어 있음)',
    evidence:'실제 제품 화면 보기', timeline:'설명용 타임라인', state:'바뀐 상태', outcome:'이 단계 결과',
    prev:'이전 단계', next:'다음 단계', reset:'처음부터', stage:'단계', source:'화면 출처', advancedSummary:'두 예에서는 전체·앱 감시가 켜져 있고 알림 접근·수신과 알람 재생이 가능하며, 각 알림을 받을 때 이미 울리는 알람은 없다고 가정합니다. 대상 앱의 일반 규칙 「알림 제목에 값이 있으면 → 알람 울리기」는 항상 켜져 있습니다. 제목이 있는 ‘정상’ 알림도 이 일반 규칙에 일치합니다. 앱 기본 동작은 무시하기이고, 예에 나오는 고급 규칙 외에 알람을 막는 규칙은 없습니다.', advancedVariation:'일반 규칙이 일치하지 않으면 앱 기본 동작 등이 알람 여부에 영향을 줍니다. 아래 결과는 이 설정의 알람 판정 예시입니다.', alarmScope:'각 예시의 알람 판정을 표시합니다. 실제 소리가 나는지 확인한 결과가 아닙니다.', advancedCheck:'추출 키와 적용 조건', advancedTip:'새 고급 규칙은 꺼진 상태로 저장됩니다. 설정과 적용 앱을 확인한 뒤 켜세요. 필요한 키가 없거나 중복돼 하나로 정할 수 없거나 제외 조건에 맞으면 해당 고급 단계는 건너뜁니다. 선행 규칙이 평가를 끝낸 알림은 이 단계에 도달하지 않습니다.'
  },
  en: {
    skip:'Skip to content', brand:'KAEALert', menu:'Main navigation', title:'Rule guide', language:'Language',
    builder:'Create rules', help:'User guide', faq:'FAQ', ai:'External AI guide', privacy:'Privacy',
    toc:'On this page', general:'General rules', advanced:'Advanced rules', topics:'Combining and evaluating conditions',
    setup:'Example setup', assumption:'When the alarm sounds in these examples', examples:'Sample notifications',
    match:'Condition check', result:'Final alarm', note:'Setup tip', alertTitle:'Title', body:'Body', empty:'(empty)',
    evidence:'See product screens', timeline:'Illustrated timeline', state:'State after receipt', outcome:'Outcome at this step',
    prev:'Previous step', next:'Next step', reset:'Start over', stage:'Step', source:'Image source', advancedSummary:'Both examples assume overall and app monitoring are on, notifications can be accessed and received, playback is available, and no alarm is already active for each receipt. An always-active general rule uses Notification title → Has a value → Sound alarm. A notification titled “Normal” matches it too. The app default is Ignore. No rule other than the featured advanced rule can prevent the alarm in either example.', advancedVariation:'If no general rule matches, the app default and other settings can change the outcome. The results below apply to this setup.', alarmScope:'The examples show an alarm decision for each notification. They do not report an audible playback test.', advancedCheck:'Extracted keys and eligibility', advancedTip:'New advanced rules start disabled. Verify the settings and monitored app before enabling one. If a required key is missing or ambiguous, or if the notification matches an exclusion, the advanced stage is skipped. A notification never reaches this stage if an earlier rule ends evaluation.'
  },
  ja: {
    skip:'本文へ移動', brand:'KAEALert', menu:'メインメニュー', title:'ルール活用ガイド', language:'言語',
    builder:'ルールを作成', help:'使い方ガイド', faq:'よくある質問', ai:'外部AIガイド', privacy:'プライバシー',
    toc:'このページの内容', general:'一般ルール', advanced:'高度なルール', topics:'条件の組み合わせと評価順序',
    setup:'設定例', assumption:'この例でアラームが鳴る条件', examples:'架空の受信通知',
    match:'条件の判定', result:'最終アラーム', note:'設定時の注意', alertTitle:'タイトル', body:'本文', empty:'（空欄）',
    evidence:'実際の製品画面を見る', timeline:'説明用タイムライン', state:'受信後の状態', outcome:'この時点の結果',
    prev:'前のステップ', next:'次のステップ', reset:'最初から', stage:'ステップ', source:'画像の出典', advancedSummary:'どちらの例も、全体とアプリの監視がオンで通知の取得・受信とアラーム再生が可能であり、各通知の受信時にアラームが鳴っていないものとします。対象アプリの一般ルール「通知タイトルに値がある → アラームを鳴らす」は常に有効です。タイトルが「正常」の通知もこの一般ルールに一致します。既定の動作は「無視する」で、例に示す高度なルール以外にアラームを止めるルールはありません。', advancedVariation:'一般ルールが一致しない場合、アプリの既定の動作などがアラームの有無に影響します。以下はこの設定での結果です。', alarmScope:'通知ごとのアラーム判定例です。実際に音が鳴るかを確認した結果ではありません。', advancedCheck:'抽出キーと適用条件', advancedTip:'新しい高度なルールはオフで保存されます。対象アプリと設定を確認してからオンにしてください。必須キーが欠けているか、重複して1つに定められない、または除外条件に該当する場合、この高度な処理はスキップされます。先行ルールが評価を終了した通知はこの処理まで進みません。'
  }
};

const encode = value => String(value ?? '').replace(/[&<>"']/gu, ch => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[ch]);
const topicBody = value => (Array.isArray(value) ? value : [value]).map(para => '<p>'+encode(para)+'</p>').join('');

function figure(image) {
  return '<figure><img src="../assets/rule-guide/screens/'+encode(image.file)+'" alt="'+encode(image.alt)+
    '" width="'+encode(image.width)+'" height="'+encode(image.height)+'"><figcaption>'+encode(image.caption)+'</figcaption></figure>';
}

function proof(images, t, open = false) {
  if (!images?.length) return '';
  return '<details class="editor-disclosure" '+(open?'open':'')+'><summary>'+encode(t.evidence)+'</summary>'+
    '<div class="editor-proof">'+images.map(figure).join('')+'</div></details>';
}

function rule(item, lang, t, images) {
  return '<section class="rule-example" id="'+encode(item.id)+'"><h3>'+encode(item.title)+'</h3>'+
    '<p class="rule-lead">'+encode(item.lead)+'</p>'+
    '<div class="rule-setting"><span class="proof-label">'+encode(t.setup)+'</span>'+encode(item.setup)+'</div>'+
    (images?.length ? proof(images,t) : '')+
    '<div class="rule-comparison">'+item.examples.map((ex,i) => renderNotice(ex,t,lang,i,item.id)).join('')+'</div>'+
    '<div class="rule-note"><p><strong>'+encode(t.note)+'</strong> '+encode(item.note)+'</p></div></section>';
}

function topic(item, open) {
  return '<details id="'+encode(item.id)+'" class="rule-topic" '+(open?'open':'')+
    '><summary>'+encode(item.title)+'</summary>'+topicBody(item.body)+'</details>';
}

const tocLink = (id,title,isGroup) => '<a class="toc-'+(isGroup?'group':'child')+'" href="#'+encode(id)+'">'+encode(title)+'</a>';

function render() {
  const lang = currentLanguage();
  const t = ui[lang], g = general[lang], a = advanced[lang];
  const copy = resultCopy[lang];
  const original = screens[lang] ?? {};
  const supplemental = additionalScreens[lang] ?? {};
  const images = key => {
    const current = supplemental[key] ?? [];
    return key === 'b' && current.length ? current : [...current,...(original[key] ?? [])];
  };
  document.querySelectorAll('[data-ui]').forEach(el => { el.textContent=t[el.dataset.ui]; });
  document.querySelectorAll('[data-ui-label]').forEach(el => { el.setAttribute('aria-label',t[el.dataset.uiLabel]); });
  document.title = t.title+' · '+t.brand;
  document.querySelector('#guide-intro').textContent = g.intro;
  document.querySelector('#guide-toc').innerHTML = '<strong>'+encode(t.toc)+'</strong>'+
    tocLink('general',t.general,true)+g.items.map(item=>tocLink(item.id,item.title,false)).join('')+
    tocLink('topics',t.topics,true)+tocLink('advanced',t.advanced,true)+a.items.map(item=>tocLink(item.id,item.title,false)).join('');
  const body = document.querySelector('#guide-content');
  const assumption = (title,copy,detail) =>
    '<div class="rule-assumption alarm-assumptions"><strong>'+encode(title)+'</strong><p>'+encode(copy)+'</p><p class="alarm-assumption-note">'+encode(detail)+'</p></div>';
  body.innerHTML = '<section class="guide-section" id="general"><h2>'+encode(t.general)+'</h2>'+
    assumption(t.assumption,g.assumption,t.alarmScope)+
    proof(images('general'),t)+g.items.map(item=>rule(item,lang,t,images(item.id))).join('')+'</section>'+
    '<section class="guide-section" id="topics"><h2>'+encode(t.topics)+'</h2>'+
    g.topics.map(item=>topic(item.id==='combine' ? {...item, body:copy.combine} : item,item.id==='combine')).join('')+'</section>'+
    '<section class="guide-section" id="advanced"><h2>'+encode(t.advanced)+'</h2>'+
    assumption(t.assumption,t.advancedSummary,t.advancedVariation)+topic({id:'advanced-keys',title:t.advancedCheck,body:[t.advancedTip,copy.order]},false)+proof(images('advanced'),t)+a.items.map(item=>renderTimeline({...item,...copy[item.id]},lang,t,proof(images(item.id),t))).join('')+'</section>';
  body.querySelectorAll('.advanced-example').forEach(section => initTimeline(section,lang,a.items.find(item=>item.id===section.id),t));
}

document.addEventListener('kaealert-language-change',render);
render();
if (location.hash) {
  requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
}
