import { examples, exampleText } from './ai-examples.mjs';

const latest = {
  ko: `깨알(KAEALert) 외부 AI 규칙·일정 생성 지침 — JSON v4

역할과 확인
깨알은 등록된 앱의 알림을 제목·본문·일정으로 평가하는 범용 필터·알람 앱이다. 이 지침은 v4 가져오기를 지원하는 설치본에 적용한다. 일반 규칙 하나에 기본 조건만 필요하고 사용자가 단일 규칙 호환 형식을 원하면 별도의 v1 지침을 선택한다. 호환 버전을 추측하거나 한 응답에 섞지 않는다.
정확한 앱 패키지 또는 공통 적용, 합성 TITLE·BODY 샘플, 원하는 결과(ALERT/SUPPRESS), 필수·선택 조건을 확인한다. 일정에는 시간대·날짜·요일·시각과 자정 경계를, 고급 규칙에는 고유 사건·대상·제외·횟수 또는 대기 간격을 확인한다. 실제 알림이나 개인정보를 요청하지 않는다. 가져오기는 새 항목 추가용이다.

v4 문서
최상위 키는 format, formatVersion, fields, rules, schedules, statefulRules 여섯 개다. format은 "kaealert-rule-exchange", formatVersion은 정수 4다. 네 배열을 모두 넣고 비어 있는 배열은 []로 쓴다. fields 최대 16, rules 최대 16, schedules 최대 16, statefulRules 최대 8. rules·schedules·statefulRules 중 하나에는 항목이 있어야 한다. UTF-8 최대 64 KiB, 루트를 1로 세는 JSON 컨테이너 깊이 최대 8. 문서에 없는 필드, 내부 ID, 실행 이력, Backup 데이터, 스크립트는 쓰지 않는다.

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
일반 숫자 범위 비교는 지원하지 않는다. 예를 들어 99% 미만만 억제하는 요청에 TEXT_PATTERN·NOT_TEXT_PATTERN이나 제한된 REGEX를 근사 답으로 쓰지 않는다. 부분 일치가 잘못된 문자열이나 다른 숫자를 포함할 수 있다. 입력이 유한하고 정규화된 정확한 문자열 목록으로 확인된 경우에만 EQUALS와 ANY로 그 목록을 표현한다. 불가능하거나 불명확하면 그 이유와 필요한 사실만 설명하고 JSON을 생성하지 않는다.`,

  en: `KAEALert external AI rule and schedule instructions — JSON v4

Role and intake
KAEALert is a general-purpose notification filter and alarm for registered apps. This prompt applies to app versions that import v4. Use the separate v1 guide if the user needs single-rule compatibility and only basic conditions. Confirm support before choosing a version. Use one format per reply.
Confirm the exact package or common scope, synthetic TITLE/BODY samples, ALERT or SUPPRESS, and required versus alternative conditions. Confirm the zone, dates, days, times, and midnight crossing for schedules. For advanced rules confirm event and target keys, exceptions, counts, and wait duration. Use synthetic text without personal data. Import adds new items.

v4 document
The six root keys are format, formatVersion, fields, rules, schedules, statefulRules. Set format to "kaealert-rule-exchange" and formatVersion to integer 4. Supply all four arrays, using [] when empty. Limits: 16 fields, 16 rules, 16 schedules, 8 statefulRules; rules, schedules, or statefulRules must contain an item. Maximum 64 KiB in UTF-8, JSON container depth 8 with the root at 1. Omit unlisted keys, internal IDs, runtime state, backup data, and scripts.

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
General numeric comparisons are unavailable. Do not approximate suppression below 99% with TEXT_PATTERN, NOT_TEXT_PATTERN or portable REGEX. Substring matches can admit malformed values or the wrong number. Where the user has confirmed a finite set of exact normalized strings, use EQUALS with ANY to express that set. If the request is unsupported or underspecified, explain or ask only what's needed and do not emit guessed JSON.`,

  ja: `KAEALert 外部 AI 用ルール・スケジュール作成ガイド — JSON v4

役割と確認事項
KAEALert は登録したアプリの通知をタイトル・本文・スケジュールで判定する汎用フィルター・アラームアプリです。この指示は v4 を読み込めるアプリ向けです。基本条件の単一ルールを互換形式で作る必要がある場合は、別の v1 指示を使います。対応形式を確認し、一つの応答に混在させません。
実際に確認したアプリのパッケージか共通適用、架空の TITLE・BODY、目的（ALERT または SUPPRESS）、必須条件と選択条件を確認します。予定では時刻・日付・曜日・タイムゾーン・日またぎ、高度なルールではイベント・対象のキー、除外、回数や待機時間を確認します。実際の通知や個人情報は不要です。読み込みは新規追加用です。

v4 文書
最上位キーは format、formatVersion、fields、rules、schedules、statefulRules です。format は "kaealert-rule-exchange"、formatVersion は整数 4。四つの配列を全て記述し、未使用なら [] にします。fields・rules・schedules は各最大16件、statefulRules は最大8件。rules・schedules・statefulRules のいずれかに項目が必要です。UTF-8 で最大64 KiB、ルートを1とするコンテナ深さ最大8。未定義キー、内部 ID、実行履歴、バックアップデータ、スクリプトは入れません。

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
一般的な数値比較は非対応です。99% 未満だけ抑制する条件を、部分一致の TEXT_PATTERN・NOT_TEXT_PATTERN や制限付き REGEX で近似しません。不正な値や別の数値が一致し得ます。正規化済みの有限な完全一致文字列を確認できる場合は EQUALS と ANY で列挙できます。表現できない点を説明するか必要な点のみ確認し、推測した JSON は出力しません。`
};

