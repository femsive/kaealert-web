import {numberEditor, bindExclusion} from './number-editor-import29.mjs?v=d6d44ee7c3c6';
import {selection,checkFields} from './mixed-exchange.mjs';
import { ExchangeError, MAX_CONDITIONS, parseExchange, testRule } from './exchange.mjs';
import { errorText, localize, t, translateTree } from './i18n-import29.mjs?v=d91fd4a3559b';
import { bindMixed } from './mixed-form-import29.mjs?v=6ea15afb2ba8';
import { bindCopy } from './copy.mjs';
import { MAX_INTERVALS, WEEKDAYS } from './schedule-exchange.mjs';

const byId = id => document.getElementById(id);
const ruleForm = byId('rule-form');
const trialForm = byId('trial-form');
const conditions = byId('conditions');
const output = byId('output');
const copy = byId('copy');
const resultLink = byId('result-link');
const ruleMode = byId('create-rule');
const scheduleMode = byId('create-schedule');
const scheduleType = byId('schedule-type');
const conditionReaders = new Map();
let revision = 0;

function show(id, message = '', tone = '') {
  const status = byId(id);
  localize(status, typeof message === 'function' ? message : () => t(message));
  status.dataset.tone = tone;
}

function showError(id, error) {
  if (id === 'form-status' && error.path?.endsWith('.sourcePackage') &&
      error.message === 'com.example.app과 같은 패키지 이름을 입력하세요.') {
    show(id, '앱 이름 대신 ‘기록된 앱 식별자’를 점까지 입력하세요. 식별자를 모르면 일반 규칙의 ‘공통 규칙’을 선택하고 가져온 뒤 앱을 지정하세요.', 'error');
    return;
  }
  const labels = {
    JSON_SYNTAX: 'JSON 구문 오류',
    REGEX_SYNTAX: '정규식 구문 오류',
    REGEX_UNSUPPORTED: '미지원 정규식 문법',
  };
  const location = error.path === '$' ? '' : error.path + ' · ';
  show(id, () => location + (labels[error.code] ? t(labels[error.code]) + ' · ' : '') + errorText(error.message), 'error');
}

function invalidate() {
  revision++;
  output.value = '';
  copy.disabled = true;
  if (resultLink) resultLink.hidden = true;
  show('copy-status');
  show('compatibility-status');
  show('form-status');
  show('trial-status');
}

function updateScope(resetSample = false) {
  const byPackage = byId('rule-scope').value === 'app';
  byId('package-field').hidden = !byPackage;
  byId('sample-package-field').hidden = !byPackage;
  if (resetSample) byId('sample-package').value = byId('rule-package').value;
}

function updateConditionControls() {
  const rows = [...conditions.children];
  byId('condition-count').textContent = rows.length + ' / ' + MAX_CONDITIONS;
  byId('add-condition').disabled = rows.length >= MAX_CONDITIONS;
  rows.forEach((row, index) => {
    localize(row.querySelector('legend'), () => t('조건 {number}', { number: index + 1 }));
    const remove = row.querySelector('[data-remove]');
    remove.disabled = rows.length === 1;
    localize(remove, () => t('조건 {number} 삭제', { number: index + 1 }), 'aria-label');
  });
}

function addCondition(data = { field: 'BODY', op: 'CONTAINS', value: '' }) {
  const row = byId('condition-template').content.firstElementChild.cloneNode(true);
  const field = row.querySelector('[data-field]');
  const op = row.querySelector('[data-op]');
  const value = row.querySelector('[data-value]');
  field.value = data.field;
  op.value = data.op;

  // A textarea normalizes CR and CRLF. Display those imported values as JSON strings
  // so users can edit and round-trip them without changing their matching semantics.
  const escaped = data.value.includes('\r');
  value.value = escaped ? JSON.stringify(data.value) : data.value;
  row.querySelector('[data-value-note]').hidden = !escaped;

  function updateOperator() {
    op.querySelector('[value=NOT_CONTAINS]').disabled = field.value === 'TITLE_OR_BODY';
  }
  updateOperator();
  field.addEventListener('change', () => {
    updateOperator();
    if (op.selectedOptions[0]?.disabled) op.value = 'CONTAINS';
  });
  const numeric = numberEditor(row, field, op, value);
  const read = fields => numeric.active() ? numeric.read(fields) : ({
    field: field.value,
    op: op.value,
    value: escaped ? readJsonString(value.value, 'rule.conditions[' + [...conditions.children].indexOf(row) + '].value') : value.value,
  });
  conditionReaders.set(row, read);
  row.querySelector('[data-remove]').addEventListener('click', () => {
    const focusTo = row.nextElementSibling ?? row.previousElementSibling;
    conditionReaders.delete(row);
    row.remove();
    updateConditionControls();
    invalidate();
    focusTo?.querySelector('[data-field]').focus();
  });
  translateTree(row);
  conditions.append(row);
  updateConditionControls();
  return field;
}

