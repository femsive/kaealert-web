export const resultCopy = {
  ko: {
    order:'두 유형을 함께 켜면 A를 먼저 적용합니다. A에서 알람이 울리지 않도록 정하면 B의 마지막 수신 시각은 바뀌지 않습니다. B에서 알람이 울리지 않도록 정해도 A가 센 횟수는 유지됩니다.',
    combine:'제목에 “장애” 포함과 본문에 “복구” 포함이라는 두 조건을 둡니다. 제목 “서버 장애”, 본문 “대응 중”은 첫 조건만 일치합니다. 이 예에서 모든 조건을 고르면 앱의 기본 동작이 ‘무시하기’라 알람이 울리지 않습니다. 하나 이상을 고르면 예시 규칙이 일치해 알람이 울립니다. 가져온 규칙에는 중첩 조건이 있을 수 있습니다. 현재 앱 편집기에서는 중첩 조건을 편집할 수 없습니다.',
    a: {
      lead:'점검 시간처럼 알림이 반복되는 때, 일정 구간마다 처음 몇 개의 서로 다른 사건에서 알람이 울리지 않도록 설정합니다.',
    },
    b: {
      lead:'같은 장비의 업데이트 알림이 연달아 올 때, 대기 시간 안에는 알람이 계속 울리지 않도록 설정합니다.',
      note:'대상별로 마지막 일치 수신 시각을 따로 기록합니다. 알람이 울리지 않은 경우에도 일치한 수신부터 대기가 다시 시작됩니다. 대기가 끝나면 그 뒤에 수신한 일치 알림이 다른 규칙의 확인을 받습니다. 시간이 지났다고 알람이 저절로 울리지는 않습니다. 일정을 연결하면 구간 밖의 수신은 대기 시간을 바꾸지 않습니다. 이전 수신에서 대기가 남았다면 다음 활성 구간에도 영향을 줄 수 있습니다.'
    }
  },
  en: {
    order:'When both types are on, A runs first. If A stops this notification from sounding an alarm, B keeps its last receipt time. If B stops the alarm, A keeps its count.',
    combine:'Set two conditions: the title contains “outage” and the message contains “restored”. A title of “Server outage” and a message of “Investigating” match only the first condition. In this example, All conditions gives no alarm because the app default is Ignore. Any condition matches the example rule and the alarm sounds. Imported rules can contain nested groups that the app editor cannot edit.',
    a: {
      lead:'During a scheduled period such as maintenance, stop alarms for the first few distinct events, even when the notifications repeat.',
    },
    b: {
      lead:'When updates arrive in quick succession from the same device, keep the alarm from sounding repeatedly during the wait.',
      note:'Each target keeps its own last matching receipt time. A matching notification restarts the wait even if no alarm sounds. When the wait ends, the next matching notification is checked against the other rules. An expired wait does not sound an alarm by itself. A linked schedule keeps receipts outside its active window from restarting the wait. A wait that is still running can carry into the next active window.'
    }
  },
  ja: {
    order:'両方をオンにすると、A型を先に適用します。A型でアラームを鳴らさない場合、B型の最終受信時刻は変わりません。B型でアラームを鳴らさない場合も、A型の集計は保持されます。',
    combine:'タイトルに「障害」を含む条件と、本文に「復旧」を含む条件を設定します。タイトル「サーバー障害」、本文「対応中」は最初の条件だけに一致します。この例で「すべて」を選ぶと、既定の動作が「無視する」なのでアラームは鳴りません。「いずれか」を選ぶと例のルールに一致し、アラームが鳴ります。取り込んだルールに入れ子のグループが含まれていても、アプリの編集画面では入れ子を編集できません。',
    a: {
      lead:'メンテナンス中などに通知が繰り返し届く場合、スケジュールの区間ごとに最初の数件の異なるイベントでアラームが鳴らないようにします。',
    },
    b: {
      lead:'同じ機器から更新通知が続くとき、待機時間内にアラームが繰り返し鳴らないようにします。',
      note:'最後に一致した時刻は対象ごとに記録します。アラームが鳴らない場合も、一致した通知を受けた時刻から待機をやり直します。待機が終わった後の次の一致通知は、ほかのルールも確認します。時間が過ぎただけでアラームは鳴りません。スケジュールを関連付けた場合、時間外の通知で待機をやり直すことはありません。残り時間は次の有効区間に影響することがあります。'
    }
  }
};
