import {alarmResult} from './alarm-result.mjs';

const copy = {
  ko: {
    sample: '합성 수신 알림',
    apps: ['서비스 상태', '팀 소식', '소포 알림', '장비 상태', '문의 접수'],
    missing: '본문 없음',
    empty: '빈 본문',
    match: '일치', alarm: '알람 판정', fallback: '앱 기본 동작 · 무시하기'
  },
  en: {
    sample: 'Sample notification',
    apps: ['Service Status', 'Team Updates', 'Parcel Updates', 'Device Monitor', 'Support Desk'],
    missing: 'No body field',
    empty: 'Empty body field',
    match: 'Matches', alarm: 'Alarm decision', fallback: 'App default · Ignore'
  },
  ja: {
    sample: '架空の受信通知',
    apps: ['サービス状況', 'チーム連絡', '荷物のお知らせ', '機器モニター', '問い合わせ受付'],
    missing: '本文なし',
    empty: '空の本文',
    match: '一致', alarm: 'アラーム判定', fallback: 'アプリの既定動作 · 無視する'
  }
};

const appByRule = {
  contains: 0,
  'not-contains': 1,
  equals: 2,
  'not-equals': 2,
  exists: 3,
  'not-exists': 3,
  'text-pattern': 4,
  'not-text-pattern': 4,
  regex: 3
};

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/gu, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[char]);
}

function highlight(text, needle) {
  const source = String(text ?? '');
  const start = needle ? source.indexOf(needle) : -1;
  if (start < 0) return escapeHtml(source);
  const end = start + needle.length;
  return escapeHtml(source.slice(0,start))+'<mark>'+escapeHtml(source.slice(start,end))+'</mark>'+escapeHtml(source.slice(end));
}

export function renderNotice(example, t, language, index, ruleId = '') {
  const c = copy[language];
  const id = index === 0 ? 'A' : 'B';
  const app = c.apps[appByRule[ruleId] ?? 0];
  const missing = example.present === false;
  const empty = !missing && example.body === '';
  const rings = example.result === c.alarm;
  const body = missing || empty
    ? '<span class="notice-field-state">'+escapeHtml(missing ? c.missing : c.empty)+'</span>'
    : highlight(example.body, example.highlight);
  return `<article class="notice comparison-notice" aria-label="${escapeHtml(c.sample)} ${id}">
    <div class="notice-device">
      <div class="notice-meta">
        <span class="notice-app">${escapeHtml(app)}</span>
        <span class="notice-example">${escapeHtml(c.sample)} <b>${id}</b></span>
      </div>
      <p class="notice-title"><span class="notice-sr">${escapeHtml(t.alertTitle)} </span>${highlight(example.title, example.highlight)}</p>
      <p class="notice-body" data-body-state="${missing ? 'missing' : empty ? 'empty' : 'present'}"><span class="notice-sr">${escapeHtml(t.body)} </span>${body}</p>
    </div>
    <dl class="notice-decisions">
      <div><dt>${escapeHtml(t.match)}</dt><dd class="notice-match" data-match="${example.match === c.match}">${escapeHtml(example.match)}</dd></div>
      <div><dt>${escapeHtml(t.result)}</dt><dd class="notice-result">${alarmResult(language,rings)}${rings ? "" : '<small class="alarm-reason">'+escapeHtml(c.fallback)+'</small>'}</dd></div>
    </dl>
  </article>`;
}
