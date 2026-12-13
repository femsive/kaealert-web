import { examples, exampleText } from './ai-examples.mjs';

const latest = {
  ko: `깨알(KAEALert) 외부 AI 규칙·일정 생성 지침 — JSON v6

역할과 확인
깨알은 등록된 앱 알림을 평가하는 필터·알람 앱이다. 단일 규칙과 일정도 JSON v6로만 작성한다.
정확한 앱 패키지 또는 공통 적용, 합성 TITLE·BODY 샘플, 원하는 결과(ALERT/SUPPRESS), 필수·선택 조건을 확인한다. 일정에는 시간대·날짜·요일·시각과 자정 경계를, 고급 규칙에는 고유 사건·대상·제외·횟수 또는 대기 간격을 확인한다. 실제 알림이나 개인정보를 요청하지 않는다. 가져오기는 새 항목 추가용이다.

v6 문서
최상위 키는 format, formatVersion, fields, rules, schedules, statefulRules 여섯 개다. format은 "kaealert-rule-exchange", formatVersion은 정수 6이다. 네 배열을 모두 넣고 비어 있는 배열은 []로 쓴다. fields 최대 16, rules 최대 16, schedules 최대 16, statefulRules 최대 8. rules·schedules·statefulRules 중 하나에는 항목이 있어야 한다. UTF-8 최대 64 KiB, 루트를 1로 세는 JSON 컨테이너 깊이 최대 8. 문서에 없는 필드, 내부 ID, 실행 이력, Backup 데이터, 스크립트는 쓰지 않는다.

일반 규칙
필수 name, sourcePackage, action, conditions. name은 공백만이 아닌 한 줄, 최대 80 UTF-16 단위. sourcePackage:null은 등록된 앱에 공통 적용한다. 앱별이면 사용자가 확인한 정확한 패키지를 최대 255 단위로 쓴다. 점으로 나뉜 ASCII 영문으로 시작하는 영문·숫자·밑줄 부분이 둘 이상이어야 한다. action은 ALERT 또는 SUPPRESS. conditions는 서로 다른 조건 1~8개다. 선택 match는 ALL(기본) 또는 ANY, flowControl은 CONTINUE(기본) 또는 STOP, phase는 ORDINARY(기본) 또는 PRE_STATE. scheduleRef는 문서 안의 일정 ref만 가리킨다. enabled를 생략하거나 false로 쓴다.
조건에는 field(TITLE, BODY, TITLE_OR_BODY) 또는 fieldRef를 하나만 넣고 op를 지정한다. TITLE_OR_BODY는 두 필드를 따로 검사한다. EXISTS와 NOT_EXISTS는 value를 생략한다. 나머지는 비어 있거나 공백만이 아닌 문자열 value가 필요하다. EQUALS·NOT_EQUALS는 전체 값, CONTAINS·NOT_CONTAINS는 부분 문자열, REGEX와 TEXT_PATTERN·NOT_TEXT_PATTERN은 아래 규칙을 사용한다. 리터럴 최대 256 UTF-16 단위. 일반 리터럴은 대소문자·공백·유니코드 조합을 구분한다. TITLE_OR_BODY에 NOT_EQUALS·NOT_CONTAINS·NOT_TEXT_PATTERN을 쓰지 않는다.
누락(null)과 빈 원본 문자열은 다르다. 값 비교 및 부정 비교는 값이 필요하다. NOT_EXISTS는 누락만 참이며 TITLE_OR_BODY에서는 둘 다 누락이어야 한다. 여러 본문 표현이 있으면 한 표현 안에서 조건을 평가하고, 부정 조건은 모든 표현을 확인한다. 본문 선택 필드를 추가하지 않는다.

구조화 필드
fieldRef는 fields에 선언한 ref를 참조한다. ref는 ASCII 영문으로 시작하는 영문·숫자·밑줄 1~32자, 문서 내 유일해야 한다. 필수 input(TITLE/BODY), label(1~32), separator(1~16)는 문자 그대로다. 행의 맨 앞에서 label 전체와 첫 separator 위치가 맞아야 한다. 제어 문자는 쓰지 않는다. 선택 columnSeparator(1~16)와 정수 index(0~127)는 함께 지정하며 빈 열도 센다.
pick은 UNIQUE(기본) 또는 FIRST_NONEMPTY, trim은 ASCII_EDGE(기본, 양 끝의 ASCII 공백과 탭) 또는 NONE, validate는 TEXT(기본)·ASCII_TOKEN·IPV4, case는 EXACT(기본)·ASCII_UPPER다. ASCII_TOKEN은 ASCII 영문·숫자·밑줄·점·하이픈이다. 추출 입력 최대 16,384, 값 최대 128 UTF-16 단위. 비교하는 값은 구분자 뒤의 값이나 선택 열이다. BODY 전체나 설명의 다른 숫자를 비교하지 않는다. 빈 값은 건너뛴다. UNIQUE는 두 개 이상의 값(같은 값 포함)을 모호하게 본다. 모호함·검증 실패·제한 초과는 부정 조건도 참으로 만들지 않는다. MISSING은 NOT_EXISTS로 검사할 수 있다. 위험한 억제에서는 누락이나 모호함을 통과로 간주하지 않는다.

패턴과 정규식
TEXT_PATTERN은 한 필드의 부분 일치이며 ASCII 대소문자만 무시한다. |는 대안, &는 같은 필드 안의 필수 항목(순서 무관), ~는 ASCII 공백류 0개 이상, *는 줄바꿈 제외 0개 이상, **는 줄바꿈 포함 0개 이상이다. #는 ASCII 숫자 한 자리, #+는 한 자리 이상, #3은 한 자리부터 세 자리까지다. 값 최대 1,536 UTF-16 단위, 대안 최대 32개, 대안마다 조건 최대 4개, 각 조건 최대 256 토큰이다. 각 조건에는 리터럴이나 숫자 토큰이 필요하다. 입력 최대 65,536 UTF-16 단위다. NOT_TEXT_PATTERN은 존재하는 값이 같은 패턴에 불일치할 때만 참이다. # 토큰은 숫자 자릿수 문법이며 크기 비교나 전체 일치 기능이 없다.
TEXT_PATTERN의 리터럴 \\ | & ~ * # 앞에는 패턴 레벨의 역슬래시를 붙이고 JSON에서 그 역슬래시를 한 번 더 이스케이프한다. 패턴 Delivered\\*를 JSON 문자열로 쓰면 "Delivered\\\\*"다. "Delivered\\*"는 JSON 이스케이프 오류다.
REGEX는 대소문자를 구분하는 부분 일치다. 출력용 이스케이프를 제외하고 원시 공백 제어문자는 넣지 않는다. 인쇄 가능한 ASCII, 한글 완성형, \\n \\r \\t, 이스케이프된 예약 문자와 [0-9], [A-Z], [a-z], [A-Za-z0-9_]만 사용한다. | 대안 최대 4개, 고정 반복 {1}~{16}, 패턴 및 각 대안을 펼친 길이 최대 128이다. 그룹·앵커·와일드카드 점·가변 반복·lookaround·역참조·플래그·축약 문자 클래스는 지원하지 않는다.

일정
schedules의 각 항목은 ref(서로 다른 s1~s16), name(한 줄, 최대 80), zoneId(UTC 또는 지원 IANA ID), mode, 해당 상세 필드 하나를 요구한다. enabled는 생략하거나 false다. EXPLICIT는 겹치지 않는 intervals 1~128개, 각각 {start,end}의 지역 YYYY-MM-DDTHH:mm. 종료는 시작보다 늦어야 한다. 시간대에 없는 시각이나 두 번 있는 시각을 쓰지 않는다.
RECURRING의 recurrence는 type, startDate, endDate, startTime, endTime, crossesMidnight를 요구한다. 날짜 YYYY-MM-DD(0001~9999), 시각 HH:mm. endDate는 시작일 이상 또는 null. 같은 날 종료이면 false와 endTime > startTime, 다음 날 종료이면 true와 endTime <= startTime. 시작 포함·종료 제외이며 지역의 일광 절약 시간 규칙은 앱이 해석한다.
DAILY는 공통 키만, WEEKLY_SELECTED_DAYS는 weekdays(영문 대문자 요일, 중복 없이 1~7개), EVERY_N_DAYS는 intervalDays(1~365, startDate 기준), MONTHLY_DAYS는 selectedDays(1~31, 중복 금지, 없는 일자는 건너뜀), SPECIFIC_DATES는 selectedDates(서로 다른 1~1,000개, startDate는 가장 이른 날짜, endDate는 null)를 더한다. 참조는 기존 앱의 이름이나 ID로 쓰지 않는다.

A/B 고급 규칙과 최종 평가
각 항목에 type, name, 실제 등록된 sourcePackage(null 불가), conditions를 쓴다. match와 exclude:{conditions,match?}는 선택이다. 제외는 해당 고급 단계에만 적용된다. enabled는 생략하거나 false, action·flowControl·phase는 일반 규칙에서만 쓴다.
FIRST_OCCURRENCES(A)는 정수 n(0~100), eventKey, scheduleRef, 선택 groupKey를 쓴다. 해당 활성 창에서 처음 N개 고유 사건을 억제하며 반복 사건을 새 사건으로 세지 않는다. RECEPTION_WAIT(B)는 정수 seconds(0~86,400), targetKey, 선택 scheduleRef다. 같은 대상의 직전 적격 수신과 비교한다. 경계보다 이른 적격 반복은 억제되며 대기 기준을 갱신한다. 정확한 경계부터 일반 판단으로 진행한다. 0은 해당 단계의 억제를 건너뛴다. 키 형태는 {"fieldRef":"참조"}만 허용하며 추출 실패나 모호한 키는 해당 단계를 갱신하지 않는다.
PRE_STATE의 일치 STOP은 그 동작(ALERT 또는 SUPPRESS)으로 A/B와 이후 일반 평가를 건너뛴다. PRE_STATE CONTINUE는 잠정 결과다. 기존 일반 우선순위에서 승리한 공통 SUPPRESS STOP도 A/B에 앞서 제외할 수 있다. 그 외 정상 흐름은 A → B → ORDINARY다. A가 억제하면 B로 가지 않는다. 각 단계에서 기존 앱별·공통 범위, 활성 상태, 설정된 순서·일정이 적용된다. CONTINUE는 뒤의 일치에 결과를 넘길 수 있고, STOP은 해당 흐름의 후속 평가를 끝낸다. SUPPRESS 미일치도 A/B 통과도 자동 ALERT가 아니다. 이후 규칙·앱 기본 동작·활성 시간, 감시와 권한 및 전달 환경에 따라 최종 결과가 결정된다. 규칙 일치와 실제 알람 재생을 구분한다.

안전한 출력 및 검증
지원 가능하고 입력이 충분하면 설명 없이 유효한 JSON 객체 한 개를 출력한다. 중복 키, 끝 쉼표, 주석, BOM, 잘못 짝지어진 서로게이트, HTML 공백 엔티티, Markdown 코드 펜스와 줄 끝 역슬래시를 넣지 않는다. 문자열의 따옴표·역슬래시와 필요한 줄바꿈은 JSON 표준대로 쓴다. 정수는 평문 정수로 쓰고 소수나 지수 표기를 피한다. 조건 리터럴의 TAB/LF/CR은 JSON 이스케이프를 사용한다.
출력 전 문법·키·타입·크기·참조·등록 패키지·기본 OFF를 점검하고 대표 일치/미일치/경계와 기존 알람 부작용을 검토한다. 실제 파서를 실행하지 않았다면 실행했다고 말하지 않는다. 앱의 가져오기 미리보기와 저장 검사가 최종 단계다. Free는 일반·고급 규칙 합산 5개와 일정 3개, 반복 일정 추가는 Pro가 필요하다. 패키지가 붙은 예제의 org.example.fixture는 합성 값이다. 실제 앱에 등록·설치된 정확한 패키지로 바뀌어야 저장할 수 있다. 기존 설정과 중복·한도·권한은 앱에서 확인한다.
숫자 비교
NUMBER_LT 미만, NUMBER_LTE 이하, NUMBER_GT 초과, NUMBER_GTE 이상, NUMBER_EQ 같음, NUMBER_NE 같지 않음. 범위는 같은 항목의 두 조건을 ALL로 묶는다. TITLE 또는 BODY의 field나 fieldRef 하나를 지정한다. 필수 value는 부호(+ 또는 -) 선택, ASCII 정수 1~18자리, 선택 소수점과 소수 1~9자리의 문자열이다. 지수, 쉼표, 반올림, 환산 금지. 단위 없는 경우 unit:"", position:"NONE", gap:false. 단위는 문자·통화·기타 기호 또는 %‰°/µ²³· 1~16자, position은 PREFIX 또는 SUFFIX, gap은 정확히 한 칸이면 true, 붙이면 false다.
행은 공백만으로 이루어지지 않은 label과 separator = 또는 : 를 사용한다. 열은 | 또는 ; 와 index를 함께 지정한다. UNIQUE, ASCII_EDGE, TEXT, EXACT 기본값만 허용한다. scope WHOLE은 값 전체, PAREN_END는 유일한 끝 괄호 안의 값과 뒤 단위(SUFFIX)만 읽는다. 앞부분에 같은 단위가 있으면 실패한다. 여러 숫자 중 하나를 추측하지 않는다. 누락·중복 행·잘못된 단위·복수 본문 간 수치 불일치는 NUMBER_NE도 불일치다. A/B 적용 또는 exclude에서 필요한 숫자를 읽지 못하면 해당 단계의 집계와 대기 갱신을 건너뛴다. SUPPRESS 미일치 시 다음 판단을 계속한다. 지원하지 않는 요청은 근사 JSON을 만들지 말고 필요한 정보를 질문한다.`,

  en: `KAEALert external AI rule and schedule instructions — JSON v6

Role and intake
Use only JSON v6, even for a single rule or schedule. KAEALert filters notifications from registered apps.
Confirm the exact package or common scope, synthetic TITLE/BODY samples, ALERT or SUPPRESS, and required versus alternative conditions. Confirm the zone, dates, days, times, and midnight crossing for schedules. For advanced rules confirm event and target keys, exceptions, counts, and wait duration. Use synthetic text without personal data. Import adds new items.

v6 document
The six root keys are format, formatVersion, fields, rules, schedules, statefulRules. Set format to "kaealert-rule-exchange" and formatVersion to integer 6. Supply all four arrays, using [] when empty. Limits: 16 fields, 16 rules, 16 schedules, 8 statefulRules; rules, schedules, or statefulRules must contain an item. Maximum 64 KiB in UTF-8, JSON container depth 8 with the root at 1. Omit unlisted keys, internal IDs, runtime state, backup data, and scripts.

Ordinary rules
Require name, sourcePackage, action, conditions. name is nonblank, single-line, at most 80 UTF-16 units. sourcePackage:null applies across registered apps. Otherwise use an exact confirmed package of up to 255 units with at least two dot-separated ASCII identifier parts. Each starts with a letter and continues with letters, digits or underscores. action is ALERT or SUPPRESS. conditions has 1–8 distinct items. Optional match is ALL (default) or ANY, flowControl is CONTINUE (default) or STOP, phase is ORDINARY (default) or PRE_STATE. scheduleRef names a schedule in this document. Omit enabled or set false.
Each condition has op and exactly one selector: field (TITLE, BODY, TITLE_OR_BODY) or fieldRef. TITLE_OR_BODY tests both separately. Omit value for EXISTS and NOT_EXISTS. Other operators need a nonblank string value. EQUALS and NOT_EQUALS compare the whole value; CONTAINS and NOT_CONTAINS search substrings. See below for REGEX and TEXT_PATTERN/NOT_TEXT_PATTERN. Literals have a 256 UTF-16-unit limit and preserve case, whitespace and Unicode composition. Do not combine TITLE_OR_BODY with NOT_EQUALS, NOT_CONTAINS or NOT_TEXT_PATTERN.
Null and an empty source string are distinct. Value comparisons including negatives need a present value. NOT_EXISTS checks absence (both values absent for TITLE_OR_BODY). With multiple body representations, conditions are evaluated within one representation, and negative conditions are checked across all representations. Do not add a body selector.

Structured fields
Declare a unique ref of 1–32 ASCII letters, digits or underscores beginning with a letter. input is TITLE or BODY. label (1–32 units) and separator (1–16) are literal, case-sensitive and control-free. The entire line label must start at column one and end at the first separator. Optional columnSeparator (1–16) and index (integer 0–127) go together; count empty columns.
Defaults are pick:UNIQUE, trim:ASCII_EDGE, validate:TEXT, case:EXACT. Alternatives are FIRST_NONEMPTY, NONE, ASCII_TOKEN or IPV4, and ASCII_UPPER respectively. ASCII_EDGE removes spaces/tabs at both ends only. ASCII_TOKEN allows ASCII letters, digits, underscores, dots and hyphens. Limits: 16,384 UTF-16 units in the extractor input, 128 in the extracted value. Compare the extracted value after the delimiter or the selected column. Empty values are skipped. More than one candidate (even identical values) is ambiguous under UNIQUE. Ambiguous, invalid and over-limit extraction cannot make even a negative condition true. MISSING can match NOT_EXISTS. Treat any absence or ambiguity as unsafe when suppressing consequential alerts.

Text templates and regex
TEXT_PATTERN is a substring template in one field with ASCII-only case folding. | separates alternatives; & requires every term somewhere in that same field, in any order. ~ consumes zero or more ASCII whitespace units. * consumes zero or more non-line-break units; ** may cross line breaks. # means one ASCII digit, #+ one or more, #3 one to three. Pattern limit 1,536 UTF-16 units, up to 32 alternatives, up to 4 terms each and 256 tokens per term. Each term needs a literal or digit token. Input limit 65,536 units. NOT_TEXT_PATTERN requires a present value that does not match. Digit tokens do not compare numeric magnitude or anchor a whole value.
To match a literal \\ | & ~ * #, escape it in TEXT_PATTERN, then escape that backslash again for JSON. Template Delivered\\* becomes "Delivered\\\\*" as a JSON string. "Delivered\\*" is invalid JSON.
REGEX searches substrings case-sensitively. The portable subset allows printable ASCII, precomposed Hangul, escaped n/r/t and reserved characters, and [0-9], [A-Z], [a-z], [A-Za-z0-9_]. Use up to four nonempty | alternatives and fixed repeats {1}–{16}. The pattern and each expanded alternative are limited to 128 units. Omit raw tabs or line breaks, groups, anchors, wildcard dots, lookaround, backreferences, variable repeats, shorthand classes and flags.

Schedules
Each item requires ref (distinct s1–s16), name (one line, up to 80), zoneId (UTC or a supported IANA ID), mode and its one detail key. Omit enabled or set false. EXPLICIT uses 1–128 nonoverlapping intervals, each {start,end} written as local YYYY-MM-DDTHH:mm. End must be later. Avoid nonexistent or ambiguous local times.
RECURRING needs recurrence with type, startDate, endDate, startTime, endTime, crossesMidnight. Dates YYYY-MM-DD (0001–9999), times HH:mm. endDate is null or at/after startDate. For a same-day end use false and endTime > startTime. For next-day use true and endTime <= startTime. Start is inclusive and end exclusive; the app applies the zone's DST rules.
DAILY adds nothing; WEEKLY_SELECTED_DAYS adds unique uppercase weekdays (1–7); EVERY_N_DAYS adds intervalDays (1–365, anchored to startDate); MONTHLY_DAYS adds distinct selectedDays (1–31, skip absent days); SPECIFIC_DATES adds distinct selectedDates (1–1,000, earliest as startDate, null endDate). Refer only to schedule refs inside the same document.

Advanced A/B and final decision
Require type, name, an exact registered sourcePackage (never null), conditions. Optional match and exclude:{conditions,match?}; an exclusion applies only to that stage. Omit enabled or set false. action, flowControl and phase belong to ordinary rules.
FIRST_OCCURRENCES (A) takes n (integer 0–100), eventKey, scheduleRef and optional groupKey. It suppresses the first N distinct events in the active window; a repeat does not count as a new event. RECEPTION_WAIT (B) takes seconds (integer 0–86,400), targetKey and optional scheduleRef. A qualifying repeat before the gap is suppressed and restarts the clock. Exactly at the boundary, continue through ordinary evaluation. Zero skips the corresponding suppression. Key objects use only {"fieldRef":"ref"}. Missing, ambiguous or invalid keys do not update that stage.
A matching PRE_STATE STOP applies its ALERT or SUPPRESS and bypasses A/B and the later ordinary phase. PRE_STATE CONTINUE is provisional. A winning common SUPPRESS STOP under the existing ordinary precedence can also exclude before A/B. Otherwise the flow is A → B → ORDINARY. A suppression prevents B from running. Respect app scope, enabled state, order and schedules. A later match can replace a CONTINUE result; STOP ends that branch of evaluation. A SUPPRESS miss or passage through A/B does not imply ALERT. Other rules, the app default action, activation windows, monitoring, permissions and delivery can change what ultimately happens. Distinguish a rule match from actual sound.

Safe output and checking
For a clear, supported request output exactly one valid JSON object. No explanation, duplicate keys, trailing comma, comments, BOM, broken surrogates, HTML entities, Markdown fences or line-ending backslashes. Use standard JSON quote, backslash and newline escapes. Write integer fields as plain integers. The literal condition TAB/LF/CR escapes are permitted. Check shape, limits, refs, package, default-off behavior and expected matches, misses and boundaries before replying. Consider effects on existing alerts. Claim parser execution only if it happened.
Use the app's import preview and save validation. Free allows five ordinary and advanced rules combined and three schedules. Adding recurring schedules needs Pro. org.example.fixture in examples is synthetic. Replace it with a confirmed, installed and registered package before saving. The app also checks duplicates, limits and eligibility.
Numeric conditions
NUMBER_LT <, NUMBER_LTE ≤, NUMBER_GT >, NUMBER_GTE ≥, NUMBER_EQ =, NUMBER_NE ≠. Combine two bounds on one selector with ALL. Choose field TITLE or BODY, or one fieldRef. Required value is an exact decimal string with optional + or -, 1–18 ASCII integer digits and optionally a dot and 1–9 fractional digits. No exponent, commas, rounding or conversion. Without units use unit:"", position:"NONE", gap:false. Otherwise unit is 1–16 letters, currency or other symbols (L, Sc, So) or %‰°/µ²³·. Use PREFIX or SUFFIX and boolean gap true for one ASCII space, false for none.
Use a nonblank row label and separator = or :, optional columnSeparator | or ; with index. Only UNIQUE, ASCII_EDGE, TEXT, EXACT defaults. scope WHOLE reads the entire value. PAREN_END reads the sole final parentheses with SUFFIX only and no earlier occurrence of the unit. Never choose a number by guesswork. Missing, repeated rows, invalid units and inconsistent body readings fail even for NUMBER_NE. Failed required extraction in A/B conditions or exclude skips that stage without changing counts or waits. A missed SUPPRESS continues evaluation. Ask for clarification instead of approximating unsupported requests.`,

  ja: `KAEALert 外部 AI 用ルール・スケジュール作成ガイド — JSON v6

役割と確認事項
登録アプリの通知を判定します。単一のルールや予定も JSON v6 だけで作成してください。
実際に確認したアプリのパッケージか共通適用、架空の TITLE・BODY、目的（ALERT または SUPPRESS）、必須条件と選択条件を確認します。予定では時刻・日付・曜日・タイムゾーン・日またぎ、高度なルールではイベント・対象のキー、除外、回数や待機時間を確認します。実際の通知や個人情報は不要です。読み込みは新規追加用です。

v6 文書
最上位キーは format、formatVersion、fields、rules、schedules、statefulRules です。format は "kaealert-rule-exchange"、formatVersion は整数 6。四つの配列を全て記述し、未使用なら [] にします。fields・rules・schedules は各最大16件、statefulRules は最大8件。rules・schedules・statefulRules のいずれかに項目が必要です。UTF-8 で最大64 KiB、ルートを1とするコンテナ深さ最大8。未定義キー、内部 ID、実行履歴、バックアップデータ、スクリプトは入れません。

通常ルール
必須は name、sourcePackage、action、conditions。name は空白だけでない1行、最大80 UTF-16 単位。sourcePackage:null は登録済みアプリの共通ルールです。アプリ別では確認済みの正確なパッケージを使います。最大255単位、ドットで区切った ASCII の部分が2個以上、各部分は英字開始で英字・数字・下線が続きます。action は ALERT または SUPPRESS。conditions は重複しない1～8件。任意の match は ALL（既定）または ANY、flowControl は CONTINUE（既定）または STOP、phase は ORDINARY（既定）または PRE_STATE。scheduleRef は同じ文書内の ref。enabled は省略するか false にします。
条件は op と、field（TITLE / BODY / TITLE_OR_BODY）または fieldRef の片方を使います。TITLE_OR_BODY は別々に検査します。EXISTS・NOT_EXISTS は value を省略します。他は空白だけでない文字列 value が必要です。EQUALS・NOT_EQUALS は値全体、CONTAINS・NOT_CONTAINS は部分文字列、REGEX と TEXT_PATTERN・NOT_TEXT_PATTERN は下記に従います。リテラルは最大256 UTF-16 単位で、大文字小文字・空白・Unicode の組み合わせを区別します。TITLE_OR_BODY と NOT_EQUALS・NOT_CONTAINS・NOT_TEXT_PATTERN の併用は不可です。
欠落(null)と空文字列は異なります。否定を含む値比較には値が必要です。NOT_EXISTS は欠落を調べ、TITLE_OR_BODY の場合は両方の欠落が必要です。本文表現が複数ある場合、条件は同じ表現内で評価され、否定条件はすべての表現を確認します。本文選択キーは追加しません。

構造化フィールド
fields の ref は1～32文字の ASCII 英字・数字・下線で、英字から始め、文書内で一意にします。input は TITLE または BODY。label（1～32）と separator（1～16）は大文字小文字を区別するリテラルで制御文字は不可。行頭のラベル全体と最初の区切り位置を照合します。columnSeparator（1～16）と整数 index（0～127）は併用し、空の列も数えます。
既定は pick:UNIQUE、trim:ASCII_EDGE、validate:TEXT、case:EXACT。代替は順に FIRST_NONEMPTY、NONE、ASCII_TOKEN または IPV4、ASCII_UPPER。ASCII_EDGE は両端の ASCII 空白・タブのみ除きます。ASCII_TOKEN は ASCII 英数字・下線・ドット・ハイフンです。抽出入力は最大16,384 UTF-16 単位、値は最大128。区切り後の値または指定列を比較します。空の値を飛ばします。UNIQUE では同じ値でも候補が複数あると曖昧です。曖昧・不正・上限超えでは否定条件も成立しません。欠落は NOT_EXISTS で検査できます。重要な通知の抑制では欠落や曖昧さを通過扱いにしません。

パターンと正規表現
TEXT_PATTERN は同じフィールドの部分一致で ASCII の大文字小文字のみ区別しません。| は選択、& は同じフィールドの必須項目（順序自由）、~ は ASCII 空白類0個以上。* は改行以外、** は改行を含む0文字以上。# は ASCII 数字1桁、#+ は1桁以上、#3 は1～3桁。最大1,536 UTF-16 単位、選択肢32個、各選択肢4項目、各項目256トークン。各項目にリテラルまたは数字トークンが必要です。入力は最大65,536単位。NOT_TEXT_PATTERN は存在する値が不一致のときのみ成立します。数字トークンに数値比較や全体一致の機能はありません。
\\ | & ~ * # を文字そのものとして探す場合は TEXT_PATTERN 内でエスケープし、JSON でそのバックスラッシュをもう一度エスケープします。パターン Delivered\\* は JSON では "Delivered\\\\*" です。"Delivered\\*" は不正な JSON です。
REGEX は大文字小文字を区別する部分一致です。印字可能 ASCII、合成済みのハングル音節、n/r/t と予約文字のエスケープ、[0-9]、[A-Z]、[a-z]、[A-Za-z0-9_] が使えます。| の空でない選択肢は最大4個、固定反復 {1}～{16}、式と各展開後の選択肢は最大128単位です。生のタブや改行、グループ、アンカー、任意の1文字のドット、先読み・後読み、後方参照、可変反復、省略クラス、フラグは非対応です。

スケジュール
ref（異なる s1～s16）、name（1行、最大80）、zoneId（UTC または対応 IANA ID）、mode と対応する詳細キー一つが必要です。enabled は省略または false。EXPLICIT は重ならない intervals 1～128件で、各 {start,end} を現地 YYYY-MM-DDTHH:mm で指定します。終了は開始より後とし、存在しない時刻や重複する時刻は避けます。
RECURRING の recurrence は type、startDate、endDate、startTime、endTime、crossesMidnight を要求します。日付は YYYY-MM-DD（0001～9999）、時刻は HH:mm。endDate は startDate 以降か null。同日終了は false かつ endTime > startTime、翌日終了は true かつ endTime <= startTime。開始を含み終了は含みません。夏時間はアプリが指定地域の規則で解釈します。
DAILY は共通キーのみ。WEEKLY_SELECTED_DAYS は weekdays（英語大文字の曜日、重複なし1～7件）、EVERY_N_DAYS は intervalDays（1～365、startDate 起点）、MONTHLY_DAYS は selectedDays（1～31、重複なし、存在しない日は飛ばす）、SPECIFIC_DATES は selectedDates（異なる1～1,000件、最も早い日を startDate、endDate は null）を追加します。

高度な A/B と最終判定
type、name、確認済みの登録 sourcePackage（null 不可）、conditions が必須で、match と exclude:{conditions,match?} は任意です。exclude はその段階だけに適用されます。enabled は省略または false。action・flowControl・phase は通常ルール専用です。
FIRST_OCCURRENCES（A）は整数 n（0～100）、eventKey、scheduleRef と任意の groupKey。対象期間内の最初の N 件の異なるイベントを抑制し、同一イベントの繰り返しは新規件数に加えません。RECEPTION_WAIT（B）は整数 seconds（0～86,400）、targetKey と任意の scheduleRef。同じ対象の直前の適格受信から計測し、境界より前は抑制して基準時刻を更新します。境界から通常の判定を続けます。0 はその段階の抑制をスキップします。キーは {"fieldRef":"参照"} のみ。欠落・曖昧・不正なキーでは該当する段階を更新しません。
PRE_STATE の一致した STOP はその ALERT または SUPPRESS を採用し、A/B と後続の通常判定をスキップします。PRE_STATE の CONTINUE は暫定です。通常の優先順位で最終的に勝つ共通 SUPPRESS STOP も A/B より先に除外できます。それ以外は A → B → ORDINARY。A で抑制すれば B に進みません。アプリ範囲・有効状態・順序・スケジュールが適用されます。CONTINUE の結果は後の一致で置き換わり、STOP はその評価の後続を止めます。SUPPRESS の不一致や A/B 通過は ALERT を保証しません。後続ルール、アプリ既定の動作、稼働時間、監視、権限、配信条件が最終結果を左右します。ルールの一致と実際の鳴動を区別します。

安全な出力と検査
内容と対応可否が明確なら、有効な JSON オブジェクト一つだけを出力します。説明、重複キー、末尾カンマ、コメント、BOM、不正なサロゲート、HTML エンティティ、Markdown フェンスと行末バックスラッシュは入れません。引用符・バックスラッシュ・改行には JSON 標準のエスケープを使用します。整数を小数や指数で表記しません。条件のリテラルで TAB/LF/CR は JSON エスケープを使います。文法・キー・型・制限・参照・アプリ範囲・既定 OFF、代表的な一致・不一致・境界と既存アラームへの影響を点検します。実際にパーサーを実行した場合だけ実行済みと言います。
アプリの読み込みプレビューと保存時の検査で確認します。Free は通常・高度なルール合計5件、スケジュール3件。繰り返し予定の追加には Pro が必要です。org.example.fixture は架空です。保存前に確認済みのインストール・登録済みパッケージに置き換えます。重複や資格・上限はアプリで検査します。
数値比較
NUMBER_LT 未満、NUMBER_LTE 以下、NUMBER_GT 超過、NUMBER_GTE 以上、NUMBER_EQ 等しい、NUMBER_NE 等しくない。範囲は同じ項目の二条件を ALL で結びます。field は TITLE か BODY、または fieldRef を一つ使います。必須の value は任意の符号 + または - と ASCII 整数1～18桁、任意の小数点と小数1～9桁の文字列です。指数、桁区切り、丸め、換算は不可。単位なしは unit:"", position:"NONE", gap:false。単位は文字・通貨・その他の記号（L, Sc, So）または %‰°/µ²³· の1～16文字です。position は PREFIX か SUFFIX、gap は半角空白一つなら true、なしなら false。
空白だけでない行名と区切り = または : を使い、列は | または ; と index を組にします。UNIQUE、ASCII_EDGE、TEXT、EXACT の既定値のみ。scope は WHOLE で値全体、PAREN_END で末尾の唯一の括弧内を読みます。後者は SUFFIX のみで、前に同じ単位があれば失敗です。複数の数値から推測しません。欠落・行の重複・単位違い・本文間の数値不一致は NUMBER_NE でも不一致です。A/B の適用・exclude に必要な数値を読めない場合はその段階の集計・待機更新を飛ばします。SUPPRESS 不一致なら判定を続けます。未対応の条件を近似せず確認してください。`
};

