const format = 'kaealert-rule-exchange';
const app = 'org.example.fixture';
const content = (field, op, value) => ({ field, op, value });
const extracted = (fieldRef, op, value) => ({ fieldRef, op, value });
const field = (ref, label) => ({ ref, input: 'BODY', label, separator: '=' });
const ordinary = (name, sourcePackage, action, conditions, options = {}) => ({
  name, sourcePackage, action, conditions, ...options,
});
const mixed = (formatVersion, { schedules = [], rules = [], statefulRules = [], fields = [] }) => ({
  format, formatVersion, ...(formatVersion === 4 && { fields }), schedules, rules, statefulRules,
});

const explicit = {
  ref: 's1', name: 'Delivery window', zoneId: 'UTC', mode: 'EXPLICIT',
  intervals: [{ start: '2027-01-04T09:00', end: '2027-01-04T10:00' }],
};
const recurring = (ref, name, type, detail = {}) => ({
  ref, name, zoneId: 'UTC', mode: 'RECURRING',
  recurrence: {
    type, startDate: '2027-01-04', endDate: null,
    startTime: '09:00', endTime: '10:00', crossesMidnight: false, ...detail,
  },
});
const restock = ordinary('Item back in stock', null, 'ALERT', [
  content('TITLE', 'CONTAINS', 'Back in stock'),
]);
const delivery = ordinary('Delivery status', app, 'ALERT', [
  content('TITLE', 'CONTAINS', 'Delivered'),
], { scheduleRef: 's1' });
const stockStatus = content('TITLE', 'CONTAINS', 'Stock notice');

export const examples = {
  latest: {
    restock: mixed(4, { rules: [restock] }),
    shipping: mixed(4, {
      rules: [ordinary('Delivery with a star and reference', app, 'ALERT', [
        content('TITLE', 'TEXT_PATTERN', 'Delivered\\*'),
        content('BODY', 'REGEX', 'Order-[0-9]{4};'),
      ])],
    }),
    totals: mixed(4, {
      fields: [field('quantity', 'Quantity')],
      rules: [ordinary('One to three items', app, 'ALERT', [
        extracted('quantity', 'EQUALS', '1'),
        extracted('quantity', 'EQUALS', '2'),
        extracted('quantity', 'EQUALS', '3'),
      ], { match: 'ANY' })],
    }),
    schedules: mixed(4, {
      schedules: [
        explicit,
        recurring('s2', 'Daily reading', 'DAILY'),
        recurring('s3', 'Monday reminders', 'WEEKLY_SELECTED_DAYS', { weekdays: ['MONDAY'] }),
        recurring('s4', 'Every other day', 'EVERY_N_DAYS', { intervalDays: 2 }),
        recurring('s5', 'Fourth of each month', 'MONTHLY_DAYS', { selectedDays: [4] }),
        recurring('s6', 'Selected event date', 'SPECIFIC_DATES', { selectedDates: ['2027-01-04'] }),
      ],
      rules: [delivery],
    }),
    advanced: mixed(4, {
      fields: [field('event', 'Event'), field('item', 'Item')],
      schedules: [{ ...explicit, name: 'Stock watch window' }],
      rules: [
        ordinary('Ignore promotional stock message before A and B', app, 'SUPPRESS', [
          content('TITLE', 'CONTAINS', 'Promotion'),
        ], { phase: 'PRE_STATE', flowControl: 'STOP' }),
        ordinary('Alert on other stock notices', app, 'ALERT', [stockStatus]),
      ],
      statefulRules: [
        {
          type: 'FIRST_OCCURRENCES', name: 'Skip first two stock events', sourcePackage: app,
          conditions: [stockStatus], n: 2, eventKey: { fieldRef: 'event' }, scheduleRef: 's1',
        },
        {
          type: 'RECEPTION_WAIT', name: 'Wait by item', sourcePackage: app,
          conditions: [stockStatus], seconds: 60, targetKey: { fieldRef: 'item' },
        },
      ],
    }),
  },
  legacy: {
    v1: { format, formatVersion: 1, rule: restock },
    v2: { format, formatVersion: 2, schedule: explicit, rule: delivery },
    v3: mixed(3, {
      rules: [ordinary('Alert on other stock notices', app, 'ALERT', [stockStatus])],
      statefulRules: [{
        type: 'RECEPTION_WAIT', name: 'Wait by item', sourcePackage: app,
        conditions: [stockStatus], seconds: 60,
        targetKey: { field: 'BODY', prefix: 'item=', token: 'ASCII_TOKEN' },
      }],
    }),
  },
};

export const exampleText = document => JSON.stringify(document, null, 2);
