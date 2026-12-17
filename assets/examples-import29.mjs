import { currentLanguage } from './rule-exchange/i18n-import29.mjs?v=d91fd4a3559b';
import { examples } from './example-text.mjs?v=c3d78dcbe2d7';

const labels = {
  ko: ['예시 알림', '설정 방법', '깨알 알람 울림', '깨알 알람 울리지 않음', '수신 순서와 판단', '시각', '수신', '판단',
    '앱별 규칙 · 모든 조건 만족 · 알람 울리기',
    '깨알은 앱이 보낸 Android 알림만 판단합니다. 예시와 실제 문구가 다르면 조건을 바꾸세요. 다른 규칙은 없고 기본 동작은 무시인 예입니다. 깨알이 울리지 않아도 원래 앱의 알림과 소리는 그대로입니다. 웹 시험은 기기에서 알람을 실행하지 않습니다.',
    '앱에서 직접 설정하려면 등록한 감시 앱을 골라 앱별 규칙을 만드세요. 웹에서 식별자를 모르면 일반 규칙을 공통으로 만들어 먼저 가져온 뒤, 가져오기 완료 화면에서 앱을 고르고 사용할지 선택하세요. 앱 이름으로 자동 연결되지 않습니다. 앱이 지정된 JSON은 해당 앱이 미등록이거나 설치를 확인할 수 없으면 가져오기가 차단됩니다. 다른 앱이 표시되면 저장하지 말고 패키지명을 고쳐 다시 만드세요.',
    '이 방의 공지 중 장소 변경이나 연습 취소만 듣고 싶어요. 다른 방의 같은 문구와 일반 대화는 제외해 주세요. 가상 알림을 기준으로 조건을 설명하고 실제 패키지명은 추측하지 마세요.',
    '외부 AI에 요청하는 예', '앱별 규칙 예제', '첫 규칙을 만들어 보세요'],
  en: ['Sample notification', 'How to set it up', 'KAEALert sounds', 'KAEALert stays silent', 'Notifications in order', 'Time', 'Received', 'Decision',
    'App-specific rule · All conditions match · Sound alarm',
    'KAEALert checks only Android notifications sent by the app. Adjust the sample wording to match yours. These examples assume no other rules and a default of Ignore. The original notification and its sound are unaffected. Web tests never play an alarm on your device.',
    'To set this up in the app, select the registered app and create an app-specific rule. If you do not know the identifier, create a common general rule on the web, import it, then choose the app on the completion screen and decide whether to use it now. Check the app and linked schedule before importing. Apps are not linked by name. JSON with a specified app is blocked if the app’s registration or installation cannot be verified. If another app appears, correct the package name and generate the JSON again.',
    'Only alert me about venue changes or cancellations announced in this chat. Ignore regular messages and similar posts in other chats. Explain the conditions using the fictional notification. Do not guess the package name.',
    'Example request for an AI assistant', 'App-specific examples', 'Try your first rule'],
  ja: ['架空の通知', '設定方法', 'KAEALertのアラームが鳴る', 'KAEALertのアラームが鳴らない', '受信順と判定', '時刻', '受信', '判定',
    'アプリ別ルール · すべての条件に一致 · アラームを鳴らす',
    '判定の対象はアプリが送ったAndroidの通知だけです。実際の文面に合わせて条件を変えてください。他のルールはなく、既定の動作が無視の場合の例です。元のアプリの通知や通知音は変わりません。ウェブのテストで端末のアラームは鳴りません。',
    'アプリで設定する場合は、登録した通知元を選んでアプリ別ルールを作ります。識別子が不明なら、ウェブで一般ルールを共通ルールとして作って取り込み、完了画面で対象アプリを選び、今使うかを決めます。名前だけでは自動で関連付けられません。アプリが指定されたJSONは、アプリが未登録かインストールを確認できない場合に取り込めません。別のアプリが表示されたら保存せず、パッケージ名を直して作り直してください。',
    'このグループの連絡のうち、練習場所の変更と中止だけを知らせてください。別のグループの同じ文面や日常会話は除外します。架空の通知で条件を説明し、パッケージ名は推測しないでください。',
    '外部AIへの依頼例', 'アプリ別ルールの例', '最初のルールを作ってみましょう']
};

