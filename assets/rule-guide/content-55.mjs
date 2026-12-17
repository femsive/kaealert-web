export const guideContent = {
  "ko": {
    "intro": "제목과 본문 조건으로 필요한 알림을 고릅니다. 조건이 일치하면 규칙 동작을 적용하며 다른 규칙과 앱 기본 동작이 최종 판단에 영향을 줍니다.",
    "operators": [
      {
        "id": "contains",
        "title": "포함",
        "body": [
          "문장 어디에든 필요한 단어가 있을 때 사용합니다.",
          "입력한 순서 그대로 들어 있는 부분 문자열을 찾습니다."
        ]
      },
      {
        "id": "not-contains",
        "title": "포함하지 않음",
        "body": "필드가 누락되면 이 부정 조건에 일치하지 않습니다."
      },
      {
        "id": "equals",
        "title": "정확히 같음 (완전 일치)",
        "body": [
          "제목 전체가 정해진 문구일 때 사용합니다.",
          "앞뒤 공백과 추가 문구도 비교합니다."
        ]
      },
      {
        "id": "not-equals",
        "title": "같지 않음",
        "body": "필드가 누락되면 이 부정 조건에 일치하지 않습니다."
      },
      {
        "id": "exists",
        "title": "값이 있으면",
        "body": [
          "특정 필드 값이 전달된 알림을 고릅니다.",
          "빈 문자열도 실제로 전달됐으면 값이 있는 것으로 비교합니다. 찾을 문구를 입력할 필요가 없습니다."
        ]
      },
      {
        "id": "not-exists",
        "title": "값이 없으면",
        "body": [
          "특정 필드가 전달되지 않은 경우를 확인합니다.",
          "빈 문자열이 전달된 상태와 본문 누락은 다릅니다. 제목 또는 본문을 선택하면 두 필드 모두 누락돼야 일치합니다."
        ]
      },
      {
        "id": "text-pattern",
        "title": "텍스트 패턴",
        "body": "같은 필드 안에서 고정 문구 사이의 문자와 ASCII 숫자 패턴을 찾습니다. ASCII 영문 대소문자를 구분하지 않습니다."
      },
      {
        "id": "not-text-pattern",
        "title": "텍스트 패턴과 불일치",
        "body": [
          "형식에 맞지 않는 값을 골라냅니다.",
          "제목이나 본문 중 한 필드를 지정합니다. 필드가 누락된 경우에는 이 부정 비교와 일치하지 않습니다."
        ]
      },
      {
        "id": "regex",
        "title": "정규식 일치",
        "body": "기본은 필드 안에서 일부를 검색합니다. 처음과 끝까지 비교하려면 경계 기호를 사용하고 여러 줄 옵션을 함께 확인하세요."
      }
    ],
    "topics": [
      {
        "id": "combine",
        "title": "모든 조건 / 하나 이상",
        "body": "‘모든 조건 만족’은 모든 조건에 일치해야 하며, ‘하나 이상 만족’은 한 조건에만 일치해도 됩니다. 가져온 규칙에는 중첩 조건 그룹이 있을 수 있습니다. 앱 편집기에서 중첩 그룹을 편집할 수 없습니다."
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
        "body": "직접 추가에서 제목이나 본문을 선택하고 행 이름과 구분자를 지정합니다. 필요한 열 하나를 읽거나 첫 번째 비어 있지 않은 값을 선택하고 텍스트·ASCII 토큰·IPv4 검증을 적용할 수 있습니다. 모호하거나 유효하지 않거나 한도를 넘긴 추출은 일치하지 않습니다."
      },
      {
        "id": "image-default",
        "title": "이미지 알림과 기본 동작",
        "body": "앱별 이미지 알림 제외는 이미지별 규칙이 아닙니다. 해당 앱의 기본 동작이 알람 울리기를 선택한 경우에만 확인합니다. 명시적으로 일치한 규칙의 알람 판정을 이 설정으로 바꾸지 않습니다."
      }
    ],
    "advanced": [
      {
        "id": "a",
        "title": "A · 고유 사건 집계",
        "body": "활성 일정 구간에서 사건 키가 같은 수신은 한 건으로 셉니다. 서로 다른 사건 수가 설정값 이하인 동안 억제합니다. 그룹 키를 지정하면 그룹마다 따로 집계합니다. 기록 없이 구간 중간에 켜면 다음 구간부터 세며 0을 지정하면 이 단계를 건너뜁니다."
      },
      {
        "id": "b",
        "title": "B · 같은 대상 대기",
        "body": "대상별로 마지막 일치 수신 시각을 따로 기록합니다. 알람이 울리지 않은 경우에도 일치한 수신부터 대기가 다시 시작됩니다. 대기가 끝나면 그 뒤에 수신한 일치 알림이 다른 규칙의 확인을 받습니다. 시간이 지났다고 알람이 저절로 울리지는 않습니다. 일정을 연결하면 구간 밖의 수신은 대기 시간을 바꾸지 않습니다. 이전 수신에서 대기가 남았다면 다음 활성 구간에도 영향을 줄 수 있습니다."
      }
    ],
    "order": "두 유형을 함께 켜면 A를 먼저 적용합니다. A에서 알람이 울리지 않도록 정하면 B의 마지막 수신 시각은 바뀌지 않습니다. B에서 알람이 울리지 않도록 정해도 A가 센 횟수는 유지됩니다."
  },
  "en": {
    "intro": "Use title and message conditions to identify notifications that matter. A match supplies a rule action. Other rules and the app default affect the final alarm decision.",
    "operators": [
      {
        "id": "contains",
        "title": "Contains",
        "body": [
          "Find a word anywhere in a message.",
          "The characters must appear in the same order as entered."
        ]
      },
      {
        "id": "not-contains",
        "title": "Does not contain",
        "body": "A missing field does not match this negative condition."
      },
      {
        "id": "equals",
        "title": "Exact match",
        "body": [
          "Use this when the whole title must be a fixed phrase.",
          "Leading or trailing spaces and extra text affect the comparison."
        ]
      },
      {
        "id": "not-equals",
        "title": "Not equals",
        "body": "A missing field does not match this negative condition."
      },
      {
        "id": "exists",
        "title": "Has a value",
        "body": [
          "Check whether a field was supplied.",
          "A supplied empty string counts as present. There is no value to enter for this condition."
        ]
      },
      {
        "id": "not-exists",
        "title": "Has no value",
        "body": [
          "Check whether a field was missing.",
          "An empty string is different from a missing field. With Title or message, both fields must be missing."
        ]
      },
      {
        "id": "text-pattern",
        "title": "Text template",
        "body": "Matches fixed text and variable parts in the same field, including ASCII digit tokens. ASCII letter case is ignored."
      },
      {
        "id": "not-text-pattern",
        "title": "Does not match text template",
        "body": [
          "Find values that do not fit a template.",
          "Choose a single field. A missing field does not match this negative comparison."
        ]
      },
      {
        "id": "regex",
        "title": "Matches regular expression",
        "body": "A regex searches inside the field by default. Use boundary anchors for whole-field matching and check how multiline mode affects them."
      }
    ],
    "topics": [
      {
        "id": "combine",
        "title": "All conditions / at least one",
        "body": "All conditions match requires every condition to match. At least one matches requires any one condition. Imported rules can contain nested condition groups that the app editor cannot edit."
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
        "body": "In Add manually, select the title or message and set the row label and separator. You can select a column, take the first nonempty value, or validate text, an ASCII token or IPv4. Ambiguous, invalid and over-limit extractions do not match."
      },
      {
        "id": "image-default",
        "title": "Image alerts and the default action",
        "body": "The app’s image exclusion applies when its default action would sound the alarm. It does not change a Sound alarm decision from an explicitly matched rule."
      }
    ],
    "advanced": [
      {
        "id": "a",
        "title": "A: Count distinct events",
        "body": "During an active schedule window, the same event key is counted once. Suppression applies while the distinct count is at or below the limit. An optional group key keeps separate counts. If enabled mid-window without a count, counting starts in the next window. A limit of 0 skips this stage."
      },
      {
        "id": "b",
        "title": "B: Wait for the same target",
        "body": "Each target keeps its own last matching receipt time. A matching notification restarts the wait even if no alarm sounds. When the wait ends, the next matching notification is checked against the other rules. An expired wait does not sound an alarm by itself. A linked schedule keeps receipts outside its active window from restarting the wait. A wait that is still running can carry into the next active window."
      }
    ],
    "order": "When both types are on, A runs first. If A stops this notification from sounding an alarm, B keeps its last receipt time. If B stops the alarm, A keeps its count."
  },
  "ja": {
    "intro": "タイトルと本文の条件で必要な通知を選びます。一致時にルールの動作を適用し、ほかのルールとアプリの既定動作も最終判定に影響します。",
    "operators": [
      {
        "id": "contains",
        "title": "含む",
        "body": [
          "文中のどこかに指定した語句がある通知を探します。",
          "入力した文字の並びをそのまま探します。"
        ]
      },
      {
        "id": "not-contains",
        "title": "含まない",
        "body": "フィールドがない場合、この否定条件には一致しません。"
      },
      {
        "id": "equals",
        "title": "完全一致",
        "body": [
          "タイトル全体が定型文と同じ通知を選びます。",
          "前後の空白や付け足した文字も比較します。"
        ]
      },
      {
        "id": "not-equals",
        "title": "一致しない",
        "body": "フィールドがない場合、この否定条件には一致しません。"
      },
      {
        "id": "exists",
        "title": "値がある",
        "body": [
          "指定した項目が通知に含まれるかを調べます。",
          "空文字が届いた場合も、値があると判定します。検索する値の入力は不要です。"
        ]
      },
      {
        "id": "not-exists",
        "title": "値がない",
        "body": [
          "指定した項目が通知に含まれない場合を調べます。",
          "空文字と項目がない状態は異なります。タイトルまたは本文を対象にした場合は、両方がないときに一致します。"
        ]
      },
      {
        "id": "text-pattern",
        "title": "テキストパターン",
        "body": "同じフィールド内で固定文言と可変部分やASCII数字を照合します。ASCII英字の大文字と小文字は区別しません。"
      },
      {
        "id": "not-text-pattern",
        "title": "テキストパターンに不一致",
        "body": [
          "指定した形式に当てはまらない通知を選びます。",
          "タイトルと本文のどちらか一つを指定します。該当項目がない場合は、この否定条件に一致しません。"
        ]
      },
      {
        "id": "regex",
        "title": "正規表現に一致",
        "body": "通常は項目の一部分を検索します。全体を比較したい場合は境界を指定し、複数行オプションの影響も確認してください。"
      }
    ],
    "topics": [
      {
        "id": "combine",
        "title": "すべての条件 / いずれか",
        "body": "「すべての条件に一致」は全条件が一致した場合、「いずれかに一致」は1つ以上が一致した場合に成立します。取り込んだルールには、アプリで編集できない入れ子の条件グループが含まれる場合があります。"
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
        "body": "直接追加でタイトルまたは本文を選び、行名と区切りを指定します。一つの列または最初の空でない値を選び、テキスト・ASCIIトークン・IPv4の検証を設定できます。曖昧・無効・上限超過の値は一致しません。"
      },
      {
        "id": "image-default",
        "title": "画像通知と既定動作",
        "body": "アプリごとの画像通知の除外は、アプリの既定動作がアラームを鳴らす場合に適用されます。一致したルールによるアラーム判定はこの設定では変更しません。"
      }
    ],
    "advanced": [
      {
        "id": "a",
        "title": "A：一意イベントの集計",
        "body": "有効な予定区間で同じイベントキーは1件として数え、異なる件数が上限以下の間は抑制します。グループキーを指定すると個別に数えます。記録のない状態で区間の途中から有効にすると次の区間から数えます。上限0ではこの段階を飛ばします。"
      },
      {
        "id": "b",
        "title": "B：同じ対象の待機",
        "body": "最後に一致した時刻は対象ごとに記録します。アラームが鳴らない場合も、一致した通知を受けた時刻から待機をやり直します。待機が終わった後の次の一致通知は、ほかのルールも確認します。時間が過ぎただけでアラームは鳴りません。スケジュールを関連付けた場合、時間外の通知で待機をやり直すことはありません。残り時間は次の有効区間に影響することがあります。"
      }
    ],
    "order": "両方をオンにすると、A型を先に適用します。A型でアラームを鳴らさない場合、B型の最終受信時刻は変わりません。B型でアラームを鳴らさない場合も、A型の集計は保持されます。"
  }
};