function readRule(fields = [], override = false) {
  return {
    name: byId('rule-name').value,
    sourcePackage: byId('rule-scope').value === 'app' ? byId('rule-package').value : null,
    enabled: byId('rule-enabled').checked,
    action: byId('rule-action').value,
    match: byId('rule-match').value,
    conditions: override ? [] : [...conditionReaders.values()].map(read => read(fields)),
  };
}

function applyRule(rule) {
  byId('rule-name').value = rule.name;
  byId('rule-scope').value = rule.sourcePackage === null ? 'common' : 'app';
  byId('rule-package').value = rule.sourcePackage ?? '';
  byId('rule-enabled').checked = false;
  byId('rule-action').value = rule.action;
  byId('rule-match').value = rule.match;
  conditions.replaceChildren();
  conditionReaders.clear();
  rule.conditions.forEach(addCondition);
  updateScope(true);
  invalidate();
}

function renderJson(text) {
  const result = JSON.parse(text);
  output.value = text;
  copy.disabled = false;
  show('copy-status');
  if (resultLink) resultLink.hidden = false;
  if (result.formatVersion === 6 || result.formatVersion === 4) {
    show('compatibility-status', '결과를 확인하고 ‘전체 복사’를 누르세요. 새 규칙과 일정은 기본적으로 꺼져 있어요. 고급 묶음의 새 항목도 꺼진 상태로 저장돼요.');
    return;
  }
  if (result.formatVersion === 3) {
    show('compatibility-status', '호환용 묶음입니다. 앱이 형식을 지원하는지 미리보기에서 확인하세요. Free는 규칙 합산 5개·일정 3개이며 반복 일정 추가에는 Pro가 필요합니다.');
    return;
  }
  const schedule = result.schedule;
  const compatibility = schedule
    ? '가져오기 미리보기에서 일정과 연결을 확인하세요. 앱에서 저장할 때 규칙과 일정 한도를 확인합니다.'
    : '깨알에서 규칙을 가져오기 전에 미리보기를 확인하세요. 앱에서 저장 한도를 확인합니다.';
  show('compatibility-status', () => t(compatibility) + (schedule?.recurrence ? ' ' + t('반복 일정 추가에는 Pro가 필요합니다.') : ''));
}

// Keep a secondary action beside Generate only when its input section is last.
const generate = byId('generate-json');
const conditionButton = byId('add-condition');
const intervalButton = byId('add-interval');
const conditionHome = conditionButton.parentElement;
const intervalHome = intervalButton.parentElement;
function positionAction(button, home, last) {
  const parent = last ? generate.parentElement : home;
  if (button.parentElement !== parent) parent.insertBefore(button, last ? generate : null);
}

function syncModes() {
  byId('rule-editor').hidden = !ruleMode.checked;
  byId('trial-editor').hidden = !ruleMode.checked;
  byId('schedule-editor').hidden = !scheduleMode.checked;
  const noneSelected = !ruleMode.checked && !scheduleMode.checked;
  byId('generate-json').disabled = noneSelected;
  if (mixed.active()) byId('generate-json').disabled = false;
  else if (noneSelected) show('form-status', '규칙 또는 일정을 선택하세요.');
  mixed.sync();
  positionAction(conditionButton, conditionHome, ruleMode.checked && !scheduleMode.checked && !mixed.active());
  positionAction(intervalButton, intervalHome, scheduleMode.checked && scheduleType.value === 'EXPLICIT' && !mixed.active());
  byId('mixed-add').hidden = !mixed.active();
}