const compatibility = {
  ko: {
    base: `명확하고 지원 가능한 요청에만 JSON 객체 하나를 출력한다. 중복 키·주석·끝 쉼표·HTML 엔티티·코드 펜스·줄 끝 역슬래시를 넣지 않고 표준 JSON 이스케이프를 쓴다. 설치본의 요구 형식, 합성 제목/본문, 확인된 앱 패키지 또는 공통 범위, ALERT/SUPPRESS를 확인한다. 표현할 수 없으면 필요한 것만 질문하고 JSON을 추측하지 않는다. 실제 파서 실행 없이는 검증 완료를 말하지 않는다.

일반 규칙에는 name(한 줄, 공백만 금지, 최대 80 UTF-16 단위), sourcePackage(null이면 공통), action(ALERT 또는 SUPPRESS), conditions(1~8개 고유 조건)가 필수다. match는 ALL(기본) 또는 ANY. 패키지는 ASCII 영문으로 시작하는 영문·숫자·밑줄 부분 2개 이상을 점으로 연결하며 최대 255 단위다. condition은 field/op/value만 쓴다. field는 TITLE, BODY, TITLE_OR_BODY(각각 평가). op는 EQUALS, CONTAINS, NOT_CONTAINS, REGEX. TITLE_OR_BODY에는 NOT_CONTAINS를 쓰지 않는다. 누락은 비교 실패. 일반 리터럴은 대소문자·공백을 구분하며 비어 있지 않은 최대 256 단위 문자열이다. fields, fieldRef, phase 및 TEXT_PATTERN 계열은 호환 형식에서 제외한다.

REGEX는 대소문자를 구분하는 부분 일치로 최대 128단위. 인쇄 가능한 ASCII, 한글 완성형, 이스케이프한 예약 문자 및 TAB/LF/CR, [0-9] [A-Z] [a-z] [A-Za-z0-9_]만 쓴다. 대안 최대 4개, 고정 반복 1~16, 전개한 각 대안 최대 128. 그룹·앵커·임의 점·lookaround·가변 반복·축약 클래스·플래그는 미지원이다. 패턴의 역슬래시는 JSON에서 두 번 쓴다. 숫자 범위를 부분 일치로 근사하지 않는다.

앱의 미리보기와 저장으로 확인한다. 가상 패키지 org.example.fixture는 저장하기 전에 실제 설치·등록 패키지로 바꿔야 한다. 현행 Free는 일반·고급 합산 5개와 일정 3개, 반복 일정 추가는 Pro가 필요하다. 구버전은 설치본의 한도와 권한을 확인한다.`,

    v1: `format:"kaealert-rule-exchange", formatVersion:1, rule만 쓴다. 단일 일반 규칙. scheduleRef·flowControl은 쓰지 않는다. enabled는 기본 false이며 명시적으로 요청할 때만 true로 쓴다. 최대 8 KiB·컨테이너 깊이 4.`,

    v2: `format:"kaealert-rule-exchange", formatVersion:2, 필수 schedule, 선택 rule. schedule.ref와 rule.scheduleRef는 "s1"이다. flowControl은 쓰지 않는다. enabled 기본 false. 최대 64 KiB·깊이 5.`,

    v3: `format:"kaealert-rule-exchange", formatVersion:3, schedules(최대16), rules(16), statefulRules(8) 필수, 최소 한 항목. 최대 64 KiB·깊이 8. 일정 ref s1~s16은 유일하며 문서 내부 일정만 참조한다. enabled는 모두 생략 또는 false. 일반 flowControl은 CONTINUE(기본) 또는 STOP. 과거 업무 전용 v3 키는 거부한다.
고급 규칙 type,name,등록된 sourcePackage(필수, null 불가),conditions, 선택 match와 exclude:{conditions,match?}를 쓴다. FIRST_OCCURRENCES는 n(0~100), eventKey,scheduleRef와 선택 groupKey. RECEPTION_WAIT는 seconds(0~86400), targetKey와 선택 scheduleRef. v3 키는 {"field":"BODY","prefix":"item=","token":"ASCII_TOKEN"}처럼 TITLE/BODY 세미콜론 구분 항목의 단일 리터럴 접두사를 찾는다. prefix는 세미콜론·제어 문자 제외 1~32자. ASCII_ALNUM은 영문·숫자 1~16, ASCII_TOKEN은 영문·숫자·밑줄·점·하이픈 1~128. 누락·중복은 해당 단계를 건너뛴다. 승리한 공통 SUPPRESS STOP → 최초 N개 고유 사건 → 대상별 대기 → 일반 판단. A에서 억제되면 B를 갱신하지 않는다. B의 적격 반복은 기준을 갱신하며 정확한 경계부터 일반 판단을 계속한다. 통과나 미일치가 ALERT를 뜻하지 않는다.`,

    schedule: `일정은 ref,name,zoneId(UTC/지원 IANA),mode와 하나의 상세 키가 필요하다. EXPLICIT의 intervals는 겹치지 않는 {start,end} 1~128개, 지역 YYYY-MM-DDTHH:mm. 불가능하거나 모호한 현지 시각 금지. RECURRING의 recurrence는 type,startDate,endDate,startTime,endTime,crossesMidnight. 날짜 YYYY-MM-DD, 시각 HH:mm. endDate는 null 또는 시작일 이상. 같은 날은 false 및 종료>시작, 다음 날은 true 및 종료≤시작. 시작 포함·종료 제외. DAILY는 추가 키 없음, WEEKLY_SELECTED_DAYS는 고유 대문자 weekdays, EVERY_N_DAYS는 intervalDays 1~365, MONTHLY_DAYS는 고유 selectedDays 1~31, SPECIFIC_DATES는 1~1,000개 고유 selectedDates, startDate는 가장 이른 날짜, endDate는 null.`
  },

  en: {
    base: `For a clear and supported request, emit exactly one valid JSON object. Use standard escapes and omit duplicate keys, comments, trailing commas, HTML entities, Markdown fences and line-ending backslashes. Confirm the installed format, synthetic title/body, exact package or common scope, and ALERT/SUPPRESS. Ask only what's needed and do not claim parser execution without running it.

Ordinary rules require name (nonblank, one line, 80 UTF-16 units), sourcePackage (null for common), action (ALERT or SUPPRESS), and 1–8 distinct conditions. match is ALL (default) or ANY. A confirmed package has 2+ ASCII dot-separated identifiers beginning with a letter and using letters, digits and underscores, max 255 units. Conditions have field, op and value. field is TITLE, BODY or TITLE_OR_BODY (tested separately). op is EQUALS, CONTAINS, NOT_CONTAINS or REGEX. Never use NOT_CONTAINS with TITLE_OR_BODY. Missing values do not match. A nonblank literal has up to 256 units and preserves case and whitespace. Compatibility formats omit fields, fieldRef, phase and the TEXT_PATTERN operators.

REGEX is a case-sensitive substring search, max 128 units. Use printable ASCII, precomposed Hangul, escaped reserved characters or tabs/newlines, and [0-9] [A-Z] [a-z] [A-Za-z0-9_]. Up to four alternatives, fixed repeats 1–16, max 128 expanded units per branch. No groups, anchors, wildcard dots, lookaround, variable repetition, shorthand classes or flags. Double a pattern backslash in JSON. Do not approximate numeric comparisons with partial matching.

Review the import preview and save checks in the app. org.example.fixture is synthetic; replace it with the confirmed installed and registered package before saving. Current Free limits are five ordinary and advanced rules combined and three schedules. Adding recurring schedules requires Pro on the current app. Check older app versions for their limits.`,

    v1: `Use format:"kaealert-rule-exchange", formatVersion:1 and rule only. One ordinary rule, no scheduleRef or flowControl. enabled defaults false; set true only on an explicit request. Max 8 KiB and container depth 4.`,

    v2: `Use format:"kaealert-rule-exchange", formatVersion:2, required schedule and optional rule. schedule.ref and rule.scheduleRef are "s1". Omit flowControl. Omitted enabled is false. Max 64 KiB and depth 5.`,

    v3: `Use format:"kaealert-rule-exchange", formatVersion:3 and all three arrays: schedules (max 16), rules (16), statefulRules (8). At least one item. Max 64 KiB and depth 8. Distinct refs s1–s16, refs only within the same document. Omit enabled or use false. Ordinary flowControl is CONTINUE (default) or STOP. Legacy work-specific v3 keys are rejected.
Advanced rules require type,name,confirmed registered sourcePackage (never null),conditions with optional match and exclude:{conditions,match?}. FIRST_OCCURRENCES uses n (0–100), eventKey,scheduleRef and optional groupKey. RECEPTION_WAIT uses seconds (0–86400), targetKey and optional scheduleRef. A key like {"field":"BODY","prefix":"item=","token":"ASCII_TOKEN"} finds one literal prefix in semicolon-delimited TITLE/BODY segments. Prefix length 1–32 without semicolon or controls. ASCII_ALNUM is 1–16 ASCII letters/digits; ASCII_TOKEN is 1–128 letters, digits, underscores, dots and hyphens. Missing or duplicate keys skip that stage. A winning common SUPPRESS STOP precedes first N distinct events, per-target wait and ordinary evaluation. Stage A suppression does not update B. Qualifying repeats restart B's wait. Ordinary evaluation can continue at the exact boundary. Passing stages or missing a suppression does not promise ALERT.`,

    schedule: `A schedule requires ref,name,zoneId (UTC or supported IANA), mode and one detail key. EXPLICIT has 1–128 nonoverlapping {start,end} intervals in local YYYY-MM-DDTHH:mm. Avoid nonexistent and ambiguous local times. RECURRING has recurrence with type,startDate,endDate,startTime,endTime,crossesMidnight. Dates YYYY-MM-DD, time HH:mm, endDate null or at/after startDate. Same-day false and end > start; next-day true and end ≤ start. Start inclusive, end exclusive. DAILY no extra keys; WEEKLY_SELECTED_DAYS distinct uppercase weekdays; EVERY_N_DAYS intervalDays 1–365; MONTHLY_DAYS distinct selectedDays 1–31; SPECIFIC_DATES distinct selectedDates 1–1,000, earliest as startDate, null endDate.`
  },

  ja: {
    base: `明確で対応可能な要求には標準エスケープを使った JSON オブジェクト一つだけを出力します。重複キー、コメント、末尾カンマ、HTML エンティティ、フェンス、行末バックスラッシュは禁止です。対応形式、架空のタイトルと本文、確認済みアプリか共通範囲、ALERT/SUPPRESS を確認します。不明点だけ質問し、推測せず、実行していないパーサーを実行済みと言いません。

通常ルールは name（空白だけでない1行、UTF-16 最大80）、sourcePackage（共通は null）、action（ALERT/SUPPRESS）、異なる conditions 1～8件。match は ALL（既定）か ANY。パッケージは英字から始まる ASCII 英数字・下線の部分を二つ以上ドットで連結し最大255単位。条件には field、op、value。field は TITLE、BODY、TITLE_OR_BODY（別々に判定）。op は EQUALS、CONTAINS、NOT_CONTAINS、REGEX。TITLE_OR_BODY と NOT_CONTAINS は併用不可。欠落値は比較不成立、リテラルは大小文字と空白を区別し空白だけでない最大256単位。fields、fieldRef、phase、TEXT_PATTERN 系は互換形式に含めません。

REGEX は大小文字を区別する部分一致で最大128単位。印字可能 ASCII、合成済みハングル、予約文字やタブ・改行のエスケープ、[0-9] [A-Z] [a-z] [A-Za-z0-9_] を使います。選択肢は最大4、固定反復1～16、各展開後は最大128単位。グループ・アンカー・任意ドット・先読みや後読み・可変反復・省略クラス・フラグは不可。パターンのバックスラッシュは JSON で二重にします。部分一致で数値比較を近似しません。

アプリのプレビューと保存時の検査で確認します。org.example.fixture は架空です。保存前に確認済みのインストール・登録パッケージに置き換えます。現行 Free は通常・高度なルール合計5件と予定3件、繰り返し予定の追加には Pro が必要です。旧アプリの上限はそのアプリで確認します。`,

    v1: `format:"kaealert-rule-exchange"、formatVersion:1、rule のみ。通常ルール一件。scheduleRef・flowControl は不可。enabled は既定 false、明示的な要求がある場合のみ true。最大8 KiB、深さ4。`,

    v2: `format:"kaealert-rule-exchange"、formatVersion:2、必須 schedule と任意 rule。schedule.ref と rule.scheduleRef は "s1"。flowControl は不可。enabled 既定 false。最大64 KiB、深さ5。`,

    v3: `format:"kaealert-rule-exchange"、formatVersion:3、schedules（最大16）、rules（16）、statefulRules（8）の三配列。少なくとも1項目。最大64 KiB、深さ8。予定 ref は異なる s1～s16、同一文書内だけを参照。enabled は省略または false。通常の flowControl は CONTINUE（既定）か STOP。旧業務向け v3 キーは拒否されます。
高度なルールは type,name,登録済み sourcePackage（null 不可）,conditions と任意 match・exclude:{conditions,match?}。FIRST_OCCURRENCES は n（0～100）,eventKey,scheduleRef と任意 groupKey。RECEPTION_WAIT は seconds（0～86400）,targetKey と任意 scheduleRef。キーは {"field":"BODY","prefix":"item=","token":"ASCII_TOKEN"} のように TITLE/BODY のセミコロン区切りの単一リテラル接頭辞を照合。prefix は1～32単位、セミコロンと制御文字不可。ASCII_ALNUM は1～16 ASCII 英数字、ASCII_TOKEN は1～128 ASCII 英数字・下線・ドット・ハイフン。欠落や重複ではその段階をスキップ。優先順位で勝つ共通 SUPPRESS STOP、最初の異なる N 件、対象別待機、通常判定の順。A の抑制は B を更新しません。B は適格な繰り返しで基準を更新し、境界から通常判定を続けます。未一致や通過だけで ALERT にはなりません。`,

    schedule: `予定は ref,name,zoneId（UTC または対応 IANA）,mode と詳細キー一つ。EXPLICIT の intervals は重ならない {start,end} 1～128件、現地 YYYY-MM-DDTHH:mm。存在しない時刻・曖昧な時刻は不可。RECURRING の recurrence は type,startDate,endDate,startTime,endTime,crossesMidnight。日付 YYYY-MM-DD、時刻 HH:mm、endDate は null または開始日以降。同日終了は false と終了＞開始、翌日は true と終了≤開始。開始を含み終了を含みません。DAILY は追加なし、WEEKLY_SELECTED_DAYS は一意な大文字 weekdays、EVERY_N_DAYS は intervalDays 1～365、MONTHLY_DAYS は異なる selectedDays 1～31、SPECIFIC_DATES は異なる selectedDates 1～1,000件、最も早い日が startDate、endDate null。`
  }
};


