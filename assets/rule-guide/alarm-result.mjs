const labels = {
  ko: {yes:'알람 울림', no:'알람 울리지 않음'},
  en: {yes:'Alarm sounds', no:'No alarm'},
  ja: {yes:'アラームが鳴る', no:'アラームが鳴らない'}
};

export function alarmText(language, rings) {
  return labels[language][rings ? 'yes' : 'no'];
}

export function alarmResult(language, rings) {
  const bell = rings
    ? '<path d="M9 18a3 3 0 0 0 6 0M5 16h14l-2-3V9a5 5 0 0 0-10 0v4z"/>'
    : '<path d="M12 4a5 5 0 0 1 5 5v2m-10-1v3l-2 3h9m-5 2a3 3 0 0 0 6 0M4 4l16 16"/>';
  return '<span class="alarm-result" data-rings="'+rings+'"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+bell+'</svg>'+alarmText(language,rings)+'</span>';
}