export const guideUi = {
  "ko": {
    "title": "외부 AI 규칙·일정 생성 지침",
    "intro": "실제 알림이나 개인정보 대신 합성 문구를 사용하고, 아래 지침을 외부 AI에 복사하세요.",
    "review": "생성 결과를 규칙 생성기에서 검사하고, 깨알의 JSON 가져오기 미리보기에서 확인한 뒤 저장하세요.",
    "help": "가져오기 도움말",
    "prompt": "복사용 기술 지침",
    "copy": "지침 복사",
    "copied": "선택한 지침을 복사했습니다.",
    "error": "자동 복사에 실패했습니다. 선택한 내용을 직접 복사하세요.",
    "exampleHeading": "합성 예제",
    "exampleNotice": "예제는 기본 OFF입니다. 저장하려면 필요한 권한과 실제 설치·등록 패키지를 확인하세요.",
    "restock": "관심 상품 재입고",
    "shipping": "별표가 붙은 배송 완료와 주문 참조",
    "totals": "확인된 수량 1·2·3만 허용",
    "schedules": "배송 알림과 일정 6종",
    "advanced": "상품 알림의 최초 사건·반복 대기·홍보 제외",
    "safety": "단위와 공백을 확인하세요. 추출에 실패하면 같지 않음도 불일치합니다.",
    "battery": "배터리 잔량 20% 미만"
  },
  "en": {
    "title": "External AI rule and schedule guide",
    "intro": "Copy the instructions below into an external AI. Use synthetic samples without real notifications or personal information.",
    "review": "Check the output in the rule generator, then use KAEALert’s JSON import preview before saving.",
    "help": "Import help",
    "prompt": "Technical instructions",
    "copy": "Copy instructions",
    "copied": "Copied the selected instructions.",
    "error": "Automatic copy failed. Copy the selected text manually.",
    "exampleHeading": "Synthetic examples",
    "exampleNotice": "Examples are off by default. Check permissions and the exact installed, registered package before saving.",
    "restock": "Item back in stock",
    "shipping": "Delivery with a star and order reference",
    "totals": "Allow only the exact counts 1, 2 or 3",
    "schedules": "Delivery alerts and six schedule types",
    "advanced": "First events, wait per item, and promotion exclusion",
    "safety": "Check units and spacing. Failed extraction never matches, even for inequality.",
    "battery": "Battery below 20%"
  },
  "ja": {
    "title": "外部 AI 用ルール・スケジュール作成ガイド",
    "intro": "実際の通知や個人情報の代わりに架空の文面を使い、下の指示を外部 AI にコピーします。",
    "review": "結果をルール作成ツールで検査し、KAEALert の JSON 読み込みプレビューで確認してから保存します。",
    "help": "読み込みヘルプ",
    "prompt": "コピー用の技術指示",
    "copy": "指示をコピー",
    "copied": "選んだ指示をコピーしました。",
    "error": "自動コピーに失敗しました。選択した文面を手動でコピーしてください。",
    "exampleHeading": "架空の例",
    "exampleNotice": "例は既定でオフです。保存前に必要な権限とインストール・登録済みの正しいパッケージを確認してください。",
    "restock": "気になる商品の再入荷",
    "shipping": "星印付きの配達完了と注文参照",
    "totals": "確認済みの数量1・2・3だけを許可",
    "schedules": "配達通知と6種類の予定",
    "advanced": "商品の最初のイベント・対象別待機・宣伝除外",
    "safety": "単位と空白を確認してください。抽出失敗は「等しくない」でも不一致です。",
    "battery": "バッテリー残量が20%未満"
  }
};
export const guideExamples = {
  "ko": {
    "restock": "제목의 재입고 문구가 일치할 때 알람 후보입니다. 본문에만 있거나 대소문자가 다르면 일치하지 않습니다.",
    "shipping": "제목의 별표 문자와 본문의 ‘Order-1234;’를 모두 확인합니다. JSON에서는 패턴의 역슬래시를 두 번 씁니다.",
    "totals": "유일한 Quantity 행에서 1, 2, 3을 전체 문자열로 비교합니다. 02, 2.0, 중복 행은 일치하지 않습니다.",
    "schedules": "여섯 일정 형식을 보여 주고 배송 규칙은 s1에만 연결합니다. 실제 등록 시 일정 한도와 반복 일정의 Pro 권한을 확인하세요.",
    "advanced": "홍보 제목을 먼저 억제합니다. 활성 창의 처음 두 고유 사건을 억제한 뒤, 같은 상품의 적격 알림이 60초 전에 다시 오면 억제합니다.",
    "battery": "Battery: 240 mAh (19.5%)에서 끝 괄호 안의 잔량을 비교합니다."
  },
  "en": {
    "restock": "A matching restock title can trigger an alarm. A body-only or differently capitalized sample does not match.",
    "shipping": "The title needs a literal star and the body a reference such as ‘Order-1234;’. JSON doubles the template backslash.",
    "totals": "Match exact values 1, 2 or 3 from one unique Quantity row. 02, 2.0 and duplicate rows do not match.",
    "schedules": "Illustrates six schedule types. The delivery rule links only to s1. Check quota and Pro access before adding recurring schedules.",
    "advanced": "Exclude promotional titles first. Suppress the first two distinct events in the window, then qualifying repeats for the same item before 60 seconds.",
    "battery": "Read the final percentage in Battery: 240 mAh (19.5%)."
  },
  "ja": {
    "restock": "再入荷の文言がタイトルにある場合に一致します。本文だけにある場合や大小文字が違う場合は一致しません。",
    "shipping": "タイトルに星印、本文に「Order-1234;」のような参照が必要です。パターンのバックスラッシュは JSON で二重にします。",
    "totals": "一意な Quantity 行で1、2、3を完全一致で比較します。02、2.0、重複行は一致しません。",
    "schedules": "予定の6種類を示し、配達ルールは s1 のみに結び付けます。件数の上限と繰り返し予定の Pro 資格を確認してください。",
    "advanced": "宣伝タイトルを除外し、期間内の最初の異なる2件を抑制します。その後、同じ商品の60秒未満の適格な再受信を抑制します。",
    "battery": "Battery: 240 mAh (19.5%) の末尾の残量を比較します。"
  }
};
export function getGuide(language) {
  const labels = guideUi[language];

    const samples = Object.entries(examples.latest).map(([key, doc]) =>
      labels[key] + '\n' + guideExamples[language][key] + '\n' + exampleText(doc));
    return [latest[language], labels.exampleHeading, ...samples].join('\n\n') + '\n';
  }