export const guideUi = {
  "ko": {
    "title": "외부 AI 규칙·일정 생성 지침",
    "intro": "실제 알림이나 개인정보 대신 합성 문구를 사용하고, 아래 지침을 외부 AI에 복사하세요.",
    "review": "생성 결과를 규칙 생성기에서 검사하고, 깨알의 JSON 가져오기 미리보기에서 확인한 뒤 저장하세요.",
    "help": "가져오기 도움말",
    "prompt": "복사용 기술 지침",
    "mode": "지침 형식",
    "latest": "최신 앱 · JSON v4",
    "v1": "호환 · v1 단일 규칙",
    "v2": "호환 · v2 일정과 규칙",
    "v3": "호환 · v3 규칙 묶음",
    "copy": "선택한 지침 복사",
    "copied": "선택한 지침을 복사했습니다.",
    "error": "자동 복사에 실패했습니다. 선택한 내용을 직접 복사하세요.",
    "exampleHeading": "합성 예제",
    "exampleNotice": "예제는 기본 OFF입니다. 저장하려면 필요한 권한과 실제 설치·등록 패키지를 확인하세요.",
    "restock": "관심 상품 재입고",
    "shipping": "별표가 붙은 배송 완료와 주문 참조",
    "totals": "확인된 수량 1·2·3만 허용",
    "schedules": "배송 알림과 일정 6종",
    "advanced": "상품 알림의 최초 사건·반복 대기·홍보 제외",
    "legacyExample": "이 형식의 합성 예제",
    "safety": "일반 숫자 범위를 부분 일치로 근사하면 중요한 알림이 억제될 수 있습니다. 값의 형식과 의미를 확인하세요."
  },
  "en": {
    "title": "External AI rule and schedule guide",
    "intro": "Copy the instructions below into an external AI. Use synthetic samples without real notifications or personal information.",
    "review": "Check the output in the rule generator, then use KAEALert’s JSON import preview before saving.",
    "help": "Import help",
    "prompt": "Technical instructions",
    "mode": "Instruction format",
    "latest": "Current app · JSON v4",
    "v1": "Compatibility · v1 single rule",
    "v2": "Compatibility · v2 schedule and rule",
    "v3": "Compatibility · v3 rule bundle",
    "copy": "Copy selected instructions",
    "copied": "Copied the selected instructions.",
    "error": "Automatic copy failed. Copy the selected text manually.",
    "exampleHeading": "Synthetic examples",
    "exampleNotice": "Examples are off by default. Check permissions and the exact installed, registered package before saving.",
    "restock": "Item back in stock",
    "shipping": "Delivery with a star and order reference",
    "totals": "Allow only the exact counts 1, 2 or 3",
    "schedules": "Delivery alerts and six schedule types",
    "advanced": "First events, wait per item, and promotion exclusion",
    "legacyExample": "Synthetic example for this format",
    "safety": "Approximating numeric ranges with partial matches can suppress important alerts. Confirm the value format and meaning."
  },
  "ja": {
    "title": "外部 AI 用ルール・スケジュール作成ガイド",
    "intro": "実際の通知や個人情報の代わりに架空の文面を使い、下の指示を外部 AI にコピーします。",
    "review": "結果をルール作成ツールで検査し、KAEALert の JSON 読み込みプレビューで確認してから保存します。",
    "help": "読み込みヘルプ",
    "prompt": "コピー用の技術指示",
    "mode": "指示の形式",
    "latest": "現行アプリ · JSON v4",
    "v1": "互換 · v1 単一ルール",
    "v2": "互換 · v2 予定とルール",
    "v3": "互換 · v3 ルールのまとめ",
    "copy": "選んだ指示をコピー",
    "copied": "選んだ指示をコピーしました。",
    "error": "自動コピーに失敗しました。選択した文面を手動でコピーしてください。",
    "exampleHeading": "架空の例",
    "exampleNotice": "例は既定でオフです。保存前に必要な権限とインストール・登録済みの正しいパッケージを確認してください。",
    "restock": "気になる商品の再入荷",
    "shipping": "星印付きの配達完了と注文参照",
    "totals": "確認済みの数量1・2・3だけを許可",
    "schedules": "配達通知と6種類の予定",
    "advanced": "商品の最初のイベント・対象別待機・宣伝除外",
    "legacyExample": "この形式の架空の例",
    "safety": "数値範囲を部分一致で近似すると重要な通知を抑制し得ます。値の形式と意味を確認してください。"
  }
};