function syncScheduleType() {
  const type = scheduleType.value;
  byId('explicit-fields').hidden = type !== 'EXPLICIT';
  byId('recurrence-fields').hidden = type === 'EXPLICIT';
  byId('recurrence-dates').hidden = type === 'SPECIFIC_DATES';
  byId('weekday-fields').hidden = type !== 'WEEKLY_SELECTED_DAYS';
  byId('interval-days-field').hidden = type !== 'EVERY_N_DAYS';
  byId('monthly-days-field').hidden = type !== 'MONTHLY_DAYS';
  byId('specific-dates-field').hidden = type !== 'SPECIFIC_DATES';
}

function addInterval() {
  const list = byId('schedule-intervals');
  const row = byId('interval-template').content.firstElementChild.cloneNode(true);
  const update = () => {
    byId('add-interval').disabled = list.children.length >= MAX_INTERVALS;
    for (const [index, item] of [...list.children].entries()) {
      localize(item.querySelector('legend'), () => t('시간 구간 {number}', { number: index + 1 }));
      item.querySelector('[data-remove]').disabled = list.children.length === 1;
    }
  };
  row.querySelector('[data-remove]').addEventListener('click', () => {
    row.remove();
    update();
    invalidate();
    byId('add-interval').focus();
  });
  translateTree(row);
  list.append(row);
  update();
  return row.querySelector('[data-start]');
}

function listInput(id) {
  return byId(id).value.trim().split(/[\s,]+/u).filter(Boolean);
}

function integerInput(value) {
  return /^[0-9]+$/u.test(value) ? Number(value) : null;
}

function readSchedule() {
  const type = scheduleType.value;
  const schedule = {
    name: byId('schedule-name').value,
    zoneId: byId('schedule-zone').value,
    enabled: byId('schedule-enabled').checked,
    mode: type === 'EXPLICIT' ? 'EXPLICIT' : 'RECURRING',
  };
  if (type === 'EXPLICIT') {
    schedule.intervals = [...byId('schedule-intervals').children].map(row => ({
      start: row.querySelector('[data-start]').value,
      end: row.querySelector('[data-end]').value,
    }));
    return schedule;
  }
  const recurrence = {
    type,
    startDate: byId('recurrence-start-date').value,
    endDate: byId('recurrence-end-date').value || null,
    startTime: byId('recurrence-start-time').value,
    endTime: byId('recurrence-end-time').value,
    crossesMidnight: byId('crosses-midnight').checked,
  };
  if (type === 'WEEKLY_SELECTED_DAYS') {
    recurrence.weekdays = [...byId('weekdays').querySelectorAll('input:checked')].map(input => input.value);
  } else if (type === 'EVERY_N_DAYS') {
    recurrence.intervalDays = integerInput(byId('interval-days').value);
  } else if (type === 'MONTHLY_DAYS') {
    recurrence.selectedDays = listInput('monthly-days').map(integerInput);
  } else if (type === 'SPECIFIC_DATES') {
    recurrence.selectedDates = listInput('specific-dates').sort();
    recurrence.startDate = recurrence.selectedDates[0] ?? '';
    recurrence.endDate = null;
  }
  schedule.recurrence = recurrence;
  return schedule;
}

function readJsonString(value, path) {
  let decoded;
  try { decoded = JSON.parse(value); } catch { /* handled below */ }
  if (typeof decoded !== 'string') throw new ExchangeError('TYPE', path, '큰따옴표로 감싼 JSON 문자열을 입력하세요.');
  return decoded;
}

const mixed = bindMixed({ readExclude:bindExclusion(), readRule, readSchedule, renderJson, show, showError, invalidate });

