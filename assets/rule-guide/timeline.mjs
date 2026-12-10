import {alarmResult, alarmText} from './alarm-result.mjs';
import {finalAlarm} from './example-results.mjs';

const copy = {
  ko: {
    outside: '문구 일치 · 이 규칙의 적용 시간 아님', noMatch: '이 고급 규칙이 적용되지 않음',
    date: '매일 09:00–10:00', limit: '처음 2개의 서로 다른 사건에서는 알람이 울리지 않음', count: '집계',
    repeat: '같은 사건', today: '첫날 · 09:00–10:00', tomorrow: '다음 날 · 새 일정 구간',
    boundary: '첫날 · 일정 종료 시각', bInterval: '마지막 일치 수신부터 30초',
    bHelp: 'R1·R2는 서로 다른 장비입니다. 시작과 종료 시각은 장비별로 기록합니다.',
    stage: '단계', length: '30초', previous: '이전 대기', started: '대기 시작', restarted: '대기 다시 시작',
    nonmatchingElapsed: '직전 일치 수신 후 9초 · 문구가 맞지 않아 대기 유지',
    unchanged: '대기 유지', elapsed: '이전 대기가 정확히 30초에 끝남',
    sequence: '받은 순서대로 표시 · 간격은 실제 시간 비율과 다릅니다.',
    boundaryAlarm: '09:00–10:00 일정은 A형에만 연결합니다. 10:00에는 A형 적용 시간이 끝나고, 항상 켜 둔 일반 규칙에 일치해 알람이 울립니다.', match: '고급 규칙 조건'
  },
  en: {
    outside: 'Text matches · Outside this rule’s active hours', noMatch: 'This advanced rule does not apply',
    date: 'Daily, 09:00–10:00', limit: 'No alarm for the first 2 distinct events', count: 'Count',
    repeat: 'Same event', today: 'Day 1 · 09:00–10:00', tomorrow: 'Next day · New schedule window',
    boundary: 'Day 1 · End of the schedule window', bInterval: '30 seconds from the last matching notification',
    bHelp: 'R1 and R2 are different devices. Each keeps its own start and end times.',
    stage: 'Step', length: '30 s', previous: 'Previous wait', started: 'Wait starts', restarted: 'Wait restarts',
    nonmatchingElapsed: '9 seconds since the last match · the text does not match, so the wait stays unchanged',
    unchanged: 'Wait unchanged', elapsed: 'Previous wait ends at exactly 30 seconds',
    sequence: 'Shown in receipt order · Spacing does not represent elapsed time.',
    boundaryAlarm: 'The 09:00–10:00 schedule applies only to rule A. At 10:00, rule A is outside its active hours, and the always-active general rule matches and sounds the alarm.', match: 'Advanced rule condition'
  },
  ja: {
    outside: '文言は一致 · このルールの適用時間外', noMatch: 'この高度なルールは適用されない',
    date: '毎日 09:00～10:00', limit: '最初の異なる2件ではアラームが鳴らない', count: '集計',
    repeat: '同じイベント', today: '初日 · 09:00～10:00', tomorrow: '翌日 · 新しいスケジュール区間',
    boundary: '初日 · スケジュールの終了時刻', bInterval: '最後に一致した通知から30秒',
    bHelp: 'R1とR2は別の機器です。機器ごとに開始時刻と終了時刻を記録します。',
    stage: 'ステップ', length: '30秒', previous: '前の待機', started: '待機開始', restarted: '待機をやり直す',
    nonmatchingElapsed: '前回一致から9秒 · 文言が一致しないため待機を維持',
    unchanged: '待機を維持', elapsed: '前の待機がちょうど30秒で終了',
    sequence: '受信順に表示 · 間隔は実際の時間の比率を表しません。',
    boundaryAlarm: '09:00～10:00のスケジュールはA型だけに適用します。10:00にはA型の適用時間が終わり、常に有効な一般ルールに一致してアラームが鳴ります。', match: '高度なルールの条件'
  }
};

// These visual annotations describe the fixed, validated examples in advanced.json.
const counts = [
  {before: 0, after: 1, phase: 'today'},
  {before: 1, after: 1},
  {before: 1, after: 2},
  {before: 2, after: 3},
  {before: 3, after: 3, repeat: true},
  {before: 3, after: 3, eligibility: 'noMatch'},
  {eligibility: 'outside', phase: 'boundary'},
  {before: 0, after: 1, phase: 'tomorrow'}
];

const windows = [
  {target: 'R1', current: ['09:00:00', '09:00:30'], change: 'started'},
  {target: 'R1', previous: ['09:00:00', '09:00:30'], current: ['09:00:20', '09:00:50'], change: 'restarted'},
  {target: 'R2', current: ['09:00:25', '09:00:55'], change: 'started', retained: ['09:00:20', '09:00:50']},
  {target: 'R1', current: ['09:00:20', '09:00:50'], change: 'unchanged', eligibility: 'noMatch'},
  {target: 'R1', previous: ['09:00:20', '09:00:50'], current: ['09:00:40', '09:01:10'], change: 'restarted'},
  {target: 'R1', previous: ['09:00:40', '09:01:10'], current: ['09:01:10', '09:01:40'], change: 'restarted', expired: true}
];