export const guideExamples = {
  "ko": {
    "restock": "제목의 재입고 문구가 일치할 때 알람 후보입니다. 본문에만 있거나 대소문자가 다르면 일치하지 않습니다.",
    "shipping": "제목의 별표 문자와 본문의 ‘Order-1234;’를 모두 확인합니다. JSON에서는 패턴의 역슬래시를 두 번 씁니다.",
    "totals": "유일한 Quantity 행에서 1, 2, 3을 전체 문자열로 비교합니다. 02, 2.0, 중복 행은 일치하지 않습니다.",
    "schedules": "여섯 일정 형식을 보여 주고 배송 규칙은 s1에만 연결합니다. 실제 등록 시 일정 한도와 반복 일정의 Pro 권한을 확인하세요.",
    "advanced": "홍보 제목을 먼저 억제합니다. 활성 창의 처음 두 고유 사건을 억제한 뒤, 같은 상품의 적격 알림이 60초 전에 다시 오면 억제합니다.",
    "v1": "제목의 재입고 문자열을 찾습니다.",
    "v2": "배송 제목과 연결된 시간의 활성 여부를 확인합니다.",
    "v3": "‘item=’ 대상별 대기를 확인한 뒤 일반 평가를 계속합니다."
  },
  "en": {
    "restock": "A matching restock title can trigger an alarm. A body-only or differently capitalized sample does not match.",
    "shipping": "The title needs a literal star and the body a reference such as ‘Order-1234;’. JSON doubles the template backslash.",
    "totals": "Match exact values 1, 2 or 3 from one unique Quantity row. 02, 2.0 and duplicate rows do not match.",
    "schedules": "Illustrates six schedule types. The delivery rule links only to s1. Check quota and Pro access before adding recurring schedules.",
    "advanced": "Exclude promotional titles first. Suppress the first two distinct events in the window, then qualifying repeats for the same item before 60 seconds.",
    "v1": "Checks the title for restock text.",
    "v2": "Checks the delivery title and the linked active window.",
    "v3": "Checks the wait per ‘item=’ target before ordinary evaluation."
  },
  "ja": {
    "restock": "再入荷の文言がタイトルにある場合に一致します。本文だけにある場合や大小文字が違う場合は一致しません。",
    "shipping": "タイトルに星印、本文に「Order-1234;」のような参照が必要です。パターンのバックスラッシュは JSON で二重にします。",
    "totals": "一意な Quantity 行で1、2、3を完全一致で比較します。02、2.0、重複行は一致しません。",
    "schedules": "予定の6種類を示し、配達ルールは s1 のみに結び付けます。件数の上限と繰り返し予定の Pro 資格を確認してください。",
    "advanced": "宣伝タイトルを除外し、期間内の最初の異なる2件を抑制します。その後、同じ商品の60秒未満の適格な再受信を抑制します。",
    "v1": "タイトルの再入荷文言を探します。",
    "v2": "配達タイトルと結び付けた期間を確認します。",
    "v3": "「item=」ごとの待機を確認して通常判定を続けます。"
  }
};

export function getGuide(language, mode) {
  const labels = guideUi[language];
  if (mode === 'latest') {
    const samples = Object.entries(examples.latest).map(([key, doc]) =>
      labels[key] + '\n' + guideExamples[language][key] + '\n' + exampleText(doc));
    return [latest[language], labels.exampleHeading, ...samples].join('\n\n') + '\n';
  }
  const legacy = compatibility[language];
  const sections = [labels.title + ' — JSON ' + mode, legacy[mode], legacy.base];
  if (mode !== 'v1') sections.push(legacy.schedule);
  sections.push(labels.legacyExample + '\n' + guideExamples[language][mode] + '\n' + exampleText(examples.legacy[mode]));
  return sections.join('\n\n') + '\n';
}