function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function render() {
  const lang = currentLanguage();
  const [sample, setup, yes, no, timeline, time, received, decision, defaults, note, next, prompt, request, heading, first] = labels[lang];
  for (const group of document.querySelectorAll('[data-examples]')) {
    const ids = group.dataset.examples.split(' ');
    const lead = ids[0] === 'cold';
    const faq = group.classList.contains('faq');
    const boxes = [];
    if (!faq && !group.firstChild) group.append(element(lead || ids[0] === 'pickup' || ids[0] === 'listing' ? 'h3' : 'h2'));
    if (!faq) group.firstChild.textContent = lead ? first : heading;
    for (const id of ids) {
      const item = examples[lang][id];
      let box = group.querySelector('#example-' + id);
      if (!box) {
        box = element('details');
        box.id = 'example-' + id;
        box.open = id === 'cold';
        box.append(element('summary'), element('div'));
        if (faq) {
          box.dataset.userText = '';
          group.insertBefore(box, group.children[boxes.length]);
        } else {
          group.append(box);
        }
      }
      boxes.push(box);
      box.firstChild.textContent = item.name;
      const content = box.lastChild;
      const message = element('div');
      message.className = 'example-message';
      message.append(element('small', sample + ' · ' + item.app), element('strong', item.title), element('span', item.body));
      const steps = element('div');
      steps.append(element('strong', setup), element('p', item.how));
      if (item.timeline) {
        const table = element('table');
        table.createCaption().textContent = timeline;
        const header = table.createTHead().insertRow();
        for (const label of [time, received, decision]) {
          const th = element('th', label);
          th.scope = 'col';
          header.append(th);
        }
        const body = table.createTBody();
        for (const row of item.timeline) {
          const tr = body.insertRow();
          for (const value of row) tr.insertCell().textContent = value;
        }
        steps.append(table);
      }
      const outcomes = element('dl');
      outcomes.append(element('dt', yes), element('dd', item.yes), element('dt', no), element('dd', item.no));
      if (id !== 'cold') steps.prepend(element('p', defaults));
      const wasOpen = content.querySelector('.example-transfer')?.open;
      content.replaceChildren(message, steps, outcomes, element('p', item.caution));
      if (id === 'cold') {
        const [compare, route] = {
          ko: ['제목이 ‘초록바구니’일 때, ‘냉장 상품 배송 완료’에만 울려요. ‘냉장 상품 배송 출발’과 ‘일반 주문 안내’는 건너뛰어요.', '깨알에서 ‘규칙 → 일반 규칙 → 직접 추가’를 열고 이름을 지은 뒤 등록한 메신저 앱을 고르세요. 아래에서 ‘초록바구니’는 제목, 배송 안내는 본문이에요.'],
          en: ['With Green Basket as the title, skip “Chilled order shipped” and “Order received”. Sound the alarm for “Chilled order delivered”.', 'Open Rules → General rules → Add manually. Name the rule and select the registered messaging app. Green Basket is the title. The delivery message is the body.'],
          ja: ['タイトルが「みどりのかご」なら「冷蔵品の発送」と「注文のご案内」では鳴らさず、「冷蔵品の配達完了」で鳴らします。', '「ルール → 一般ルール → 手動で追加」で名前を付け、登録したメッセージアプリを選びます。「みどりのかご」がタイトル、配達のお知らせが本文です。']
        }[lang];
        content.prepend(element('p', compare), element('p', route));
        const more = element('details');
        more.className = 'example-transfer';
        more.open = !!wasOpen;
        more.append(element('summary', {
          ko: '앱에서 직접 설정하거나 웹에서 만들기',
          en: 'Set up in the app or build on the web',
          ja: 'アプリで設定する場合とウェブで作る場合'
        }[lang]), element('p', next));
        const link = element('a', {ko: 'JSON 가져오기', en: 'Import JSON', ja: 'JSON をインポート'}[lang]);
        link.href = '#import';
        more.append(link);
        content.append(more);
      }
      if (id === 'listing' || id === 'quote') {
        content.append(element('p', {
          ko: '등록한 앱의 식별자를 알면 아래에서 앱별 규칙을 선택하세요. 모르면 공통 일반 규칙으로 가져온 뒤 완료 화면에서 앱을 고르세요.',
          en: 'Choose App-specific rule if you know the registered app’s identifier. Otherwise import a common general rule and choose the app on the completion screen.',
          ja: '識別子が分かる場合は「アプリ別ルール」を選びます。不明なら共通の一般ルールとして取り込み、完了画面で対象アプリを選びます。'
        }[lang]));
      }
      if (id === 'pickup') content.append(element('strong', request), element('blockquote', prompt));
    }
    let guidance = group.querySelector(':scope > [data-example-note]');
    if (!guidance) {
      guidance = element('p');
      guidance.dataset.exampleNote = '';
      guidance.dataset.userText = '';
      boxes.at(-1).after(guidance);
    }
    guidance.textContent = note;
    if (!lead) {
      const updateNote = () => { guidance.hidden = !boxes.some(box => box.open); };
      for (const box of boxes) box.ontoggle = updateNote;
      updateNote();
    }
  }
}
document.addEventListener('kaealert-language-change', render);
render();

const copyUpdates = {
  en: {
    home: 'Find the instructions and JSON format to use with an AI assistant.',
    literal: '.',
    regex: 'Use a regular expression to match a pattern.'
  },
  ja: {
    home: '外部AIに渡す指示とJSON形式を確認できます。',
    literal: 'を使います。',
    regex: 'パターンに一致させるには正規表現を使います。'
  }
};
function renderCleanCopy() {
  const lang = currentLanguage();
  for (const node of document.querySelectorAll('[data-clean-copy]')) {
    if (!node.dataset.ko) node.dataset.ko = node.textContent;
    node.textContent = copyUpdates[lang]?.[node.dataset.cleanCopy] ?? node.dataset.ko;
  }
}
document.addEventListener('kaealert-language-change', renderCleanCopy);
renderCleanCopy();
