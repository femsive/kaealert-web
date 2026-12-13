export const messages = {
  "숫자 제외 조건과 제외 JSON 중 하나만 사용하세요.": ["Use either numeric exclusion or exclusion JSON.", "数値の除外条件と除外 JSON のいずれかを使用してください。"],
  "예: 배송 완료": ["Example: Delivered", "例：配達完了"],
  "예: 배송": ["Example: Delivery", "例：配送"],
  "예: 도착": ["Example: Arrived", "例：到着"],
  "지원하는 교환 JSON을 입력하세요.": ["Enter a supported exchange document.", "対応する交換 JSON を入力してください。"],
  "AI 지침 전체를 복사했습니다.": [
    "Copied all AI instructions.",
    "AIガイドをすべてコピーしました。"
  ],
  "자동 복사에 실패했습니다. 선택된 지침을 직접 복사하세요.": [
    "Automatic copy failed. Copy the selected instructions manually.",
    "自動コピーできませんでした。選択されたガイドを手動でコピーしてください。"
  ],
  "JSON 전체는 UTF-8 기준 8 KiB 이하여야 합니다.": [
    "Keep the JSON within 8 KiB in UTF-8.",
    "JSONはUTF-8で8 KiB以内にしてください。"
  ],
  "JSON 컨테이너 깊이 한도를 초과했습니다.": [
    "Reduce the nesting depth of the JSON.",
    "JSONの入れ子を減らしてください。"
  ],
  "JSON 문자열에 지원하지 않는 제어 문자 또는 잘못된 Unicode가 있습니다.": [
    "Remove unsupported control characters or invalid Unicode from the JSON.",
    "JSONから未対応の制御文字または不正なUnicodeを取り除いてください。"
  ],
  "같은 JSON 객체에 중복된 필드가 있습니다.": [
    "Remove duplicate fields from the same JSON object.",
    "同じJSONオブジェクト内の重複した項目を取り除いてください。"
  ],
  "버전은 숫자 1로 표기하세요.": [
    "Write the version as the number 1.",
    "バージョンには数値の1を指定してください。"
  ],
  "JSON 앞의 BOM을 제거하세요.": [
    "Remove the BOM at the start of the JSON.",
    "JSONの先頭にあるBOMを取り除いてください。"
  ],
  "JSON 객체 한 개를 입력하세요. 코드 표시, 설명, 주석, 끝 쉼표는 허용하지 않습니다.": [
    "Enter one JSON object. Remove code fences, explanations, comments and trailing commas.",
    "JSONオブジェクトを1つ入力してください。コード枠、説明、コメント、末尾のカンマを取り除いてください。"
  ],
  "JSON 객체여야 합니다.": [
    "Enter a JSON object.",
    "JSONオブジェクトを入力してください。"
  ],
  "필수 필드입니다.": [
    "Fill in this required field.",
    "必須項目を入力してください。"
  ],
  "문자열이어야 합니다.": [
    "Enter a string.",
    "文字列を入力してください。"
  ],
  "v1에서 지원하지 않는 값입니다.": [
    "Choose a value supported by this exchange format.",
    "この交換形式に対応する値を選んでください。"
  ],
  "지원하지 않는 제어 문자 또는 잘못된 Unicode가 있습니다.": [
    "Remove unsupported control characters or invalid Unicode.",
    "未対応の制御文字または不正なUnicodeを取り除いてください。"
  ],
  "값을 입력하세요. 공백만 사용할 수 없습니다.": [
    "Enter a value with at least one non-space character.",
    "空白以外の文字を入力してください。"
  ],
  "Backup 파일 대신 깨알 규칙 교환 JSON을 입력하세요.": [
    "Enter KAEALert rule exchange JSON. Use backup restore for backup files.",
    "KAEALertのルール交換用JSONを入力してください。バックアップファイルはバックアップ復元で開きます。"
  ],
  "깨알 규칙 교환 형식 v1이 필요합니다.": [
    "Enter KAEALert rule exchange JSON v1.",
    "KAEALertのルール交換用JSON v1を入力してください。"
  ],
  "숫자여야 합니다.": [
    "Enter a number.",
    "数値を入力してください。"
  ],
  "이 도구는 v1만 지원합니다.": [
    "Open a v1 rule here, or use Validate JSON to check other supported formats.",
    "ここではv1ルールを開けます。ほかの対応形式は「JSONを検証」で確認してください。"
  ],
  "패키지 문자열 또는 null이어야 합니다.": [
    "Enter a package string or null.",
    "パッケージ名の文字列またはnullを指定してください。"
  ],
  "com.example.app과 같은 패키지 이름을 입력하세요.": [
    "Enter a package name such as com.example.app.",
    "com.example.appのようなパッケージ名を入力してください。"
  ],
  "참 또는 거짓이어야 합니다.": [
    "Use true or false.",
    "trueまたはfalseを指定してください。"
  ],
  "조건 배열이어야 합니다.": [
    "Enter an array of conditions.",
    "条件の配列を入力してください。"
  ],
  "조건은 1~8개여야 합니다.": [
    "Enter 1–8 conditions.",
    "条件を1～8件入力してください。"
  ],
  "제목 또는 본문에는 포함하지 않음 조건을 쓸 수 없습니다.": [
    "Choose Title or Body separately for Does not contain.",
    "「含まない」を使う場合はタイトルか本文の一方を選んでください。"
  ],
  "동일한 조건이 이미 있습니다.": [
    "Remove the repeated condition.",
    "重複する条件を取り除いてください。"
  ],
  "정규식 끝의 역슬래시 뒤에 문자가 필요합니다.": [
    "Add a character after the final backslash in the regular expression.",
    "正規表現の末尾にあるバックスラッシュの後に文字を追加してください。"
  ],
  "짝이 없는 닫는 괄호가 있습니다.": [
    "Remove the unmatched closing parenthesis.",
    "対応する開き括弧がない閉じ括弧を取り除いてください。"
  ],
  "닫히지 않은 괄호 또는 문자 클래스가 있습니다.": [
    "Close the open group or character class.",
    "閉じていないグループまたは文字クラスを閉じてください。"
  ],
  "정규식 선택지에는 빈 가지를 넣을 수 없습니다.": [
    "Fill in each alternative in the regular expression.",
    "正規表現のすべての選択肢に内容を指定してください。"
  ],
  "정규식 선택지는 최대 4개입니다.": [
    "Use up to four alternatives in the regular expression.",
    "正規表現の選択肢は4個までです。"
  ],
  "이 역슬래시 문법은 v1에서 지원하지 않습니다.": [
    "Use a supported backslash escape.",
    "対応しているバックスラッシュのエスケープを使ってください。"
  ],
  "v1에서 허용한 문자 클래스만 사용할 수 있습니다.": [
    "Use a supported character class.",
    "対応している文字クラスを使ってください。"
  ],
  "반복 표기 앞에는 반복할 문자나 클래스가 필요합니다.": [
    "Place a character or class before the repetition.",
    "繰り返しの前に文字または文字クラスを指定してください。"
  ],
  "이 문자 또는 정규식 문법은 v1에서 지원하지 않습니다. 키워드는 포함 조건으로 시험할 수 있습니다.": [
    "Use supported characters and regex syntax. Try Contains for a literal keyword.",
    "対応する文字と正規表現の構文を使ってください。文字列をそのまま探す場合は「含む」を試してください。"
  ],
  "고정 반복 표기의 닫는 중괄호가 필요합니다.": [
    "Close the fixed repetition with a closing brace.",
    "固定回数の繰り返しを閉じ波括弧で閉じてください。"
  ],
  "범위 반복은 지원하지 않습니다. {n}을 사용하세요.": [
    "Use fixed repetition {n}. Repetition ranges are unsupported.",
    "固定回数の繰り返し {n} を使ってください。回数の範囲指定には対応しません。"
  ],
  "고정 반복은 {n} 형식이어야 합니다.": [
    "Write fixed repetition as {n}.",
    "固定回数の繰り返しは {n} の形式で指定してください。"
  ],
  "고정 반복 횟수는 앞에 0이 없는 1~16이어야 합니다.": [
    "Use a fixed repetition count from 1 to 16 with no leading zero.",
    "固定回数は先頭に0を付けず、1～16で指定してください。"
  ],
  "가변 반복과 반복 옵션은 지원하지 않습니다.": [
    "Remove variable repetition or repetition options.",
    "可変回数の繰り返しや繰り返しオプションを取り除いてください。"
  ],
  "반복을 펼친 선택지의 길이는 최대 128입니다.": [
    "Shorten each alternative to at most 128 units after expanding repetitions.",
    "繰り返しを展開した各選択肢が128単位以内になるようにしてください。"
  ],
  "공백만 찾는 정규식은 사용할 수 없습니다.": [
    "Match at least one non-whitespace character.",
    "空白以外の文字にも一致するパターンを指定してください。"
  ],
  "정규식을 해석할 수 없습니다.": [
    "Check the regular expression syntax.",
    "正規表現の構文を確認してください。"
  ],
  "시험 값은 문자열 또는 누락이어야 합니다.": [
    "Enter a string or mark the sample field as missing.",
    "文字列を入力するか、テスト項目を「なし」にしてください。"
  ],
  "시험 제목과 본문은 각각 4,096자 이하여야 합니다.": [
    "Keep the sample title and body within 4,096 characters each.",
    "テスト用タイトルと本文をそれぞれ4,096文字以内にしてください。"
  ],
  "JSON 구문 오류": [
    "JSON syntax error",
    "JSON構文エラー"
  ],
  "정규식 구문 오류": [
    "Regular expression syntax error",
    "正規表現の構文エラー"
  ],
  "미지원 정규식 문법": [
    "Unsupported regular expression syntax",
    "未対応の正規表現構文"
  ],
  "JSON v3 지원 앱이 필요합니다. 대한민국 Google Play 비공개 테스트 Alpha 0.1.5 (8)에서 가져오기를 확인했습니다. Alpha 7 등 이전 버전에서는 앱이 지원하는 v1·v2를 사용하세요. Free는 규칙 합산 5개·일정 3개이며 반복 일정 추가에는 Pro가 필요합니다.": [
    "A v3-compatible app is required. v3 import was verified on Alpha 0.1.5 (8) in the South Korea Google Play closed test. With Alpha 7 or earlier, use the v1 or v2 format your app supports. Free allows five rules in total and three schedules. Pro is required to add recurring schedules.",
    "JSON v3対応アプリが必要です。韓国のGoogle Playクローズドテスト版Alpha 0.1.5 (8)でv3のインポートを確認しました。Alpha 7以前ではアプリが対応するv1またはv2をご利用ください。Freeはルール合計5件、スケジュール3件までです。繰り返しを追加するにはProが必要です。"
  ],
  "JSON v2 · Google Play 비공개 테스트 깨알 Alpha 0.1.3 (6)에서 지원합니다. 앱에서 저장할 때 규칙과 일정 한도를 확인합니다.": [
    "JSON v2 · Supported from Google Play closed-test Alpha 0.1.3 (6). The app checks rule and schedule limits on save.",
    "JSON v2 · Google PlayクローズドテストのAlpha 0.1.3 (6)から対応します。保存時にアプリで上限を確認します。"
  ],
  "JSON v1 · 깨알 Alpha 0.1.2 (5)부터 규칙 가져오기를 지원합니다. 앱에서 저장 한도를 확인합니다.": [
    "JSON v1 · Rule import is supported from Alpha 0.1.2 (5). The app checks the rule limit on save.",
    "JSON v1 · Alpha 0.1.2 (5)からルールをインポートできます。保存時にアプリで上限を確認します。"
  ],
  "반복 일정 추가에는 Pro가 필요합니다.": [
    "Pro is required to add recurring schedules.",
    "繰り返しスケジュールの追加にはProが必要です。"
  ],
  "규칙 또는 일정을 선택하세요.": [
    "Select a rule or schedule to create.",
    "作成するルールまたはスケジュールを選んでください。"
  ],
  "큰따옴표로 감싼 JSON 문자열을 입력하세요.": [
    "Enter a JSON string enclosed in double quotes.",
    "二重引用符で囲んだJSON文字列を入力してください。"
  ],
  "JSON을 만들었습니다.": [
    "JSON generated.",
    "JSONを作成しました。"
  ],
  "검사한 규칙을 폼에 불러왔습니다.": [
    "Validated and opened the rule in the form.",
    "検証したルールをフォームに読み込みました。"
  ],
  "시험 패키지가 규칙의 대상과 다릅니다.": [
    "The sample package differs from the rule's target.",
    "テスト用パッケージがルールの対象と異なります。"
  ],
  "일치": [
    "Match",
    "一致"
  ],
  "미일치": [
    "No match",
    "不一致"
  ],
  "일치 ·": [
    "Match ·",
    "一致 ·"
  ],
  "JSON 전체를 복사했습니다.": [
    "Copied all JSON.",
    "JSONをすべてコピーしました。"
  ],
  "자동 복사에 실패했습니다. 선택된 JSON을 직접 복사하세요.": [
    "Automatic copy failed. Copy the selected JSON manually.",
    "自動コピーできませんでした。選択されたJSONを手動でコピーしてください。"
  ],
  "월": [
    "Mon",
    "月"
  ],
  "화": [
    "Tue",
    "火"
  ],
  "수": [
    "Wed",
    "水"
  ],
  "목": [
    "Thu",
    "木"
  ],
  "금": [
    "Fri",
    "金"
  ],
  "토": [
    "Sat",
    "土"
  ],
  "일": [
    "Sun",
    "日"
  ],
  "이 묶음에 있는 일정 참조를 선택하세요.": [
    "Select a schedule reference in this bundle.",
    "このまとめ内のスケジュール参照を選んでください。"
  ],
  "꺼진 상태(false)로 작성하세요.": [
    "Set the item to disabled (false).",
    "無効（false）で指定してください。"
  ],
  "키를 읽을 필드를 선택하세요.": [
    "Choose the field to read the key from.",
    "キーを読み取る項目を選んでください。"
  ],
  "접두사에 세미콜론이나 제어 문자를 사용할 수 없습니다.": [
    "Remove semicolons and control characters from the prefix.",
    "接頭辞からセミコロンと制御文字を取り除いてください。"
  ],
  "지원하는 키 문자 범위를 선택하세요.": [
    "Select a supported character set for the key.",
    "キーに対応する文字種を選んでください。"
  ],
  "지원하는 규칙 종류를 선택하세요.": [
    "Select a supported rule type.",
    "対応するルールの種類を選んでください。"
  ],
  "등록된 앱의 패키지 이름을 입력하세요.": [
    "Enter the package name of a monitored app.",
    "登録済みの監視対象アプリのパッケージ名を入力してください。"
  ],
  "JSON 전체는 UTF-8 기준 64 KiB 이하여야 합니다.": [
    "Keep the JSON within 64 KiB in UTF-8.",
    "JSONはUTF-8で64 KiB以内にしてください。"
  ],
  "깨알 규칙 교환 형식을 입력하세요.": [
    "Enter KAEALert rule exchange JSON.",
    "KAEALertのルール交換用JSONを入力してください。"
  ],
  "버전은 숫자 1, 2 또는 3으로 표기하세요.": [
    "Write the version as the number 1, 2 or 3.",
    "バージョンには数値の1、2、3のいずれかを指定してください。"
  ],
  "정수 필드에 음수, 소수 또는 지수 표기를 사용할 수 없습니다.": [
    "Use whole numbers without a minus sign, decimal point or exponent.",
    "負号、小数点、指数表記を使わず整数を入力してください。"
  ],
  "가져올 규칙 또는 일정을 하나 이상 추가하세요.": [
    "Add at least one rule or schedule to import.",
    "インポートするルールまたはスケジュールを1件以上追加してください。"
  ],
  "일정 참조가 이미 있습니다.": [
    "Use a unique schedule reference.",
    "スケジュール参照が重複しないようにしてください。"
  ],
  "계속 평가 또는 평가 중단을 선택하세요.": [
    "Select Continue evaluating or Stop evaluating.",
    "後続のルールも確認するか、確認を終了するか選んでください。"
  ],
  "묶음에 추가했습니다.": [
    "Added to the bundle.",
    "まとめに追加しました。"
  ],
  "범위 안의 정수를 입력하세요.": [
    "Enter a whole number in the allowed range.",
    "範囲内の整数を入力してください。"
  ],
  "제외 조건을 올바른 JSON 객체로 입력하세요.": [
    "Enter the exclusion conditions as a valid JSON object.",
    "除外条件を有効なJSONオブジェクトとして入力してください。"
  ],
  "제거": [
    "Remove",
    "削除"
  ],
  "형식을 확인했습니다. 앱이 중복, 등록 앱과 저장 한도를 다시 확인합니다.": [
    "Format validated. The app checks duplicates, monitored apps and available slots.",
    "形式を確認しました。重複、監視対象アプリ、残りの枠はアプリで確認します。"
  ],
  "일정": [
    "Schedule",
    "スケジュール"
  ],
  "A · 처음 몇 사건은 알람 없음": [
    "A · No alarm for the first few events",
    "A · 最初の数件では鳴らさない"
  ],
  "B · 같은 대상의 알람 대기": [
    "B · Wait between alarms for the same target",
    "B · 同じ対象で鳴らすまで待つ"
  ],
  "YYYY-MM-DD 형식의 날짜를 입력하세요.": [
    "Enter a date as YYYY-MM-DD.",
    "YYYY-MM-DDの形式で日付を入力してください。"
  ],
  "달력에 존재하는 날짜를 입력하세요.": [
    "Enter a date that exists on the calendar.",
    "カレンダーに存在する日付を入力してください。"
  ],
  "00:00~23:59 사이의 시각을 입력하세요.": [
    "Enter a time from 00:00 to 23:59.",
    "00:00～23:59の時刻を入力してください。"
  ],
  "날짜와 시각을 분 단위로 입력하세요.": [
    "Enter a date and time to the minute.",
    "日付と分単位の時刻を入力してください。"
  ],
  "이 시간대에서 존재하지 않거나 두 번 나타나는 시각입니다.": [
    "Choose a time that occurs exactly once in this time zone.",
    "このタイムゾーンで1回だけ存在する時刻を選んでください。"
  ],
  "구간을 1~128개 입력하세요.": [
    "Enter 1–128 time ranges.",
    "時間帯を1～128件入力してください。"
  ],
  "종료는 시작보다 늦어야 합니다.": [
    "Set the end later than the start.",
    "終了を開始より後に設定してください。"
  ],
  "같은 일정 안의 구간은 서로 겹칠 수 없습니다.": [
    "Adjust the ranges so they do not overlap within this schedule.",
    "同じスケジュール内の時間帯が重ならないように修正してください。"
  ],
  "같은 항목을 두 번 입력할 수 없습니다.": [
    "Remove the repeated item.",
    "重複した項目を取り除いてください。"
  ],
  "지원하는 일정 유형을 선택하세요.": [
    "Select a supported schedule type.",
    "対応するスケジュールの種類を選んでください。"
  ],
  "종료 날짜는 시작 날짜보다 앞설 수 없습니다.": [
    "Use an end date on or after the start date.",
    "終了日は開始日以降に設定してください。"
  ],
  "종료 시각과 다음 날 종료 설정이 맞지 않습니다.": [
    "Check the end time and whether the range ends the following day.",
    "終了時刻と翌日終了の指定を確認してください。"
  ],
  "월요일부터 일요일 중에서 선택하세요.": [
    "Select a day from Monday through Sunday.",
    "月曜日から日曜日の中から選んでください。"
  ],
  "가장 이른 선택 날짜를 시작 날짜로 사용하세요.": [
    "Use the earliest selected date as the start date.",
    "選択した最も早い日付を開始日にしてください。"
  ],
  "특정 날짜 선택은 종료 날짜가 null이어야 합니다.": [
    "Set endDate to null for specific dates.",
    "特定の日付を使う場合はendDateをnullにしてください。"
  ],
  "다음 날이 지원 날짜 범위를 벗어납니다.": [
    "Change the date or time range so the following day stays within the supported dates.",
    "翌日が対応範囲に収まるよう日付または時間帯を変更してください。"
  ],
  "문서 안에서만 사용하는 일정 참조가 필요합니다.": [
    "Use a schedule reference local to this document.",
    "この文書内のスケジュール参照を使ってください。"
  ],
  "이 브라우저가 지원하는 시간대 ID를 입력하세요.": [
    "Enter a time zone ID supported by this browser.",
    "このブラウザに対応するタイムゾーンIDを入力してください。"
  ],
  "가져올 일정은 꺼진 상태로 작성하세요.": [
    "Set the imported schedule to disabled.",
    "インポートするスケジュールを無効にしてください。"
  ],
  "버전은 숫자 1 또는 2로 표기하세요.": [
    "Write the version as the number 1 or 2.",
    "バージョンには数値の1または2を指定してください。"
  ],
  "정수 필드에는 소수나 지수 표기를 사용할 수 없습니다.": [
    "Use integers without decimals or exponent notation.",
    "小数や指数表記を使わず整数を入力してください。"
  ],
  "이 문서 안의 일정을 참조해야 합니다.": [
    "Link to a schedule in this document.",
    "この文書内のスケジュールに関連付けてください。"
  ],
  "교환 형식에서 지원하지 않는 값입니다.": [
    "Choose a value supported by this exchange format.",
    "この交換形式に対応する値を選んでください。"
  ],
  "이 역슬래시 문법은 교환 형식에서 지원하지 않습니다.": [
    "Use a supported backslash escape.",
    "対応しているバックスラッシュのエスケープを使ってください。"
  ],
  "교환 형식에서 허용한 문자 클래스만 사용할 수 있습니다.": [
    "Use a supported character class.",
    "対応している文字クラスを使ってください。"
  ],
  "이 문자 또는 정규식 문법은 교환 형식에서 지원하지 않습니다. 키워드는 포함 조건으로 시험할 수 있습니다.": [
    "Use supported characters and regex syntax. Try Contains for a literal keyword.",
    "対応する文字と正規表現の構文を使ってください。文字列をそのまま探す場合は「含む」を試してください。"
  ],
  "언어": [
    "Language",
    "言語"
  ],
  "조건 {number}": [
    "Condition {number}",
    "条件 {number}"
  ],
  "조건 {number} 삭제": [
    "Remove condition {number}",
    "条件 {number} を削除"
  ],
  "시간 구간 {number}": [
    "Time range {number}",
    "時間帯 {number}"
  ],
  "{version}에서 지원하지 않는 필드가 있습니다.": [
    "Remove fields unsupported in {version}.",
    "{version}で未対応の項目を取り除いてください。"
  ],
  "길이는 UTF-16 기준 {max} 이하여야 합니다.": [
    "Use at most {max} UTF-16 code units.",
    "UTF-16コード単位で{max}以内にしてください。"
  ],
  "{min}~{max} 사이의 정수를 입력하세요.": [
    "Enter a whole number from {min} to {max}.",
    "{min}～{max}の整数を入力してください。"
  ],
  "항목을 1~{max}개 선택하세요.": [
    "Select 1–{max} items.",
    "項目を1～{max}件選んでください。"
  ],
  "최대 {max}개까지 입력하세요.": [
    "Enter up to {max} items.",
    "最大{max}件まで入力してください。"
  ],
  "0~{max} 범위의 정수를 입력하세요.": [
    "Enter a whole number from 0 to {max}.",
    "0～{max}の整数を入力してください。"
  ],
  "{name} 제거": [
    "Remove {name}",
    "{name}を削除"
  ],
  "고급 규칙을 함께 쓰면 알람은 언제 울리나요?": [
    "When does the alarm sound with advanced rules?",
    "高度なルールを組み合わせると、アラームはいつ鳴りますか？"
  ],
  "공통 제외 규칙으로 알람이 울리지 않기로 결정되면 사건 수와 대기 시간은 그대로입니다. 그 외에는 처음 몇 개의 서로 다른 사건을 세는 규칙이 먼저입니다. 여기서 알람이 울리지 않는다면 같은 대상의 대기도 바뀌지 않습니다. 대기 규칙이 적용될 때는 같은 대상의 조건에 맞는 알림이 들어올 때마다 대기 시간이 다시 시작됩니다. 두 고급 규칙에서 알람을 막지 않았다면 일반 규칙과 앱의 기본 동작 등이 최종 결과를 정합니다.": [
    "When a common exclusion rule decides there will be no alarm, the event count and the wait stay unchanged. Otherwise, the rule for the first few distinct events applies first. If it prevents an alarm, the wait for the same target stays unchanged. When the wait rule applies, each matching notification for the same target restarts the wait. If neither advanced rule prevents an alarm, general rules and the app’s default action help decide the final result.",
    "共通の除外ルールでアラームを鳴らさないことが決まれば、イベントの件数と待機時間は変わりません。それ以外は、最初の数件の異なるイベントを数えるルールが先です。そこでアラームを鳴らさない場合は、同じ対象の待機時間も変わりません。待機ルールが適用されると、同じ対象で条件に合う通知が届くたびに待機時間が始めからになります。どちらの高度なルールもアラームを止めなければ、一般ルールやアプリの既定の動作などで最終結果が決まります。"
  ]
};