const safe = value => String(value ?? '').replace(/[&<>"']/gu, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

function stepsFor(item) {
  return item.id === 'a' ? counts : windows;
}

function statusText(item, labels, lang, index) {
  return labels.stage+' '+(index+1)+' / '+item.steps.length+' · '+item.steps[index].event+
    ' · '+alarmText(lang, finalAlarm[item.id][index]);
}

function countVisual(step, visual, labels) {
  if (visual.after === undefined) return '<p class="rg-stage-explain">'+safe(step.state)+'</p>';
  const dots = [1, 2, 3].map(n =>
    '<i class="'+(n<=visual.after ? 'rg-count-filled' : '')+'" '+(n===3 ? 'data-count-over' : '')+'></i>'
  ).join('');
  const detail = step.state.replace(/^(?:새 구간 |New window · |新しい区間で )?\d+ → \d+(?: · )?/u,'');
  const explanation = visual.repeat ? labels.repeat+' · '+detail : (detail || labels.tomorrow);
  return '<div class="rg-count" data-a-count="'+visual.after+'">'+
    '<b>'+safe(labels.count)+' '+visual.before+' → '+visual.after+'</b>'+
    '<span class="rg-count-track" aria-hidden="true">'+dots+'</span></div>'+
    '<p class="rg-stage-explain">'+safe(explanation)+'</p>';
}

function windowBar(interval, target, heading, labels, previous) {
  const [start, end] = interval;
  return '<div class="rg-window'+(previous?' rg-window-previous':'')+'" data-b-target="'+target+'"'+
    ' data-window-start="'+start+'" data-window-end="'+end+'">'+
    '<span class="rg-window-label"><strong>'+target+'</strong> '+safe(heading)+'</span>'+
    '<div class="rg-window-track"><time>'+start+'</time>'+
    '<span class="rg-window-length"><span>'+safe(labels.length)+'</span></span>'+
    '<time>'+end+'</time></div></div>';
}

function waitVisual(step, visual, labels) {
  const {target, previous, current, change, retained, expired} = visual;
  return '<div class="rg-window-set">'+
    (previous ? windowBar(previous,target,expired ? labels.elapsed : labels.previous,labels,true) : '')+
    windowBar(current,target,labels[change],labels,false)+
    (retained ? windowBar(retained,'R1',labels.unchanged,labels,true) : '')+
    '</div><p class="rg-stage-explain">'+safe(visual.eligibility==='noMatch' ? labels.nonmatchingElapsed : step.state)+'</p>';
}

function stage(item, step, visual, index, labels, lang) {
  return '<li class="step rg-step" '+(index===0?'aria-current="step"':'')+
    (visual.phase?' data-phase="'+visual.phase+'"':'')+'>'+
    (visual.phase?'<div class="rg-phase">'+safe(labels[visual.phase])+'</div>':'')+
    '<div class="rg-stage-body"><div class="rg-stage-event">'+
    '<span class="step-time">'+safe(step.time)+'</span><h4>'+safe(step.event)+'</h4>'+
    '<span class="rg-stage-match">'+safe(labels.match)+' · '+safe(visual.eligibility ? labels[visual.eligibility] : step.match)+'</span></div>'+
    '<div class="rg-stage-state">'+(item.id==='a' ? countVisual(step,visual,labels) : waitVisual(step,visual,labels))+
    (visual.phase==='boundary' ? '<p class="rg-alarm-scope">'+safe(labels.boundaryAlarm)+'</p>' : '')+
    alarmResult(lang,finalAlarm[item.id][index])+'</div></div></li>';
}

export function renderTimeline(item, lang, t, imageMarkup = '') {
  const labels = copy[lang], annotations = stepsFor(item);
  const a = item.id === 'a';
  return '<section class="advanced-example rg-advanced" id="'+safe(item.id)+'"><h3>'+safe(item.title)+'</h3>'+
    '<p class="rule-lead">'+safe(item.lead)+'</p>'+
    '<div class="rule-setting"><span class="proof-label">'+safe(t.setup)+'</span>'+safe(item.setup)+'</div>'+
    imageMarkup+
    '<div class="rg-timeline-head">'+
    '<span class="proof-label">'+safe(t.timeline)+'</span>'+
    '<p class="rg-timeline-key">'+safe(a ? labels.date+' · '+labels.limit : labels.bInterval)+'</p>'+
    (a ? '' : '<p>'+safe(labels.bHelp)+'</p>')+
    '<p class="rg-sequence">'+safe(labels.sequence)+'</p><p class="rg-alarm-scope">'+safe(t.alarmScope)+'</p></div>'+
    '<div class="step-buttons"><button type="button" class="secondary" data-step="prev" aria-disabled="true">'+safe(t.prev)+'</button>'+
    '<button type="button" class="secondary" data-step="next">'+safe(t.next)+'</button>'+
    '<button type="button" class="secondary" data-step="reset">'+safe(t.reset)+'</button></div>'+
    '<p class="step-status" aria-live="polite">'+safe(statusText(item,labels,lang,0))+'</p>'+
    '<ol class="timeline rg-timeline" role="list">'+item.steps.map((step,index)=>
      stage(item,step,annotations[index],index,labels,lang)).join('')+'</ol>'+
    '<div class="rule-note"><p><strong>'+safe(t.note)+'</strong> '+safe(item.note)+'</p></div></section>';
}

export function initTimeline(section, lang, item) {
  const timelineLabels = copy[lang];
  const steps = [...section.querySelectorAll('.step')];
  const prev = section.querySelector('[data-step=prev]');
  const next = section.querySelector('[data-step=next]');
  const status = section.querySelector('.step-status');
  let current=0;
  function move(index) {
    if (index<0 || index>=steps.length || index===current) return;
    steps[current].removeAttribute('aria-current');
    steps[index].setAttribute('aria-current','step');
    current=index;
    prev.setAttribute('aria-disabled',String(current===0));
    next.setAttribute('aria-disabled',String(current===steps.length-1));
    status.textContent = statusText(item,timelineLabels,lang,current);
  }
  prev.addEventListener('click',()=>move(current-1));
  next.addEventListener('click',()=>move(current+1));
  section.querySelector('[data-step=reset]').addEventListener('click',()=>move(0));
}
