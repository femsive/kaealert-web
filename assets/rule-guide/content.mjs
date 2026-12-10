export const general = {
  "ko": {
    "intro": "알림의 제목·본문을 읽고 조건에 맞는 알림을 골라냅니다. 조건이 일치하면 규칙의 동작 후보가 되고, 최종 알람 판정은 다른 규칙과 기본 동작도 고려합니다.",
    "assumption": "아래 예시는 전체 감시와 해당 앱 감시가 켜져 있고 알림 접근·전달·알람 재생에 필요한 조건을 충족한 상태입니다. 예시 규칙은 사용 중이며 동작은 알람 울리기입니다. 일정은 없거나 활성 상태입니다. 다른 일반·고급 규칙은 없고 해당 앱의 기본 동작은 무시하기입니다.",
    "items": [
      {
        "id": "contains",
        "title": "포함",
        "lead": "문장 어디에든 필요한 단어가 있을 때 사용합니다.",
        "setup": "본문 · 포함 · 장애",
        "note": "입력한 순서 그대로 들어 있는 부분 문자열을 찾습니다.",
        "examples": [
          {
            "title": "서비스 점검",
            "body": "서버 장애 발생",
            "highlight": "장애",
            "match": "일치",
            "result": "알람 판정",
            "present": true
          },
          {
            "title": "서비스 점검",
            "body": "서버 정상 운영",
            "highlight": "",
            "match": "불일치",
            "result": "무시 · 기본 동작",
            "present": true
          }
        ]
      },
      {
        "id": "not-contains",
        "title": "포함하지 않음",
        "lead": "특정 문구가 없는 알림을 골라냅니다.",
        "setup": "본문 · 포함하지 않음 · 테스트",
        "note": "이 조건과 일치하면 지정한 동작을 적용합니다. 이 예시는 알람 울리기입니다. 본문이 누락되면 불일치입니다.",
        "examples": [
          {
            "title": "업무 알림",
            "body": "서버 장애 발생",
            "highlight": "",
            "match": "일치",
            "result": "알람 판정",
            "present": true
          },
          {
            "title": "업무 알림",
            "body": "테스트 장애 발생",
            "highlight": "테스트",
            "match": "불일치",
            "result": "무시 · 기본 동작",
            "present": true
          }
        ]
      },
      {
        "id": "equals",
        "title": "정확히 같음 (완전 일치)",
        "lead": "제목 전체가 정해진 문구일 때 사용합니다.",
        "setup": "제목 · 정확히 같음 · 배송 완료",
        "note": "앞뒤 공백과 추가 문구도 비교합니다.",
        "examples": [
          {
            "title": "배송 완료",
            "body": "보관함을 확인해 주세요.",
            "highlight": "배송 완료",
            "match": "일치",
            "result": "알람 판정",
            "present": true
          },
          {
            "title": "배송 완료 안내",
            "body": "보관함을 확인해 주세요.",
            "highlight": "배송 완료",
            "match": "불일치",
            "result": "무시 · 기본 동작",
            "present": true
          }
        ]
      },
      {
        "id": "not-equals",
        "title": "같지 않음",
        "lead": "알림 제목이 정해진 문구와 정확히 다른 경우를 고릅니다.",
        "setup": "제목 · 같지 않음 · 배송 완료",
        "note": "제목이 없으면 불일치입니다. 제목이 있고 문구가 추가되면 일치합니다.",
        "examples": [
          {
            "title": "배송 완료 안내",
            "body": "보관함을 확인해 주세요.",
            "highlight": "배송 완료 안내",
            "match": "일치",
            "result": "알람 판정",
            "present": true
          },
          {
            "title": "배송 완료",
            "body": "보관함을 확인해 주세요.",
            "highlight": "배송 완료",
            "match": "불일치",
            "result": "무시 · 기본 동작",
            "present": true
          }
        ]
      },
      {
        "id": "exists",
        "title": "값이 있으면",
        "lead": "특정 필드 값이 전달된 알림을 고릅니다.",
        "setup": "본문 · 값이 있으면",
        "note": "빈 문자열도 실제로 전달됐으면 값이 있는 것으로 비교합니다. 찾을 문구를 입력할 필요가 없습니다.",
        "examples": [
          {
            "title": "장비 상태",
            "body": "연결됨",
            "highlight": "연결됨",
            "match": "일치",
            "result": "알람 판정",
            "present": true
          },
          {
            "title": "장비 상태",
            "body": "—",
            "highlight": "",
            "match": "불일치",
            "result": "무시 · 기본 동작",
            "present": false
          }
        ]
      },
      {
        "id": "not-exists",
        "title": "값이 없으면",
        "lead": "특정 필드가 전달되지 않은 경우를 확인합니다.",
        "setup": "본문 · 값이 없으면",
        "note": "빈 문자열이 전달된 상태와 본문 누락은 다릅니다. 제목 또는 본문을 선택하면 두 필드 모두 누락돼야 일치합니다.",
        "examples": [
          {
            "title": "장비 상태",
            "body": "—",
            "highlight": "",
            "match": "일치",
            "result": "알람 판정",
            "present": false
          },
          {
            "title": "장비 상태",
            "body": "",
            "highlight": "",
            "match": "불일치",
            "result": "무시 · 기본 동작",
            "present": true
          }
        ]
      },
      {
        "id": "text-pattern",
        "title": "텍스트 패턴",
        "lead": "고정된 문구 사이에 숫자나 달라지는 내용이 있을 때 사용합니다.",
        "setup": "본문 · 텍스트 패턴 · ticket:#3!",
        "note": "ticket:#3!는 ! 앞에 ASCII 숫자가 1~3자리인 부분을 찾습니다. ASCII 영문은 대소문자를 구분하지 않습니다.",
        "examples": [
          {
            "title": "접수 알림",
            "body": "Ticket:023! 담당자 배정",
            "highlight": "Ticket:023!",
            "match": "일치",
            "result": "알람 판정",
            "present": true
          },
          {
            "title": "접수 알림",
            "body": "Ticket:4321! 담당자 배정",
            "highlight": "",
            "match": "불일치",
            "result": "무시 · 기본 동작",
            "present": true
          }
        ]
      },
      {
        "id": "not-text-pattern",
        "title": "텍스트 패턴과 불일치",
        "lead": "형식에 맞지 않는 값을 골라냅니다.",
        "setup": "본문 · 텍스트 패턴과 불일치 · ticket:#3!",
        "note": "제목이나 본문 중 한 필드를 지정합니다. 필드가 누락된 경우에는 이 부정 비교와 일치하지 않습니다.",
        "examples": [
          {
            "title": "접수 알림",
            "body": "Ticket:4321! 담당자 배정",
            "highlight": "Ticket:4321!",
            "match": "일치",
            "result": "알람 판정",
            "present": true
          },
          {
            "title": "접수 알림",
            "body": "Ticket:023! 담당자 배정",
            "highlight": "Ticket:023!",
            "match": "불일치",
            "result": "무시 · 기본 동작",
            "present": true
          }
        ]
      },
      {
        "id": "regex",
        "title": "정규식 일치",
        "lead": "예를 들어 오류 코드처럼 일정한 문자 조합을 찾습니다.",
        "setup": "본문 · 정규식 일치 · E-[0-9]{3}",
        "note": "기본은 필드 안에서 일부를 검색합니다. 처음과 끝까지 비교하려면 경계 기호를 사용하고 여러 줄 옵션을 함께 확인하세요.",
        "examples": [
          {
            "title": "장비 알림",
            "body": "코드 E-503을 받았습니다.",
            "highlight": "E-503",
            "match": "일치",
            "result": "알람 판정",
            "present": true
          },
          {
            "title": "장비 알림",
            "body": "코드 E-OK를 받았습니다.",
            "highlight": "",
            "match": "불일치",
            "result": "무시 · 기본 동작",
            "present": true
          }
        ]
      }
    ],
    "topics": [
      {
        "id": "combine",
        "title": "모든 조건 / 하나 이상",
        "body": "제목에 “장애” 포함 + 본문에 “복구” 포함이라는 두 조건을 둡니다. 제목 “서버 장애”, 본문 “대응 중”은 첫 조건만 일치합니다. 모든 조건은 불일치 → 기본 동작으로 무시, 하나 이상은 일치 → 알람 판정입니다. 가져온 규칙에 중첩 조건 그룹이 있을 수 있습니다. 현재 앱 편집기에서는 중첩 그룹을 편집할 수 없습니다."
      },
      {
        "id": "fields",
        "title": "제목·본문·제목 또는 본문",
        "body": "제목과 본문은 이어 붙이지 않고 따로 비교합니다. 제목 또는 본문에서 “포함하지 않음 / 같지 않음”은 존재하는 필드 하나만 조건을 만족해도 일치할 수 있습니다. 특정 문구를 양쪽에서 제외하려면 두 필드를 나눠 모든 조건을 적용하고, 누락도 허용해야 한다면 각 필드의 “값이 없으면”을 별도 조건으로 고려하세요. 묶음 알림에서도 서로 다른 메시지에서 일치한 문구를 합쳐 모든 조건을 만족시키지 않습니다."
      },
      {
        "id": "create",
        "title": "간편 추가와 직접 추가",
        "body": "감시 앱을 선택하고 간편 추가로 포함·포함하지 않음·정확히 같음을 사용해 알람 규칙을 만드세요. 제외는 단일 필드를 선택하고 여러 조건은 모두 만족해야 합니다. 직접 추가에서는 더 많은 조건·앱 전용/공통·알람 울리기/알림 무시하기를 선택합니다. 공통 규칙은 알림이 전달된 감시 앱에 적용되고, 앱 전용은 선택한 앱에만 적용됩니다."
      },
      {
        "id": "order",
        "title": "규칙 순서와 충돌",
        "body": "같은 평가 시점에서는 우선순위 숫자가 작은 규칙부터 확인합니다. “계속 확인”이면 뒤에서 일치한 규칙의 동작으로 바뀔 수 있습니다. “확인 종료”는 뒤 규칙을 확인하지 않습니다. 직접 추가의 상세 설정에서 집계·대기 전/후를 정할 수 있으며, 앞 단계에서 종료하면 뒤 평가로 넘어가지 않습니다."
      },
      {
        "id": "schedule",
        "title": "일정과 기본 동작",
        "body": "연결한 일정이 활성일 때만 그 규칙을 확인합니다. 일정이 꺼졌거나 비활성이면 다른 규칙을 확인하고, 일치하는 규칙이 없으면 앱의 기본 동작을 적용합니다. 새로 등록한 앱은 무시하기로 시작합니다. 알림 전달, 알림 접근, 전체·앱 감시 상태와 알람 재생 환경도 확인하세요."
      },
      {
        "id": "text-input",
        "title": "문자·공백·줄바꿈",
        "body": "문자 그대로 비교할 때 공백·줄바꿈·이모지도 값에 포함됩니다. 기본은 대소문자를 구분합니다. 텍스트 패턴은 ASCII 영문 대소문자를 무시하며 |는 또는, &는 모두, ~는 0개 이상의 ASCII 공백 문자, *는 같은 줄, **는 여러 줄의 임의 길이입니다. #는 ASCII 숫자 1개, #+는 1개 이상, #3은 1~3개입니다. \\, |, &, ~, *, # 앞에 역슬래시를 붙여 문자로 찾을 수 있습니다. 정규식의 여러 줄 모드는 ^와 $의 경계를, 점이 줄바꿈과도 일치 옵션은 점(.)의 범위를 바꿉니다."
      },
      {
        "id": "extraction",
        "title": "행에서 값 추출",
        "body": "직접 추가에서 제목이나 본문을 먼저 선택하세요. 예를 들어 본문 “Priority: HIGH”에서 행 이름 Priority, 구분자 :를 지정하고 양끝 공백을 잘라 값 HIGH만 비교할 수 있습니다. 선택한 열만 읽거나 첫 번째 비어 있지 않은 행을 선택하고, 텍스트·ASCII 토큰·IPv4를 검사할 수 있습니다. 중복·형식 오류·길이 한도에 걸린 결과는 조건과 일치하지 않습니다."
      },
      {
        "id": "image-default",
        "title": "이미지 알림과 기본 동작",
        "body": "앱별 이미지 알림 제외는 이미지별 규칙이 아닙니다. 해당 앱의 기본 동작이 알람 울리기를 선택한 경우에만 확인합니다. 명시적으로 일치한 규칙의 알람 판정을 이 설정으로 바꾸지 않습니다."
      }
    ]
  },
  "en": {
    "intro": "Check an alert’s title and message to pick out notifications that matter. A match supplies a rule action. Other rules and the app’s default action also affect the final alarm decision.",
    "assumption": "For these examples, overall monitoring and monitoring for this app are on, and notification access, delivery and playback requirements are met. The example rule is enabled and its action is Sound alarm. It has no linked schedule or an active schedule. There are no other general or advanced rules, and the app default is Ignore.",
    "items": [
      {
        "id": "contains",
        "title": "Contains",
        "lead": "Find a word anywhere in a message.",
        "setup": "Message · Contains · outage",
        "note": "The characters must appear in the same order as entered.",
        "examples": [
          {
            "title": "Service update",
            "body": "Server outage detected",
            "highlight": "outage",
            "match": "Matches",
            "result": "Alarm decision",
            "present": true
          },
          {
            "title": "Service update",
            "body": "Server working normally",
            "highlight": "",
            "match": "Does not match",
            "result": "Ignored · app default",
            "present": true
          }
        ]
      },
      {
        "id": "not-contains",
        "title": "Does not contain",
        "lead": "Find messages that omit a particular phrase.",
        "setup": "Message · Does not contain · test",
        "note": "A match applies the rule’s chosen action. Here that action is Sound alarm. A missing message does not match.",
        "examples": [
          {
            "title": "Work alert",
            "body": "Server outage detected",
            "highlight": "",
            "match": "Matches",
            "result": "Alarm decision",
            "present": true
          },
          {
            "title": "Work alert",
            "body": "test outage detected",
            "highlight": "test",
            "match": "Does not match",
            "result": "Ignored · app default",
            "present": true
          }
        ]
      },
      {
        "id": "equals",
        "title": "Exact match",
        "lead": "Use this when the whole title must be a fixed phrase.",
        "setup": "Title · Exact match · Delivered",
        "note": "Leading or trailing spaces and extra text affect the comparison.",
        "examples": [
          {
            "title": "Delivered",
            "body": "Check your parcel locker.",
            "highlight": "Delivered",
            "match": "Matches",
            "result": "Alarm decision",
            "present": true
          },
          {
            "title": "Delivered today",
            "body": "Check your parcel locker.",
            "highlight": "Delivered",
            "match": "Does not match",
            "result": "Ignored · app default",
            "present": true
          }
        ]
      },
      {
        "id": "not-equals",
        "title": "Not equals",
        "lead": "Find titles whose full text differs from the phrase.",
        "setup": "Title · Not equals · Delivered",
        "note": "A missing title does not match. An existing title with extra text does.",
        "examples": [
          {
            "title": "Delivered today",
            "body": "Check your parcel locker.",
            "highlight": "Delivered today",
            "match": "Matches",
            "result": "Alarm decision",
            "present": true
          },
          {
            "title": "Delivered",
            "body": "Check your parcel locker.",
            "highlight": "Delivered",
            "match": "Does not match",
            "result": "Ignored · app default",
            "present": true
          }
        ]
      },
      {
        "id": "exists",
        "title": "Has a value",
        "lead": "Check whether a field was supplied.",
        "setup": "Message · Has a value",
        "note": "A supplied empty string counts as present. There is no value to enter for this condition.",
        "examples": [
          {
            "title": "Device status",
            "body": "Connected",
            "highlight": "Connected",
            "match": "Matches",
            "result": "Alarm decision",
            "present": true
          },
          {
            "title": "Device status",
            "body": "—",
            "highlight": "",
            "match": "Does not match",
            "result": "Ignored · app default",
            "present": false
          }
        ]
      },
      {
        "id": "not-exists",
        "title": "Has no value",
        "lead": "Check whether a field was missing.",
        "setup": "Message · Has no value",
        "note": "An empty string is different from a missing field. With Title or message, both fields must be missing.",
        "examples": [
          {
            "title": "Device status",
            "body": "—",
            "highlight": "",
            "match": "Matches",
            "result": "Alarm decision",
            "present": false
          },
          {
            "title": "Device status",
            "body": "",
            "highlight": "",
            "match": "Does not match",
            "result": "Ignored · app default",
            "present": true
          }
        ]
      },
      {
        "id": "text-pattern",
        "title": "Text template",
        "lead": "Find phrases with digits or variable text between fixed pieces.",
        "setup": "Message · Text template · ticket:#3!",
        "note": "This finds one to three ASCII digits before !. ASCII letter case is ignored.",
        "examples": [
          {
            "title": "New ticket",
            "body": "Ticket:023! Assigned",
            "highlight": "Ticket:023!",
            "match": "Matches",
            "result": "Alarm decision",
            "present": true
          },
          {
            "title": "New ticket",
            "body": "Ticket:4321! Assigned",
            "highlight": "",
            "match": "Does not match",
            "result": "Ignored · app default",
            "present": true
          }
        ]
      },
      {
        "id": "not-text-pattern",
        "title": "Does not match text template",
        "lead": "Find values that do not fit a template.",
        "setup": "Message · Does not match text template · ticket:#3!",
        "note": "Choose a single field. A missing field does not match this negative comparison.",
        "examples": [
          {
            "title": "New ticket",
            "body": "Ticket:4321! Assigned",
            "highlight": "Ticket:4321!",
            "match": "Matches",
            "result": "Alarm decision",
            "present": true
          },
          {
            "title": "New ticket",
            "body": "Ticket:023! Assigned",
            "highlight": "Ticket:023!",
            "match": "Does not match",
            "result": "Ignored · app default",
            "present": true
          }
        ]
      },
      {
        "id": "regex",
        "title": "Matches regular expression",
        "lead": "Find structured text such as error codes.",
        "setup": "Message · Matches regular expression · E-[0-9]{3}",
        "note": "A regex searches inside the field by default. Use boundary anchors for whole-field matching and check how multiline mode affects them.",
        "examples": [
          {
            "title": "Device alert",
            "body": "Received code E-503.",
            "highlight": "E-503",
            "match": "Matches",
            "result": "Alarm decision",
            "present": true
          },
          {
            "title": "Device alert",
            "body": "Received code E-OK.",
            "highlight": "",
            "match": "Does not match",
            "result": "Ignored · app default",
            "present": true
          }
        ]
      }
    ],
    "topics": [
      {
        "id": "combine",
        "title": "All conditions / at least one",
        "body": "Combine Title contains “outage” with Message contains “restored”. Title “Server outage” plus Message “Investigating” matches only the first condition. All conditions fails → Ignore by default. At least one matches → alarm decision. Imported rules can contain nested condition groups. The app editor cannot edit nested groups."
      },
      {
        "id": "fields",
        "title": "Title, message or either",
        "body": "The title and message are checked separately. With Title or message, Does not contain and Does not equal can match if just one existing field meets the condition. To exclude a phrase from both, check each field under All conditions and account for missing values separately if needed. A bundled alert does not combine positive matches from different messages into one All match."
      },
      {
        "id": "create",
        "title": "Quick add and Add manually",
        "body": "Select a monitored app and use Quick add for Contains, Does not contain and Exact match. An exclusion needs a single field and requires All conditions when combined with other conditions. Use Add manually for more operators, app-specific or shared rules, and Sound alarm or Ignore notification. Shared rules apply across monitored apps. An app-specific rule applies to its chosen app."
      },
      {
        "id": "order",
        "title": "Rule order and conflicts",
        "body": "Within the same evaluation phase, smaller priority numbers are checked first. Continue checking allows a later match to replace the chosen action. Stop checking ends rule evaluation. In manual rule options you can set evaluation before or after counting and waiting. A match that stops in the earlier phase prevents later evaluation."
      },
      {
        "id": "schedule",
        "title": "Schedules and default behavior",
        "body": "A rule with a linked schedule is checked during its active period. When the schedule is off or inactive, KaeAlert checks other rules and uses the app default if none matches. Newly registered apps start with Ignore. Check notification delivery and access, overall and per-app monitoring, and playback conditions."
      },
      {
        "id": "text-input",
        "title": "Letters, spaces and line breaks",
        "body": "Literal comparisons include spaces, line breaks and emoji. Case is sensitive by default. Text templates ignore ASCII letter case. | means either, & means both, ~ allows zero or more ASCII whitespace characters, * stays on one line and ** can cross lines. # means one ASCII digit, #+ one or more, and #3 one to three. Put a backslash before \\, |, &, ~, *, or # to search for the literal character. Regex multiline mode changes the boundaries used by ^ and $. Dot-all mode lets . match line breaks."
      },
      {
        "id": "extraction",
        "title": "Extract a value from a row",
        "body": "In Add manually, choose the title or message. With “Priority: HIGH”, use row label Priority, separator : and trim the edges to compare only HIGH. You can select a single column, take the first nonempty row, or validate text, an ASCII token or IPv4. Ambiguous, invalid and over-limit extractions do not match."
      },
      {
        "id": "image-default",
        "title": "Image alerts and the default action",
        "body": "The app’s image exclusion applies when its default action would sound the alarm. It does not change a Sound alarm decision from an explicitly matched rule."
      }
    ]
  },
  "ja": {
    "intro": "通知のタイトルや本文を調べて、必要な通知を選びます。条件が一致するとルールの動作が候補になり、最終的なアラーム判定には他のルールとアプリの既定動作も関わります。",
    "assumption": "例では全体の監視と対象アプリの監視がオンで、通知へのアクセス・通知の受信・アラーム再生に必要な条件を満たしています。例のルールは有効で、動作は「アラームを鳴らす」です。スケジュールは未設定または有効時間内です。他の一般ルール・高度なルールはなく、既定動作は「無視する」です。",
    "items": [
      {
        "id": "contains",
        "title": "含む",
        "lead": "文中のどこかに指定した語句がある通知を探します。",
        "setup": "通知内容 · 含む · 障害",
        "note": "入力した文字の並びをそのまま探します。",
        "examples": [
          {
            "title": "サービス情報",
            "body": "サーバー障害が発生",
            "highlight": "障害",
            "match": "一致",
            "result": "アラーム判定",
            "present": true
          },
          {
            "title": "サービス情報",
            "body": "サーバーは正常です",
            "highlight": "",
            "match": "不一致",
            "result": "無視 · 既定動作",
            "present": true
          }
        ]
      },
      {
        "id": "not-contains",
        "title": "含まない",
        "lead": "指定した語句がない通知を選びます。",
        "setup": "通知内容 · 含まない · テスト",
        "note": "一致すると指定の動作が候補になります。この例ではアラームを鳴らします。本文が届いていない場合は一致しません。",
        "examples": [
          {
            "title": "業務通知",
            "body": "サーバー障害が発生",
            "highlight": "",
            "match": "一致",
            "result": "アラーム判定",
            "present": true
          },
          {
            "title": "業務通知",
            "body": "テスト障害が発生",
            "highlight": "テスト",
            "match": "不一致",
            "result": "無視 · 既定動作",
            "present": true
          }
        ]
      },
      {
        "id": "equals",
        "title": "完全一致",
        "lead": "タイトル全体が定型文と同じ通知を選びます。",
        "setup": "通知タイトル · 完全一致 · 配達完了",
        "note": "前後の空白や付け足した文字も比較します。",
        "examples": [
          {
            "title": "配達完了",
            "body": "宅配ボックスをご確認ください。",
            "highlight": "配達完了",
            "match": "一致",
            "result": "アラーム判定",
            "present": true
          },
          {
            "title": "配達完了のお知らせ",
            "body": "宅配ボックスをご確認ください。",
            "highlight": "配達完了",
            "match": "不一致",
            "result": "無視 · 既定動作",
            "present": true
          }
        ]
      },
      {
        "id": "not-equals",
        "title": "一致しない",
        "lead": "タイトル全体が指定した文と異なる通知を探します。",
        "setup": "通知タイトル · 一致しない · 配達完了",
        "note": "タイトルがない場合は不一致です。タイトルがあり、文字が追加されている場合は一致します。",
        "examples": [
          {
            "title": "配達完了のお知らせ",
            "body": "宅配ボックスをご確認ください。",
            "highlight": "配達完了のお知らせ",
            "match": "一致",
            "result": "アラーム判定",
            "present": true
          },
          {
            "title": "配達完了",
            "body": "宅配ボックスをご確認ください。",
            "highlight": "配達完了",
            "match": "不一致",
            "result": "無視 · 既定動作",
            "present": true
          }
        ]
      },
      {
        "id": "exists",
        "title": "値がある",
        "lead": "指定した項目が通知に含まれるかを調べます。",
        "setup": "通知内容 · 値がある",
        "note": "空文字が届いた場合も、値があると判定します。検索する値の入力は不要です。",
        "examples": [
          {
            "title": "機器の状態",
            "body": "接続済み",
            "highlight": "接続済み",
            "match": "一致",
            "result": "アラーム判定",
            "present": true
          },
          {
            "title": "機器の状態",
            "body": "—",
            "highlight": "",
            "match": "不一致",
            "result": "無視 · 既定動作",
            "present": false
          }
        ]
      },
      {
        "id": "not-exists",
        "title": "値がない",
        "lead": "指定した項目が通知に含まれない場合を調べます。",
        "setup": "通知内容 · 値がない",
        "note": "空文字と項目がない状態は異なります。タイトルまたは本文を対象にした場合は、両方がないときに一致します。",
        "examples": [
          {
            "title": "機器の状態",
            "body": "—",
            "highlight": "",
            "match": "一致",
            "result": "アラーム判定",
            "present": false
          },
          {
            "title": "機器の状態",
            "body": "",
            "highlight": "",
            "match": "不一致",
            "result": "無視 · 既定動作",
            "present": true
          }
        ]
      },
      {
        "id": "text-pattern",
        "title": "テキストパターン",
        "lead": "定型文の一部に数字や可変の文字が入る通知を探します。",
        "setup": "通知内容 · テキストパターン · ticket:#3!",
        "note": "! の前に ASCII 数字が1〜3桁ある部分を探します。ASCII 英字の大文字と小文字は区別しません。",
        "examples": [
          {
            "title": "受付通知",
            "body": "Ticket:023! 担当者を設定",
            "highlight": "Ticket:023!",
            "match": "一致",
            "result": "アラーム判定",
            "present": true
          },
          {
            "title": "受付通知",
            "body": "Ticket:4321! 担当者を設定",
            "highlight": "",
            "match": "不一致",
            "result": "無視 · 既定動作",
            "present": true
          }
        ]
      },
      {
        "id": "not-text-pattern",
        "title": "テキストパターンに不一致",
        "lead": "指定した形式に当てはまらない通知を選びます。",
        "setup": "通知内容 · テキストパターンに不一致 · ticket:#3!",
        "note": "タイトルと本文のどちらか一つを指定します。該当項目がない場合は、この否定条件に一致しません。",
        "examples": [
          {
            "title": "受付通知",
            "body": "Ticket:4321! 担当者を設定",
            "highlight": "Ticket:4321!",
            "match": "一致",
            "result": "アラーム判定",
            "present": true
          },
          {
            "title": "受付通知",
            "body": "Ticket:023! 担当者を設定",
            "highlight": "Ticket:023!",
            "match": "不一致",
            "result": "無視 · 既定動作",
            "present": true
          }
        ]
      },
      {
        "id": "regex",
        "title": "正規表現に一致",
        "lead": "エラーコードなど、決まった文字の組み合わせを探します。",
        "setup": "通知内容 · 正規表現に一致 · E-[0-9]{3}",
        "note": "通常は項目の一部分を検索します。全体を比較したい場合は境界を指定し、複数行オプションの影響も確認してください。",
        "examples": [
          {
            "title": "機器の通知",
            "body": "コード E-503 を受信しました。",
            "highlight": "E-503",
            "match": "一致",
            "result": "アラーム判定",
            "present": true
          },
          {
            "title": "機器の通知",
            "body": "コード E-OK を受信しました。",
            "highlight": "",
            "match": "不一致",
            "result": "無視 · 既定動作",
            "present": true
          }
        ]
      }
    ],
    "topics": [
      {
        "id": "combine",
        "title": "すべての条件 / いずれか",
        "body": "タイトルに「障害」を含む条件と、本文に「復旧」を含む条件を組み合わせます。タイトル「サーバー障害」、本文「対応中」は最初の条件だけに一致します。すべての場合は不一致となり既定で無視、いずれかの場合は一致となりアラーム判定です。インポートしたルールには入れ子の条件グループが含まれる場合があります。アプリの編集画面では入れ子を編集できません。"
      },
      {
        "id": "fields",
        "title": "タイトル・本文・どちらか",
        "body": "タイトルと本文を結合せず個別に比較します。「タイトルまたは本文」で「含まない」「一致しない」を使うと、存在する一方だけが条件を満たしても一致する場合があります。両方から語句を除外するには、項目ごとに「すべての条件」を使い、項目がない場合も許可するなら個別に考慮してください。まとめて届いた通知は、別々のメッセージの一致を合算しません。"
      },
      {
        "id": "create",
        "title": "かんたん追加と手動で追加",
        "body": "監視アプリを選択し、「かんたん追加」で「含む」「含まない」「完全一致」を指定できます。除外では項目を一つに絞り、複数条件ではすべての条件に一致させます。「手動で追加」では演算子、アプリ専用・共通、アラーム・無視を選べます。共通ルールは監視対象のアプリ、専用ルールは選択したアプリに適用されます。"
      },
      {
        "id": "order",
        "title": "優先順位と重複",
        "body": "同じ評価段階では優先順位の数字が小さい順に確認します。後続ルールの確認を続ける設定では、後に一致するルールが動作を上書きできます。確認を終了する設定では後続のルールを確認しません。手動設定で集計・待機の前後を選べます。前段の一致で終了した場合に後段へは進みません。"
      },
      {
        "id": "schedule",
        "title": "スケジュールと既定動作",
        "body": "紐づけたスケジュールの有効時間内にルールを確認します。無効または時間外では他のルールを確認し、一致がなければアプリの既定動作を使います。新規登録したアプリは「無視する」で始まります。通知の受信・アクセス、全体とアプリの監視、アラーム再生の条件も確認してください。"
      },
      {
        "id": "text-input",
        "title": "文字・空白・改行",
        "body": "文字どおりの比較には空白・改行・絵文字も含まれます。標準では大文字と小文字を区別します。テキストパターンでは ASCII 英字の大小を区別しません。| はいずれか、& はすべて、~ は ASCII 空白0個以上、* は同じ行、** は改行を含む任意の長さです。# は ASCII 数字1桁、#+ は1桁以上、#3 は1〜3桁です。\\、|、&、~、*、# を文字として探すには前にバックスラッシュを付けます。正規表現の複数行モードは ^ と $ の境界に、ドットオールは . が改行に一致するかに影響します。"
      },
      {
        "id": "extraction",
        "title": "行から値を抽出",
        "body": "手動で追加し、タイトルか本文を選びます。「Priority: HIGH」なら、行ラベル Priority、区切り文字 : を指定し、前後の空白を除いて HIGH だけを比較できます。列の位置や最初の空でない行を選び、テキスト・ASCII トークン・IPv4 を検査できます。重複、不正な形式、長さの上限を超えた結果は一致しません。"
      },
      {
        "id": "image-default",
        "title": "画像通知と既定動作",
        "body": "アプリごとの画像通知の除外は、アプリの既定動作がアラームを鳴らす場合に適用されます。一致したルールによるアラーム判定はこの設定では変更しません。"
      }
    ]
  }
};
export const advanced = {
  "ko": {
    "common": "합성 예시는 알림 접근이 허용되고 전체·앱 감시가 켜진 상태를 가정합니다. 알람 억제는 이 알림의 요청을 막습니다. 다음 평가로 넘어가면 다른 규칙과 기본 동작이 알람 여부를 정합니다. 고급 규칙은 꺼진 상태로 저장되므로 확인한 뒤 켜세요. 필요한 키가 없거나 값이 하나로 정해지지 않거나 제외 조건에 맞으면 해당 단계는 건너뜁니다.",
    "order": "두 유형을 함께 쓰면 A → B 순서입니다. A가 억제하면 B의 마지막 수신은 그대로입니다. B가 억제해도 A의 집계는 남습니다.",
    "controls": {
      "next": "다음 알림",
      "reset": "처음부터",
      "progress": "알림 {current} / {total}"
    },
    "items": [
      {
        "id": "a",
        "title": "A · 고유 사건 집계",
        "lead": "같은 알림이 반복되는 환경에서 일정 구간마다 처음 들어온 몇 개의 서로 다른 사건을 억제합니다. 예시는 점검 시간에 예상되는 서버 장애 알림입니다.",
        "setup": "감시 앱을 선택한 뒤 고급 규칙 추가 → A · 고유 사건 집계. 적용 조건은 제목 또는 본문에 ‘장애’ 포함, 억제할 고유 사건 수는 2, 일정은 매일 09:00–10:00입니다. 추출할 키 설정에서 본문의 행 이름은 Event, 행 구분자는 = 로 지정합니다.",
        "note": "본문의 Event= 값이 같으면 같은 사건입니다. 선택 입력인 그룹 키가 있으면 그룹별로 따로 셉니다. 구간 중간에 A를 켰고 해당 그룹의 집계가 없으면 다음 구간부터 집계합니다. 0이면 이 단계를 건너뜁니다.",
        "steps": [
          {
            "time": "09:00:00",
            "event": "장애 · Event=R1",
            "match": "일치",
            "state": "0 → 1 · 새 사건",
            "result": "억제",
            "notificationTitle": "장애",
            "notificationBody": "Event=R1"
          },
          {
            "time": "09:00:01",
            "event": "장애 · Event=R1",
            "match": "일치",
            "state": "1 → 1 · 같은 사건",
            "result": "억제",
            "notificationTitle": "장애",
            "notificationBody": "Event=R1"
          },
          {
            "time": "09:00:02",
            "event": "장애 · Event=R2",
            "match": "일치",
            "state": "1 → 2 · 새 사건",
            "result": "억제",
            "notificationTitle": "장애",
            "notificationBody": "Event=R2"
          },
          {
            "time": "09:00:04",
            "event": "장애 · Event=R3",
            "match": "일치",
            "state": "2 → 3 · 설정값 초과",
            "result": "다음 평가로",
            "notificationTitle": "장애",
            "notificationBody": "Event=R3"
          },
          {
            "time": "09:00:05",
            "event": "장애 · Event=R1",
            "match": "일치",
            "state": "3 → 3 · 집계가 이미 설정값 초과",
            "result": "다음 평가로",
            "notificationTitle": "장애",
            "notificationBody": "Event=R1"
          },
          {
            "time": "09:01:00",
            "event": "정상 · Event=R4",
            "match": "불일치",
            "state": "3 유지 · 키를 집계하지 않음",
            "result": "다음 평가로",
            "notificationTitle": "정상",
            "notificationBody": "Event=R4"
          },
          {
            "time": "10:00:00",
            "event": "장애 · Event=R4",
            "match": "문구 일치 · 일정 구간 밖",
            "state": "집계 안 함 · 종료 시각은 구간 밖",
            "result": "다음 평가로",
            "notificationTitle": "장애",
            "notificationBody": "Event=R4"
          },
          {
            "time": "다음 날 09:00",
            "event": "장애 · Event=R1",
            "match": "일치",
            "state": "새 구간 0 → 1",
            "result": "억제",
            "notificationTitle": "장애",
            "notificationBody": "Event=R1"
          }
        ]
      },
      {
        "id": "b",
        "title": "B · 같은 대상 대기",
        "lead": "같은 장비에서 알림이 연달아 올 때 반복 알림을 억제합니다. 예시는 장비 업데이트 알림이 몰리는 상황입니다.",
        "setup": "고급 규칙 추가 → B · 같은 대상 대기. 조건은 제목 또는 본문에 ‘업데이트’ 포함, 대기 시간은 30초입니다. 추출할 키 설정에서 본문의 행 이름은 Device, 행 구분자는 = 로 지정합니다. 연결 일정 없이 예시를 시작합니다.",
        "note": "대상마다 마지막 일치 수신을 따로 기록합니다. 일치한 반복 알림은 억제돼도 대기를 다시 시작합니다. 시간이 지나면 다음 일치 알림이 평가를 이어갑니다. 대기가 끝났다는 이유만으로 알람을 보내지 않습니다. 일정을 연결하면 구간 밖 알림은 대기를 갱신하지 않으며 이전 수신에서 아직 시간이 남으면 다음 활성 구간에도 영향을 줄 수 있습니다.",
        "steps": [
          {
            "time": "09:00:00",
            "event": "업데이트 · Device=R1",
            "match": "일치",
            "state": "R1 최초 수신 09:00:00",
            "result": "다음 평가로",
            "notificationTitle": "업데이트",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:00:20",
            "event": "업데이트 · Device=R1",
            "match": "일치",
            "state": "20초 경과 · R1 기준 09:00:20으로 갱신",
            "result": "억제",
            "notificationTitle": "업데이트",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:00:25",
            "event": "업데이트 · Device=R2",
            "match": "일치",
            "state": "R2 최초 수신 09:00:25 · R1 그대로",
            "result": "다음 평가로",
            "notificationTitle": "업데이트",
            "notificationBody": "Device=R2"
          },
          {
            "time": "09:00:29",
            "event": "정상 · Device=R1",
            "match": "불일치",
            "state": "R1 기준 09:00:20 유지",
            "result": "다음 평가로",
            "notificationTitle": "정상",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:00:40",
            "event": "업데이트 · Device=R1",
            "match": "일치",
            "state": "마지막 일치 후 20초 · R1 기준 09:00:40으로 갱신",
            "result": "억제",
            "notificationTitle": "업데이트",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:01:10",
            "event": "업데이트 · Device=R1",
            "match": "일치",
            "state": "마지막 일치 후 정확히 30초 · R1 기준 09:01:10",
            "result": "다음 평가로",
            "notificationTitle": "업데이트",
            "notificationBody": "Device=R1"
          }
        ]
      }
    ]
  },
  "en": {
    "common": "These synthetic examples assume notification access and both global and app monitoring are on. Suppression blocks an alert request for this notification. If checking continues, other rules and the default action decide whether to alert. New advanced rules are saved off. Turn them on after reviewing your settings. A stage is skipped if its required key is missing or ambiguous, or if the notification matches an exclusion.",
    "order": "When both types are active, A runs before B. If A suppresses, B’s last receipt time stays the same. If B suppresses, A keeps its count.",
    "controls": {
      "next": "Next notification",
      "reset": "Start over",
      "progress": "Notification {current} of {total}"
    },
    "items": [
      {
        "id": "a",
        "title": "A: Count distinct events",
        "lead": "Suppress the first few distinct events in each schedule window when notifications can repeat. This example uses expected server outage notices during maintenance.",
        "setup": "Select a monitored app, then Add advanced rule → A: Count distinct events. Match “Outage” in the title or body, set Number of distinct events to suppress to 2, and link a daily 09:00–10:00 schedule. In Key extraction settings, enter Event as the body row name and = as the row separator.",
        "note": "Matching Event= values identify the same event. An optional group key keeps a separate count for each group. If you enable A mid-window and the group has no count yet, counting begins with the next window. A value of 0 skips this stage.",
        "steps": [
          {
            "time": "09:00:00",
            "event": "Outage · Event=R1",
            "match": "Matches",
            "state": "0 → 1 · New event",
            "result": "Suppress",
            "notificationTitle": "Outage",
            "notificationBody": "Event=R1"
          },
          {
            "time": "09:00:01",
            "event": "Outage · Event=R1",
            "match": "Matches",
            "state": "1 → 1 · Same event",
            "result": "Suppress",
            "notificationTitle": "Outage",
            "notificationBody": "Event=R1"
          },
          {
            "time": "09:00:02",
            "event": "Outage · Event=R2",
            "match": "Matches",
            "state": "1 → 2 · New event",
            "result": "Suppress",
            "notificationTitle": "Outage",
            "notificationBody": "Event=R2"
          },
          {
            "time": "09:00:04",
            "event": "Outage · Event=R3",
            "match": "Matches",
            "state": "2 → 3 · Above the limit",
            "result": "Continue checking",
            "notificationTitle": "Outage",
            "notificationBody": "Event=R3"
          },
          {
            "time": "09:00:05",
            "event": "Outage · Event=R1",
            "match": "Matches",
            "state": "3 → 3 · Count already above the limit",
            "result": "Continue checking",
            "notificationTitle": "Outage",
            "notificationBody": "Event=R1"
          },
          {
            "time": "09:01:00",
            "event": "Normal · Event=R4",
            "match": "No match",
            "state": "Count stays at 3 · Key not counted",
            "result": "Continue checking",
            "notificationTitle": "Normal",
            "notificationBody": "Event=R4"
          },
          {
            "time": "10:00:00",
            "event": "Outage · Event=R4",
            "match": "Text matches · outside the window",
            "state": "No count · The end time is outside the window",
            "result": "Continue checking",
            "notificationTitle": "Outage",
            "notificationBody": "Event=R4"
          },
          {
            "time": "Next day 09:00",
            "event": "Outage · Event=R1",
            "match": "Matches",
            "state": "New window · 0 → 1",
            "result": "Suppress",
            "notificationTitle": "Outage",
            "notificationBody": "Event=R1"
          }
        ]
      },
      {
        "id": "b",
        "title": "B: Wait for the same target",
        "lead": "Suppress a burst of reminders about the same device. This example uses consecutive equipment update notifications.",
        "setup": "Choose Add advanced rule → B: Wait for the same target. Match “Update” in the title or body, and set Wait in seconds to 30. In Key extraction settings, enter Device as the body row name and = as the row separator. The example starts with no linked schedule.",
        "note": "Each target has its own last eligible receipt. A suppressed match still restarts the wait. After the wait expires, the next eligible notification continues checking. Expiry itself sends no alert. With a linked schedule, notifications outside its window do not restart the wait. A prior receipt can still affect the next active window if time remains.",
        "steps": [
          {
            "time": "09:00:00",
            "event": "Update · Device=R1",
            "match": "Matches",
            "state": "First R1 receipt at 09:00:00",
            "result": "Continue checking",
            "notificationTitle": "Update",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:00:20",
            "event": "Update · Device=R1",
            "match": "Matches",
            "state": "20 s elapsed · R1 time moves to 09:00:20",
            "result": "Suppress",
            "notificationTitle": "Update",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:00:25",
            "event": "Update · Device=R2",
            "match": "Matches",
            "state": "First R2 receipt at 09:00:25 · R1 unchanged",
            "result": "Continue checking",
            "notificationTitle": "Update",
            "notificationBody": "Device=R2"
          },
          {
            "time": "09:00:29",
            "event": "Normal · Device=R1",
            "match": "No match",
            "state": "R1 time stays at 09:00:20",
            "result": "Continue checking",
            "notificationTitle": "Normal",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:00:40",
            "event": "Update · Device=R1",
            "match": "Matches",
            "state": "20 s since the last match · R1 time moves to 09:00:40",
            "result": "Suppress",
            "notificationTitle": "Update",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:01:10",
            "event": "Update · Device=R1",
            "match": "Matches",
            "state": "Exactly 30 s since the last match · R1 time becomes 09:01:10",
            "result": "Continue checking",
            "notificationTitle": "Update",
            "notificationBody": "Device=R1"
          }
        ]
      }
    ]
  },
  "ja": {
    "common": "説明用の例では、通知へのアクセスと全体・アプリの監視がオンの状態を想定しています。抑制された通知ではアラームを要求しません。次の判定に進むと、ほかのルールと既定の動作がアラームの有無を決めます。 新しい高度なルールはオフで保存されます。内容を確認してからオンにしてください。必要なキーが見つからない、値を一つに絞れない、または除外条件に該当する場合は、その判定をスキップします。",
    "order": "両方を使う場合は A → B の順です。A で抑制されると B の受信時刻は変わりません。B が抑制しても A の集計は保持されます。",
    "controls": {
      "next": "次の通知",
      "reset": "最初から",
      "progress": "通知 {current} / {total}"
    },
    "items": [
      {
        "id": "a",
        "title": "A：一意イベントの集計",
        "lead": "同じ通知が繰り返し届くとき、スケジュールの区間ごとに最初の数件の異なるイベントを抑制します。この例は、メンテナンス中に想定されるサーバー障害の通知です。",
        "setup": "監視アプリを選び「高度なルールを追加」→「A：一意イベントの集計」を開きます。タイトルまたは本文に「障害」を含む条件を指定し、抑制する一意イベント数を 2、スケジュールを毎日 09:00～10:00 にします。キーの抽出設定で本文の行名を Event、行の区切り文字を = にします。",
        "note": "Event= の値が同じなら同じイベントです。任意のグループキーを設定すると、グループごとに集計します。区間の途中で A をオンにして、そのグループに集計記録がなければ、次の区間から数えます。0 にするとこの判定をスキップします。",
        "steps": [
          {
            "time": "09:00:00",
            "event": "障害 · Event=R1",
            "match": "一致",
            "state": "0 → 1 · 新しいイベント",
            "result": "抑制",
            "notificationTitle": "障害",
            "notificationBody": "Event=R1"
          },
          {
            "time": "09:00:01",
            "event": "障害 · Event=R1",
            "match": "一致",
            "state": "1 → 1 · 同じイベント",
            "result": "抑制",
            "notificationTitle": "障害",
            "notificationBody": "Event=R1"
          },
          {
            "time": "09:00:02",
            "event": "障害 · Event=R2",
            "match": "一致",
            "state": "1 → 2 · 新しいイベント",
            "result": "抑制",
            "notificationTitle": "障害",
            "notificationBody": "Event=R2"
          },
          {
            "time": "09:00:04",
            "event": "障害 · Event=R3",
            "match": "一致",
            "state": "2 → 3 · 設定値を超過",
            "result": "次の判定へ",
            "notificationTitle": "障害",
            "notificationBody": "Event=R3"
          },
          {
            "time": "09:00:05",
            "event": "障害 · Event=R1",
            "match": "一致",
            "state": "3 → 3 · すでに設定値を超過",
            "result": "次の判定へ",
            "notificationTitle": "障害",
            "notificationBody": "Event=R1"
          },
          {
            "time": "09:01:00",
            "event": "正常 · Event=R4",
            "match": "不一致",
            "state": "3 のまま · 集計しない",
            "result": "次の判定へ",
            "notificationTitle": "正常",
            "notificationBody": "Event=R4"
          },
          {
            "time": "10:00:00",
            "event": "障害 · Event=R4",
            "match": "文言は一致 · 区間外",
            "state": "集計しない · 終了時刻は区間に含まない",
            "result": "次の判定へ",
            "notificationTitle": "障害",
            "notificationBody": "Event=R4"
          },
          {
            "time": "翌日 09:00",
            "event": "障害 · Event=R1",
            "match": "一致",
            "state": "新しい区間で 0 → 1",
            "result": "抑制",
            "notificationTitle": "障害",
            "notificationBody": "Event=R1"
          }
        ]
      },
      {
        "id": "b",
        "title": "B：同じ対象の待機",
        "lead": "同じ機器から通知が続けて届くとき、繰り返しを抑制します。この例では機器の更新通知を使います。",
        "setup": "「高度なルールを追加」→「B：同じ対象の待機」を開きます。タイトルまたは本文に「更新」を含む条件を指定し、待機時間を 30 秒にします。キーの抽出設定で本文の行名を Device、行の区切り文字を = にします。この例ではスケジュールを関連付けません。",
        "note": "最後に一致した時刻は対象ごとに記録します。一致した通知は、抑制されても待機をやり直します。待機時間の経過後に一致した通知は次の判定へ進み、経過しただけではアラームを出しません。スケジュールに関連付けた場合、区間外の通知は待機時刻を更新しません。前回の受信から待機時間が残っていれば、次の有効区間にも影響します。",
        "steps": [
          {
            "time": "09:00:00",
            "event": "更新 · Device=R1",
            "match": "一致",
            "state": "R1 の初回受信 09:00:00",
            "result": "次の判定へ",
            "notificationTitle": "更新",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:00:20",
            "event": "更新 · Device=R1",
            "match": "一致",
            "state": "20 秒経過 · R1 を 09:00:20 に更新",
            "result": "抑制",
            "notificationTitle": "更新",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:00:25",
            "event": "更新 · Device=R2",
            "match": "一致",
            "state": "R2 の初回受信 09:00:25 · R1 はそのまま",
            "result": "次の判定へ",
            "notificationTitle": "更新",
            "notificationBody": "Device=R2"
          },
          {
            "time": "09:00:29",
            "event": "正常 · Device=R1",
            "match": "不一致",
            "state": "R1 は 09:00:20 のまま",
            "result": "次の判定へ",
            "notificationTitle": "正常",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:00:40",
            "event": "更新 · Device=R1",
            "match": "一致",
            "state": "最後の一致から 20 秒 · R1 を 09:00:40 に更新",
            "result": "抑制",
            "notificationTitle": "更新",
            "notificationBody": "Device=R1"
          },
          {
            "time": "09:01:10",
            "event": "更新 · Device=R1",
            "match": "一致",
            "state": "最後の一致からちょうど 30 秒 · R1 を 09:01:10 に更新",
            "result": "次の判定へ",
            "notificationTitle": "更新",
            "notificationBody": "Device=R1"
          }
        ]
      }
    ]
  }
};
export const screens = {
  "ko": {
    "general": [
      {
        "file": "ko-general.png",
        "alt": "제품 Compose 호스트 · 앱별 설정의 일반 규칙 탭. 간편 추가, 직접 추가, 저장된 포함 규칙 예시.",
        "caption": "제품 Compose 호스트 · 앱별 설정의 일반 규칙 탭. 간편 추가, 직접 추가, 저장된 포함 규칙 예시.",
        "width": 824,
        "height": 1744
      }
    ],
    "advanced": [
      {
        "file": "ko-advanced.png",
        "alt": "제품 Compose 호스트 · 앱별 설정의 고급 규칙 탭. 웹 타임라인과 별개의 합성 규칙.",
        "caption": "제품 Compose 호스트 · 앱별 설정의 고급 규칙 탭. 웹 타임라인과 별개의 합성 규칙.",
        "width": 824,
        "height": 1744
      }
    ]
  },
  "en": {
    "general": [
      {
        "file": "en-general.png",
        "alt": "Product Compose host · General rules tab with Quick add, Add manually and a saved Contains example.",
        "caption": "Product Compose host · General rules tab with Quick add, Add manually and a saved Contains example.",
        "width": 824,
        "height": 1744
      }
    ],
    "advanced": [
      {
        "file": "en-advanced.png",
        "alt": "Product Compose host · Advanced rules tab with a separate sample rule.",
        "caption": "Product Compose host · Advanced rules tab with a separate sample rule.",
        "width": 824,
        "height": 1744
      }
    ],
    "b": [
      {
        "file": "en-b-editor.png",
        "alt": "Product-equivalent Compose host · Draft setup for Wait for the same target (B).",
        "caption": "Product-equivalent Compose host · Draft setup for Wait for the same target (B).",
        "width": 824,
        "height": 1584
      }
    ]
  },
  "ja": {
    "general": [
      {
        "file": "ja-general.png",
        "alt": "製品のComposeホスト · 一般ルールタブ。かんたん追加、手動で追加、保存済みの「含む」ルールの例。",
        "caption": "製品のComposeホスト · 一般ルールタブ。かんたん追加、手動で追加、保存済みの「含む」ルールの例。",
        "width": 824,
        "height": 1744
      }
    ],
    "advanced": [
      {
        "file": "ja-advanced.png",
        "alt": "製品のComposeホスト · 高度なルールタブ。タイムラインとは別の架空のルール。",
        "caption": "製品のComposeホスト · 高度なルールタブ。タイムラインとは別の架空のルール。",
        "width": 824,
        "height": 1744
      }
    ]
  }
};
