import {compare, operators, validNumber} from './numeric.mjs';
import {currentLanguage, localize} from './i18n-import29.mjs?v=d91fd4a3559b';
import {ExchangeError} from './exchange.mjs';
import {checkFields} from './mixed-exchange.mjs';

const text = words => words.split('/')[{ko:0,en:1,ja:2}[currentLanguage()]];
const translate = (el, words) => localize(el, () => text(words));
const labels = ['미만/Less than/未満','이하/At most/以下','초과/Greater than/超過',
  '이상/At least/以上','같음/Equal/等しい','같지 않음/Not equal/等しくない'];
const invalid = '기준값과 추출 설정을 확인하세요./Check the threshold and extraction settings./基準値と抽出設定を確認してください。';
function option(el,key,label) {
  const item = new Option('',key);
  translate(item,label);
  el.add(item);
}

export function numberEditor(container,field,op,value) {
  const box = document.createElement('div');
  box.className = 'numeric-settings';
  const grid = document.createElement('div');
  grid.className = 'fields';
  box.append(grid);
  container.insertBefore(box,value?.parentElement ?? null);
  function control(name,label,choices) {
    const wrap = document.createElement('label');
    const caption = document.createElement('span');
    translate(caption,label);
    const el = document.createElement(choices ? 'select' : 'input');
    el.dataset.numeric = name;
    if (choices) for (const [key,words] of choices) option(el,key,words.includes('/') ? words : [words,words,words].join('/'));
    wrap.append(caption,el);
    grid.append(wrap);
    return el;
  }
  operators.forEach((key,i)=>option(op,key,['숫자','Number','数値'].map((name,j)=>name+' · '+labels[i].split('/')[j]).join('/')));
  const source = control('source','읽을 범위/Read from/読み取り範囲',[
    ['full','전체/Entire field/フィールド全体'],['row','항목명으로 찾기/Named row/項目名で検索']]);
  const label = control('label','항목명/Row label/項目名');
  const separator = control('separator','행 구분자/Row separator/行の区切り',[[':',':'],['=','=']]);
  const column = control('column','열 구분자/Column separator/列の区切り',[['','없음/None/なし'],['|','|'],[';',';']]);
  const index = control('index','열 위치 (0부터)/Column (from 0)/列番号（0から）');
  index.value = '0';
  const scope = control('scope','추출 방식/Extraction/抽出方法',[['WHOLE','값 전체/Whole value/値全体'],['PAREN_END','끝 괄호/Final parentheses/末尾の括弧']]);
  const position = control('position','단위 위치/Unit position/単位の位置',[['SUFFIX','숫자 뒤/After/数値の後'],['PREFIX','숫자 앞/Before/数値の前']]);
  const unit = control('unit','단위/Unit/単位');
  const gap = control('gap','단위 간격/Unit spacing/単位との間隔',[['0','붙여 쓰기/No space/空白なし'],['1','한 칸/One space/空白1つ']]);
  const threshold = control('threshold','기준값/Threshold/基準値');
  threshold.placeholder = '20';
  const details = document.createElement('details');
  const heading = document.createElement('summary');
  translate(heading,'고급 설정/Advanced settings/詳細設定');
  heading.style.cssText='min-height:44px;line-height:44px';
  const summary = document.createElement('p');
  summary.className='hint';
  summary.style.overflowWrap='anywhere';
  summary.dataset.userText='';
  const link = document.createElement('a');
  link.href='../ai-guide/';
  translate(link,'복잡한 규칙은 외부 AI 안내 보기/See the AI guide for complex rules/複雑なルールは外部AIガイドへ');
  const settings = document.createElement('div');
  settings.className='fields';
  settings.append(...[source,label,separator,column,index,scope,position,gap].map(el=>el.parentElement));
  grid.prepend(threshold.parentElement);
  details.append(heading,settings,link);
  box.append(summary,details);
  const sample = document.createElement('textarea');
  sample.rows=2;
  sample.dataset.numeric='sample';
  const sampleLabel = document.createElement('label');
  const title = document.createElement('span');
  translate(title,'예시로 확인/Test with sample/例で確認');
  sampleLabel.append(title,sample);
  const result = document.createElement('div');
  result.setAttribute('role','status');
  result.className='status';
  const hint = document.createElement('p');
  hint.className='hint';
  translate(hint,'이 조건만 검사합니다. 실제 알람은 감시 상태, 일정과 다른 규칙에 따라 달라집니다./This checks one condition. Monitoring, schedules and other rules affect the alarm./この条件だけを確認します。実際のアラームは監視状態や予定、他のルールにも左右されます。');
  box.append(sampleLabel,result,hint);
  const active = () => operators.includes(op.value);
  function read(fields) {
    try { return build(fields); }
    catch (error) {
      if (error instanceof ExchangeError) details.open=true;
      throw error;
    }
  }
  function build(fields) {
    const c={op:op.value,value:threshold.value,scope:scope.value,position:unit.value || scope.value==='PAREN_END' ? position.value : 'NONE',
      unit:unit.value,gap:!!unit.value && gap.value==='1'};
    if (source.value==='row') {
      const row={input:field.value,label:label.value,separator:separator.value};
      if(column.value) {
        if(!/^(0|[1-9][0-9]{0,2})$/.test(index.value)) throw new ExchangeError('VALUE','index',text(invalid));
        row.columnSeparator=column.value;
        row.index=Number(index.value);
      }
      let ref=fields.find(existing=>['input','label','separator','columnSeparator','index'].every(k=>existing[k]===row[k])
        && validNumber(c,existing))?.ref;
      if(!ref) {
        let i=1;
        while(fields.some(f=>f.ref==='num'+i)) i++;
        ref='num'+i;
        fields.push({ref,...row});
      }
      c.fieldRef=ref;
    } else c.field=field.value;
    if(!validNumber(c,checkFields(fields).get(c.fieldRef))) throw new ExchangeError('VALUE','number',text(invalid));
    return c;
  }
  function update() {
    box.hidden=!active();
    if(value) value.parentElement.hidden=active();
    for (const choice of op.options) {
      if (operators.includes(choice.value)) choice.disabled = field.value === 'TITLE_OR_BODY';
    }
    if(!active()) return;
    const named=source.value==='row';
    for(const el of [label,separator,column]) el.parentElement.hidden=!named;
    index.parentElement.hidden=!named || !column.value;
    position.disabled=scope.value==='PAREN_END';
    if(position.disabled) position.value='SUFFIX';
    position.parentElement.hidden=!unit.value || position.disabled;
    gap.parentElement.hidden=!unit.value;
    const side = position.value==='PREFIX'?text('숫자 앞/Before number/数値の前'):text('숫자 뒤/After number/数値の後');
    unit.previousElementSibling.textContent=text('단위/Unit/単位')+' · '+side;
    const row = named ? label.value + separator.value + (column.value?' '+column.value+' · '+index.previousElementSibling.textContent+' '+index.value:'') : '';
    summary.textContent=[
      named ? row : field.selectedOptions[0].text,
      !named && scope.value==='WHOLE' ? text('전체가 숫자와 지정한 단위일 때만 비교/Only a number and the specified unit in the entire field/全体が数値と指定した単位の場合のみ比較') : scope.selectedOptions[0].text,
      unit.value && gap.value==='1' ? gap.selectedOptions[0].text : '',
    ].filter(Boolean).join(' · ');
    result.dataset.tone='';
    try {
      const fields=[];
      const c=build(fields);
      if(!sample.value) { result.textContent=''; return; }
      const reading=compare(c,fields[0],sample.value);
      result.dataset.tone=reading.matched?'ok':'';
      result.textContent=(reading.value===null?text('숫자 추출 실패/Extraction failed/数値の抽出に失敗'):
        text('읽은 값/Read/読み取り値')+' '+reading.value+' · '+text(reading.matched?'일치/Match/一致':'불일치/No match/不一致'))+
        ' · '+text('기준값/Threshold/基準値')+' '+c.value;
    } catch(error) {
      if(!(error instanceof ExchangeError)) throw error;
      result.textContent=threshold.value || sample.value ? text(invalid) : '';
      result.dataset.tone='error';
    }
  }
  field.addEventListener('change',update);
  const reuse=document.createElement('select');
  const reuseLabel=document.createElement('label');
  const caption=document.createElement('span');
  translate(caption,'기존 항목 설정 불러오기/Load existing row settings/登録済みの項目設定を読み込む');
  reuseLabel.append(caption,reuse);
  reuseLabel.hidden=true;
  settings.prepend(reuseLabel);
  function refreshRows() {
    reuse.replaceChildren(new Option('—',''));
    if(document.getElementById('use-mixed').checked) {
      try {
        const rows=checkFields(JSON.parse(document.getElementById('v4-fields').value));
        for(const row of rows.values()) {
          if(row.input===field.value && validNumber({op:op.value,value:'0',position:'NONE',unit:'',gap:false,scope:'WHOLE'},row))
            reuse.add(new Option(row.ref+' · '+row.label,JSON.stringify(row)));
        }
      } catch (error) {
        if(!(error instanceof SyntaxError || error instanceof ExchangeError)) throw error;
      }
    }
    reuseLabel.hidden=reuse.options.length===1;
  }
  details.addEventListener('toggle',refreshRows);
  field.addEventListener('change',refreshRows);
  reuse.addEventListener('change',()=>{
    if(!reuse.value) return;
    const row=JSON.parse(reuse.value);
    source.value='row';
    label.value=row.label;
    separator.value=row.separator;
    column.value=row.columnSeparator??'';
    index.value=String(row.index??0);
    reuse.value='';
    update();
  });
  container.addEventListener('input',update);
  document.addEventListener('kaealert-language-change', function refresh() {
    if (container.isConnected) update();
    else document.removeEventListener('kaealert-language-change',refresh);
  });
  update();
  return {active,read};
}

export function bindExclusion() {
  translate(document.getElementById('bundle-note'),'묶음에 추가한 항목만 생성합니다. 새 항목은 꺼진 상태로 저장됩니다./Only added items are generated. Imported items start off./追加した項目だけを生成します。読み込み時はオフです。');
  const box=document.getElementById('number-exclude');
  function select(words,choices) {
    const label=document.createElement('label'), caption=document.createElement('span');
    translate(caption,words);
    const el=document.createElement('select');
    label.append(caption,el);
    box.append(label);
    for(const [key,name] of choices) option(el,key,name);
    return el;
  }
  const field=select('제외 대상/Exclusion field/除外対象',[['BODY','본문/Body/本文'],['TITLE','제목/Title/タイトル']]);
  const op=select('숫자 제외 조건/Numeric exclusion/数値の除外条件',[['','없음 또는 아래 JSON/None or JSON below/なし、または下の JSON']]);
  const editor=numberEditor(box,field,op);
  return fields=>editor.active()?editor.read(fields):null;
}