byId('add-condition').addEventListener('click', () => {
  if (conditions.children.length >= MAX_CONDITIONS) return;
  addCondition().focus();
  invalidate();
});
ruleForm.addEventListener('input', event => {
  if (event.target.id === 'rule-scope' || event.target.id === 'rule-package') updateScope(true);
  invalidate();
  if (event.target === scheduleType) syncScheduleType();
  syncModes();
});
ruleForm.addEventListener('submit', event => {
  event.preventDefault();
  try {
    const fields = [];
    const rule = !mixed.active() && ruleMode.checked ? readRule(fields) : null;
    renderJson(mixed.active() ? mixed.serialize() : selection(rule, scheduleMode.checked ? readSchedule() : null, fields));
    show('form-status', 'JSON을 만들었습니다.', 'ok');
  } catch (error) {
    if (!(error instanceof ExchangeError)) throw error;
    invalidate();
    showError('form-status', error);
  }
});

byId('load').addEventListener('click', () => {
  try {
    const rule = parseExchange(byId('json-input').value);
    const text = selection(rule,null);
    applyRule(rule);
    byId('use-mixed').checked = false;
    ruleMode.checked = true;
    scheduleMode.checked = false;
    syncModes();
    renderJson(text);
    show('load-status', '검사한 규칙을 폼에 불러왔습니다.', 'ok');
  } catch (error) {
    if (!(error instanceof ExchangeError)) throw error;
    showError('load-status', error);
  }
});
byId('json-input').addEventListener('input', () => show('load-status'));

function sampleValue(field) {
  if (byId(field + '-missing').checked) return null;
  const value = byId('sample-' + field).value;
  return byId('sample-escaped').checked ? readJsonString(value, 'sample.' + field) : value;
}

trialForm.addEventListener('input', () => {
  for (const field of ['title', 'body']) byId('sample-' + field).disabled = byId(field + '-missing').checked;
  show('trial-status');
});
trialForm.addEventListener('submit', event => {
  event.preventDefault();
  try {
    const fields = [];
    const result = testRule(readRule(fields), {
      title: sampleValue('title'), body: sampleValue('body'), sourcePackage: byId('sample-package').value,
    }, checkFields(fields));
    if (result.status === 'outside-scope') {
      show('trial-status', '시험할 앱 식별자가 달라요. 규칙에 입력한 식별자와 비교하세요.');
      return;
    }
    show('trial-status', () => {
      const labels = result.results.map((matched, index) =>
        t('조건 {number}', { number: index + 1 }) + ' ' + t(matched ? '일치' : '미일치'));
      const outcome = result.status === 'matched' ? t('일치') : t('미일치');
      return outcome + ' (' + labels.join(', ') + ')';
    }, result.status === 'matched' ? 'ok' : '');
  } catch (error) {
    if (!(error instanceof ExchangeError)) throw error;
    showError('trial-status', error);
  }
});

bindCopy(copy, output, copied => {
  if (copied) show('copy-status', '복사했어요. 깨알에서 ‘규칙 → JSON 가져오기 → JSON 직접 붙여넣기’를 열고 붙여넣은 뒤 ‘내용 확인’을 누르세요. 공통 일반 알람 규칙은 저장 후 완료 화면에서 적용할 앱을 고를 수 있어요.', 'ok');
  else show('copy-status', '자동 복사에 실패했습니다. 선택된 JSON을 직접 복사하세요.', 'error');
}, { version: () => revision });

addCondition();
updateScope();
byId('creation-modes').hidden = false;
const labels = ['월', '화', '수', '목', '금', '토', '일'];
WEEKDAYS.forEach((day, index) => {
  const label = document.createElement('label');
  label.className = 'check';
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.value = day;
  const text = document.createElement('span');
  localize(text, () => t(labels[index]));
  label.append(input, text);
  byId('weekdays').append(label);
});
for (const zone of new Set(['UTC', 'Asia/Seoul', ...(Intl.supportedValuesOf?.('timeZone') ?? [])])) {
  const option = document.createElement('option');
  option.value = zone;
  byId('schedule-zones').append(option);
}
addInterval();
byId('add-interval').addEventListener('click', () => {
  addInterval().focus();
  invalidate();
});
syncModes();
