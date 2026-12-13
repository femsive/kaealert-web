export const operators = ['NUMBER_LT','NUMBER_LTE','NUMBER_GT','NUMBER_GTE','NUMBER_EQ','NUMBER_NE'];
const decimal = /^[+-]?[0-9]{1,18}(?:\.[0-9]{1,9})?$/u;
const literal = /^[\p{L}\p{Sc}\p{So}%‰°/µ²³·]{1,16}$/u;

export function scaled(text) {
  const [integer, fraction = ''] = text.split('.');
  return BigInt(integer + fraction.padEnd(9, '0'));
}

export function validNumber(c, row) {
  if (!operators.includes(c.op) || typeof c.value !== 'string' || !decimal.test(c.value) ||
      typeof c.gap !== 'boolean' || typeof c.unit !== 'string' ||
      !['WHOLE','PAREN_END'].includes(c.scope) ||
      (c.scope === 'PAREN_END' && c.position !== 'SUFFIX')) return false;
  if (c.position === 'NONE' ? (c.unit !== '' || c.gap) :
      (!['PREFIX','SUFFIX'].includes(c.position) || !literal.test(c.unit))) return false;
  if (!row) return ['TITLE','BODY'].includes(c.field);
  return row.label.trim() !== '' && ['=',':'].includes(row.separator) &&
    [undefined,'|',';'].includes(row.columnSeparator) && (row.pick ?? 'UNIQUE') === 'UNIQUE' &&
    (row.trim ?? 'ASCII_EDGE') === 'ASCII_EDGE' && (row.validate ?? 'TEXT') === 'TEXT' &&
    (row.case ?? 'EXACT') === 'EXACT';
}

function extract(raw, c, row) {
  if (typeof raw !== 'string' || raw.length > 16384) return null;
  if (row) {
    const prefix = row.label + row.separator;
    const lines = raw.split(/\r\n?|\n/).filter(line => line.startsWith(prefix));
    if (lines.length !== 1) return null;
    raw = lines[0].slice(prefix.length);
    if (row.columnSeparator) raw = raw.split(row.columnSeparator)[row.index] ?? '';
  }
  let text = raw.replace(/^[ \t]+|[ \t]+$/g, '');
  if (!text || text.length > 128) return null;
  if (c.scope === 'PAREN_END') {
    const parts = /^([^()\r\n]*)\(([^()\r\n]*)\)$/u.exec(text);
    if (!parts || parts[1].includes(c.unit)) return null;
    text = parts[2];
  }
  const gap = c.gap ? ' ' : '';
  if (c.position === 'PREFIX') {
    if (!text.startsWith(c.unit + gap)) return null;
    text = text.slice(c.unit.length + gap.length);
  } else if (c.position === 'SUFFIX') {
    if (!text.endsWith(gap + c.unit)) return null;
    text = text.slice(0, -c.unit.length - gap.length);
  }
  return decimal.test(text) ? text : null;
}

export function compare(c, row, ...variants) {
  const failed = { value:null, matched:false };
  if (!validNumber(c,row) || !variants.length) return failed;
  const values = variants.map(raw => extract(raw,c,row));
  if (values.includes(null)) return failed;
  const a = scaled(values[0]), b = scaled(c.value);
  if (values.some(v => scaled(v) !== a)) return failed;
  return { value:values[0], matched:[a<b,a<=b,a>b,a>=b,a===b,a!==b][operators.indexOf(c.op)] };
}
