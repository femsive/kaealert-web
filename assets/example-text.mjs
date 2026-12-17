export const examples = {
  "ko": {
    "raid": {
      "app": "모바일 게임",
      "name": "레이드 초대가 왔는데 왜 알람이 울리지 않나요?",
      "title": "친구 소식",
      "body": "친구가 레이드에 초대했어요!",
      "how": "본문에 ‘레이드’ 포함과 ‘초대’ 포함을 각각 추가하세요.",
      "yes": "레이드에 초대했다는 문구가 올 때",
      "no": "선물 도착이나 레이드 시작 안내만 올 때",
      "caution": "게임 안에만 뜬 초대는 평가할 수 없어요. 만료 안내에도 두 단어가 있다면 실제 문구를 확인하고 ‘만료’ 포함하지 않음을 추가하세요."
    },
    "seat": {
      "app": "예약 앱",
      "name": "관심 수업에 빈자리가 나면 바로 확인하기",
      "title": "예약 빈자리 알림",
      "body": "도자기 물레반에 신청 가능한 자리가 생겼어요.",
      "how": "제목에 ‘빈자리’ 포함, 본문에 ‘물레반’ 포함을 함께 설정합니다.",
      "yes": "물레반의 빈자리 안내",
      "no": "다른 수업의 빈자리 또는 물레반 예약 확정",
      "caution": "먼저 빈자리 알림을 신청하세요. 예약할 때 쓴 앱과 실제로 알림을 보내는 앱이 다를 수 있습니다. 수업명이 본문에 보이는지도 확인하세요."
    },
    "cold": {
      "app": "메신저 앱",
      "name": "냉장 식품이 도착하면 바로 들여놓기",
      "title": "초록바구니",
      "body": "냉장 상품 배송 완료. 바로 보관해 주세요.",
      "how": "제목은 ‘초록바구니’와 정확히 같음으로 설정하세요. 본문에는 ‘냉장’ 포함과 ‘배송 완료’ 포함을 따로 추가하세요. ‘모든 조건 만족’과 ‘알람 울리기’를 선택하세요.",
      "yes": "해당 판매자의 냉장 상품 배송 완료",
      "no": "같은 판매자의 냉장 상품 배송 출발 또는 다른 판매자의 완료 안내",
      "caution": "판매자 이름이 제목에 표시되는 경우입니다. 택배 앱에서 직접 보낸 알림은 메신저 앱 규칙에 맞지 않아요."
    },
    "pickup": {
      "app": "메신저 앱",
      "name": "합주 장소가 바뀌거나 연습이 취소되면 듣기",
      "title": "저녁 합주방",
      "body": "[공지] 연습 장소 변경 안내입니다.",
      "how": "앱별 규칙 두 개를 만드세요. 둘 다 제목 ‘저녁 합주방’ 정확히 같음, 본문 ‘[공지]’ 포함을 설정합니다. 한쪽은 본문에 ‘장소 변경’ 포함, 다른 쪽은 ‘연습 취소’ 포함을 추가하세요.",
      "yes": "같은 방의 공지에 장소 변경 또는 연습 취소가 있을 때",
      "no": "다른 방의 공지, 일반 대화, 정기 공지",
      "caution": "방 이름이 제목에 보일 때 적합합니다. 전체를 ‘하나 이상 만족 (OR)’으로 바꾸면 방 이름만 맞아도 울릴 수 있어요."
    },
    "listing": {
      "app": "중고거래 앱",
      "name": "찾던 중고 렌즈만 듣고 가방은 제외하기",
      "title": "키워드 알림",
      "body": "별빛 35mm 렌즈 판매합니다",
      "how": "제목에 ‘키워드’ 포함, 본문에 ‘별빛 35mm’와 ‘렌즈’ 포함, ‘가방’과 ‘삽니다’는 각각 포함하지 않음으로 설정합니다.",
      "yes": "찾던 모델의 렌즈 판매 글",
      "no": "렌즈 가방 판매, 렌즈 삽니다, 다른 모델",
      "caution": "먼저 관심 키워드를 등록하세요. ‘가방 포함’인 렌즈까지 빼고 싶지 않다면 가방 제외 조건은 빼세요."
    },
    "quote": {
      "app": "주식·시세 알림 앱",
      "name": "관심 종목이 목표 가격 이상일 때만 듣기",
      "title": "가격 알림",
      "body": "시세=DEMOX|125.50",
      "how": "본문에 ‘시세=DEMOX|’ 포함을 설정하세요. 숫자 비교에서 본문 행 이름은 ‘시세’, 행 구분자는 =, 열 구분자는 |, 열 번호는 2입니다. 단위 없이 전체 값을 125.50 이상으로 비교하세요.",
      "yes": "DEMOX 가격이 125.50 또는 126일 때",
      "no": "125.49, DEMOX2 또는 숫자에 쉼표가 붙은 경우",
      "caution": "DEMOX는 가상 종목입니다. 메시지 형식을 지정할 수 있거나 같은 구조의 알림이 오는 경우에만 쓰세요. 한 알림에 시세 한 줄, 같은 거래소·통화 기준입니다. 깨알이 시세를 조회하거나 상승 돌파를 계산하지 않습니다."
    },
    "duty": {
      "app": "업무용 메신저",
      "name": "야간 당직 때만 긴급 호출 듣기",
      "title": "야간 지원",
      "body": "[긴급] 당직 응답 요청",
      "how": "제목에 ‘야간 지원’ 포함, 본문에 ‘[긴급]’ 포함과 ‘응답 요청’ 포함을 추가하세요. 매일 22시부터 다음 날 06시까지 일정을 연결하세요.",
      "yes": "22시 정각 또는 다음 날 05시 59분에 온 긴급 응답 요청",
      "no": "06시 정각 이후의 요청 또는 야간 정기 보고",
      "caution": "예시는 서울 시간입니다. 실제 근무일에 맞춰 일정을 바꾸세요. 업무용 메신저의 방해 금지나 알림 설정으로 기기에 알림이 오지 않으면 판단할 수 없습니다."
    },
    "disk": {
      "app": "모니터링 알림 앱",
      "name": "백업 장치 한 대의 저장 공간 경고만 듣기",
      "title": "보관함-봄",
      "body": "상태=경고\n사용률=92.5%",
      "how": "제목 ‘보관함-봄’ 정확히 같음, 본문 ‘상태=경고’ 포함을 설정합니다. 본문에서 행 이름 ‘사용률’, 구분자 =, 숫자 뒤 % 붙여 쓰기, 전체 값 92.5 이상으로 비교하세요.",
      "yes": "제목이 정확하고 사용률이 92.5% 또는 93%일 때",
      "no": "보관함-봄빛, 복구 알림, 92.49%, 단위 누락 또는 사용률 행 중복",
      "caution": "장치명이 제목 전체일 때의 설정입니다. 장치명이 본문에만 있으면 그대로 적용하지 마세요. 같은 행이 둘이면 이 숫자 조건은 맞지 않습니다."
    },
    "burst": {
      "app": "모니터링 알림 앱",
      "name": "점검 중 오류가 세 종류로 늘면 바로 듣기",
      "title": "시험대 점검",
      "body": "오류=읽기",
      "how": "매일 14시부터 15시까지의 일정을 만들어 ‘A · 고유 사건 집계’와 일반 알람 규칙에 함께 연결하세요. 둘 다 제목 ‘시험대 점검’ 정확히 같음입니다. A형은 본문 행 이름 ‘오류’, 구분자 =로 사건 키를 읽고 억제 수를 2로 설정합니다.",
      "yes": "세 번째 종류인 연결 오류부터 일반 알람 규칙이 판단합니다. 이후 읽기 오류가 다시 와도 통과합니다.",
      "no": "두 종류까지만 나온 동안의 알림과 15시 정각 이후의 알림",
      "caution": "구간 시작 전부터 켜 둔 경우입니다. 구간 도중 처음 켜고 집계 기록이 없다면 다음 구간부터 셉니다. 첫 두 종류를 구분 없이 억제하므로 중요한 장애에는 쓰지 마세요.",
      "timeline": [
        [
          "14:01",
          "읽기",
          "1종 · 억제"
        ],
        [
          "14:02",
          "읽기",
          "1종 · 억제"
        ],
        [
          "14:03",
          "쓰기",
          "2종 · 억제"
        ],
        [
          "14:04",
          "연결",
          "3종 · 울림"
        ],
        [
          "14:05",
          "읽기",
          "3종 · 울림"
        ]
      ]
    },
    "silence": {
      "app": "모니터링 알림 앱",
      "name": "복구 안내를 빼고 같은 장치의 반복 장애를 줄이려면?",
      "title": "연결 상태",
      "body": "상태=장애\n대상=새싹",
      "how": "모든 규칙에서 제목 ‘연결 상태’ 정확히 같음을 지정하세요. ① ‘고급 규칙 전’에 본문 ‘상태=복구’ 포함 → 알림 무시하기 → 이 규칙과 일치하면 확인 종료. ② ‘B · 같은 대상 대기’와 ③ 일반 알람 규칙에는 본문 ‘상태=장애’ 포함을 추가합니다. B형 대상 키는 본문 ‘대상’ 행의 = 뒤 값, 대기는 90초입니다.",
      "yes": "장치마다 첫 장애, 같은 장치의 마지막 장애 수신에서 90초 이상 지나 새로 온 장애",
      "no": "복구 안내와 같은 장치에서 90초가 지나기 전에 반복된 장애",
      "caution": "대기는 마지막 적격 수신부터 다시 셉니다. 시간이 지나도 새 알림이 없으면 울리지 않습니다. A/B 모두 키가 빠지거나 모호하면 억제를 기대하지 마세요.",
      "timeline": [
        [
          "0초",
          "새싹 장애",
          "첫 수신 · 울림"
        ],
        [
          "20초",
          "새싹 장애",
          "20초 차이 · 억제"
        ],
        [
          "25초",
          "구름 장애",
          "다른 대상 · 울림"
        ],
        [
          "50초",
          "새싹 장애",
          "30초 차이 · 억제"
        ],
        [
          "80초",
          "새싹 복구",
          "집계 전 무시"
        ],
        [
          "140초",
          "새싹 장애",
          "90초 차이 · 울림"
        ]
      ]
    }
  },
  "en": {
    "raid": {
      "app": "Mobile game",
      "name": "Catch a raid invitation before it expires",
      "title": "Friend activity",
      "body": "A friend invited you to a raid!",
      "how": "Set two message conditions with Contains, one for “raid” and one for “invited”. Require both.",
      "yes": "A friend invites you to a raid.",
      "no": "A gift arrives or a raid starts without an invitation.",
      "caution": "An invitation shown only inside the game cannot trigger a rule. If expiry messages also match, exclude the wording used for expired invitations."
    },
    "seat": {
      "app": "Booking app",
      "name": "Get a chance to book a sold-out class",
      "title": "A spot opened up",
      "body": "A spot is available in Wheel Pottery.",
      "how": "The title must contain “spot” and the message must contain “Wheel Pottery”.",
      "yes": "A spot opens up in Wheel Pottery.",
      "no": "Another class has space, or your booking is confirmed.",
      "caution": "Sign up for availability alerts first. Check which app sends them and whether the class name appears in the message."
    },
    "cold": {
      "app": "Messaging app",
      "name": "Put chilled groceries away as soon as they arrive",
      "title": "Green Basket",
      "body": "Chilled order delivered. Refrigerate promptly.",
      "how": "Select Equals for the title “Green Basket”. Add two Contains conditions for the message, “Chilled” and “delivered”. Choose All conditions match and Sound alarm.",
      "yes": "The shop confirms delivery of your chilled order.",
      "no": "The order is on its way, or another shop confirms a delivery.",
      "caution": "Use the app that posts the notification. The shop name must be the entire title. A separate courier app is outside this rule."
    },
    "pickup": {
      "app": "Messaging app",
      "name": "Find out about a venue change before leaving",
      "title": "Evening Ensemble",
      "body": "[Notice] Venue change for rehearsal.",
      "how": "Create two rules for this app. Both require the exact title “Evening Ensemble” and “[Notice]” in the message. Also require “Venue change” in the first rule and “Rehearsal cancelled” in the second.",
      "yes": "A notice in this chat announces a venue change or a cancellation.",
      "no": "A regular message, a notice in another chat, or a routine announcement.",
      "caution": "Require all conditions in each rule. With At least one matches, the chat title alone could trigger the alarm."
    },
    "listing": {
      "app": "Resale app",
      "name": "Find the lens without getting alerts for bags",
      "title": "Keyword alert",
      "body": "Starlight 35mm lens for sale",
      "how": "The title must contain “Keyword”. The message must contain both “Starlight 35mm” and “lens”. Add separate Does not contain conditions for “bag” and “wanted”.",
      "yes": "A matching lens goes on sale.",
      "no": "A lens bag, a wanted ad with “wanted”, or a different model.",
      "caution": "Set up keyword alerts first. A listing that says “bag included” will also be skipped."
    },
    "quote": {
      "app": "Market alert app",
      "name": "Hear when a watched symbol is at or above your target",
      "title": "Price alert",
      "body": "Quote=DEMOX|125.50",
      "how": "Require “Quote=DEMOX|” in the message. For the numeric condition, use message row “Quote”, separator =, column separator | and column 2. Compare the entire value without a unit. Choose greater than or equal to 125.50.",
      "yes": "DEMOX at 125.50 or 126.",
      "no": "125.49, DEMOX2, or a value with a thousands separator.",
      "caution": "DEMOX is fictional. Use this only if you can set the message format or already receive one such line per alert. Match the same exchange and currency. The app does not fetch prices or detect crossings."
    },
    "duty": {
      "app": "Work messenger",
      "name": "Hear urgent calls only on the night shift",
      "title": "Night Support",
      "body": "[Urgent] Response needed",
      "how": "Require “Night Support” in the title and both “[Urgent]” and “Response needed” in the message. Link a daily schedule from 22:00 to 06:00 the next day.",
      "yes": "An urgent request at 22:00 or 05:59 the next morning.",
      "no": "A request at 06:00 or a routine night report.",
      "caution": "This example uses Seoul time. Adjust the workdays and time zone. No rule can match if the messenger sends no notification."
    },
    "disk": {
      "app": "Monitoring app",
      "name": "Catch a full backup drive before a backup fails",
      "title": "Spring Vault",
      "body": "State=Warning\nUsage=92.5%",
      "how": "The title must equal “Spring Vault”. Require “State=Warning” in the message. Read the entire value in row “Usage” after = with % directly after the number. Compare against 92.5 or higher.",
      "yes": "A warning at 92.5% or 93%.",
      "no": "Spring Vault 2, recovery, 92.49%, missing %, or duplicate Usage rows.",
      "caution": "This assumes the device name is the entire title. Check the format first if the name only appears in the message."
    },
    "burst": {
      "app": "Monitoring app",
      "name": "Speak up when a check finds a third distinct error",
      "title": "Test bench",
      "body": "Error=Read",
      "how": "Link both A: Count distinct events and a general Sound alarm rule to the same daily 14:00–15:00 schedule. Both require the exact title “Test bench”. Read the event key from message row “Error” after =. Set the limit to 2.",
      "yes": "The third type reaches the general rule. A later Read error can now pass too.",
      "no": "The first three messages in the table, or a message at 15:00.",
      "caution": "Enable before the window starts. Enabling partway through without prior counts starts counting in the next window. Missing or ambiguous keys may bypass suppression. Avoid this for critical alerts.",
      "timeline": [
        [
          "14:01",
          "Read",
          "1 · Silent"
        ],
        [
          "14:02",
          "Read",
          "1 · Silent"
        ],
        [
          "14:03",
          "Write",
          "2 · Silent"
        ],
        [
          "14:04",
          "Connect",
          "3 · Alarm"
        ],
        [
          "14:05",
          "Read",
          "3 · Alarm"
        ]
      ]
    },
    "silence": {
      "app": "Monitoring app",
      "name": "Why do repeated outages keep resetting the wait?",
      "title": "Connection status",
      "body": "State=Down\nTarget=Sprout",
      "how": "Use the exact title “Connection status” throughout. ① Before advanced rules, if the message contains “State=Restored”, choose Ignore notification and Stop checking rules after this match. ② B: Wait for the same target and ③ the general Sound alarm rule both require “State=Down”. Read the target from the “Target” row after =. Wait 90 seconds.",
      "yes": "The first outage per target, then a new one at least 90 seconds after its last matching outage.",
      "no": "Recovery and repeats less than 90 seconds apart for the same target.",
      "caution": "Each matching outage restarts that target’s wait. Expiry alone never sounds an alarm. Missing or ambiguous keys may bypass suppression.",
      "timeline": [
        [
          "0 s",
          "Sprout down",
          "First · Alarm"
        ],
        [
          "20 s",
          "Sprout down",
          "20 s · Silent"
        ],
        [
          "25 s",
          "Cloud down",
          "New target · Alarm"
        ],
        [
          "50 s",
          "Sprout down",
          "30 s · Silent"
        ],
        [
          "80 s",
          "Sprout restored",
          "Ignored before wait"
        ],
        [
          "140 s",
          "Sprout down",
          "90 s · Alarm"
        ]
      ]
    }
  },
  "ja": {
    "raid": {
      "app": "モバイルゲーム",
      "name": "レイドの招待にすぐ気づくには？",
      "title": "フレンドからのお知らせ",
      "body": "レイドに招待されました！",
      "how": "本文に「レイド」を含む条件と「招待」を含む条件を追加し、両方に一致するようにします。",
      "yes": "レイドに招待されたとき。",
      "no": "ギフトが届いたときや、招待のないレイド開始のお知らせ。",
      "caution": "ゲーム内だけの招待は判定できません。期限切れの通知にも両方の語があれば、期限切れを示す文言を除外してください。"
    },
    "seat": {
      "app": "予約アプリ",
      "name": "満席だった教室の空きを逃さない",
      "title": "空席のお知らせ",
      "body": "ろくろ教室に空きが出ました。",
      "how": "タイトルに「空席」、本文に「ろくろ教室」を含むようにします。",
      "yes": "ろくろ教室の空席が出たとき。",
      "no": "別の教室の空席や、予約確定のお知らせ。",
      "caution": "先に空席通知を申し込んでください。通知を出すアプリと、本文に教室名が表示されるかも確認しましょう。"
    },
    "cold": {
      "app": "メッセージアプリ",
      "name": "冷蔵品が届いたらすぐにしまう",
      "title": "みどりのかご",
      "body": "冷蔵品の配達完了。お早めに冷蔵庫へ。",
      "how": "タイトルは「みどりのかご」と完全一致。本文には「冷蔵品」を含む条件と「配達完了」を含む条件を追加し、「すべての条件に一致」と「アラームを鳴らす」を選びます。",
      "yes": "このお店から冷蔵品の配達完了が届いたとき。",
      "no": "発送のお知らせや、別のお店の配達完了。",
      "caution": "店名がタイトル全体に表示される場合の例です。配送アプリから直接届く通知はこのルールの対象外です。"
    },
    "pickup": {
      "app": "メッセージアプリ",
      "name": "練習場所の変更や中止を出発前に知る",
      "title": "夜の合奏会",
      "body": "【連絡】練習場所変更のお知らせ",
      "how": "同じアプリにルールを2つ作ります。どちらもタイトルは「夜の合奏会」と完全一致、本文は「【連絡】」を含むようにします。さらに1つ目は本文に「場所変更」、2つ目は「練習中止」を含む条件を追加します。",
      "yes": "このグループに場所変更か中止の連絡が届いたとき。",
      "no": "別のグループの連絡、普段の会話、定例のお知らせ。",
      "caution": "それぞれ「すべての条件に一致」を選びます。「いずれかに一致」ではグループ名だけでも鳴ることがあります。"
    },
    "listing": {
      "app": "フリマアプリ",
      "name": "レンズの出品だけを選び、バッグを除く",
      "title": "キーワード通知",
      "body": "星灯り 35mm レンズを出品しました",
      "how": "タイトルに「キーワード」、本文に「星灯り 35mm」と「レンズ」を含むようにします。本文に「バッグ」と「譲って」を含まない条件も別々に追加します。",
      "yes": "探しているレンズの出品。",
      "no": "レンズバッグ、譲ってほしいという投稿、別の型番。",
      "caution": "先にキーワード通知を登録します。「バッグ付き」のレンズも除外されるので注意してください。"
    },
    "quote": {
      "app": "株価通知アプリ",
      "name": "注目銘柄が目標価格以上のときだけ鳴らす",
      "title": "価格のお知らせ",
      "body": "株価=DEMOX|125.50",
      "how": "本文に「株価=DEMOX|」を含むようにします。数値比較では本文の行名を「株価」、区切りを =、列の区切りを |、列番号を2にします。単位なしで値全体を125.50以上と比較します。",
      "yes": "DEMOXが125.50または126のとき。",
      "no": "125.49、DEMOX2、桁区切りのカンマを含む値。",
      "caution": "DEMOXは架空の銘柄です。この形式を指定できる場合や、同じ形式で1件につき1行届く場合の例です。市場と通貨も確認してください。株価の取得や上抜けの判定は行いません。"
    },
    "duty": {
      "app": "業務用メッセージアプリ",
      "name": "夜間当番の間だけ緊急呼び出しを聞く",
      "title": "夜間サポート",
      "body": "【緊急】応答してください",
      "how": "タイトルに「夜間サポート」、本文に「【緊急】」と「応答」を含むようにします。毎日22時から翌朝6時までのスケジュールを関連付けます。",
      "yes": "22時ちょうどや翌朝5時59分の緊急呼び出し。",
      "no": "朝6時ちょうどの依頼や夜間の定例報告。",
      "caution": "例はソウル時間です。実際の当番日とタイムゾーンに合わせてください。通知が届かなければ判定できません。"
    },
    "disk": {
      "app": "監視通知アプリ",
      "name": "バックアップ用ドライブの容量不足に備える",
      "title": "春の保管庫",
      "body": "状態=警告\n使用率=92.5%",
      "how": "タイトルは「春の保管庫」と完全一致、本文は「状態=警告」を含むようにします。本文の行名「使用率」の = の後を読み取り、数値の直後に % を指定して、値全体が92.5以上か比較します。",
      "yes": "使用率が92.5%または93%の警告。",
      "no": "春の保管庫2、復旧、92.49%、単位なし、使用率の行が重複する場合。",
      "caution": "機器名だけがタイトルに表示される場合の例です。本文にしか機器名がない場合は条件を見直してください。"
    },
    "burst": {
      "app": "監視通知アプリ",
      "name": "点検中に3種類目のエラーが出たら鳴らす",
      "title": "試験台の点検",
      "body": "エラー=読込",
      "how": "「A：一意イベントの集計」とアラームを鳴らす一般ルールに、毎日14時から15時までの同じスケジュールを関連付けます。どちらもタイトルは「試験台の点検」と完全一致。イベントキーは本文の行名「エラー」の = の後から読み取り、抑制数を2にします。",
      "yes": "3種類目から一般ルールで判定します。その後は読込エラーも通ります。",
      "no": "表の最初の3件や、15時ちょうどの通知。",
      "caution": "開始前から有効な場合の例です。途中で有効にして集計記録がない場合は次の区間から数えます。キーが不明確だと抑制できないことがあります。重大な警告には使わないでください。",
      "timeline": [
        [
          "14:01",
          "読込",
          "1種類・抑制"
        ],
        [
          "14:02",
          "読込",
          "1種類・抑制"
        ],
        [
          "14:03",
          "書込",
          "2種類・抑制"
        ],
        [
          "14:04",
          "接続",
          "3種類・鳴る"
        ],
        [
          "14:05",
          "読込",
          "3種類・鳴る"
        ]
      ]
    },
    "silence": {
      "app": "監視通知アプリ",
      "name": "復旧を除き、同じ機器の障害通知を減らすには？",
      "title": "接続状態",
      "body": "状態=障害\n対象=若葉",
      "how": "すべてタイトルは「接続状態」と完全一致。①「高度なルールの前」で本文に「状態=復旧」を含む場合は「通知を無視する」「一致したらルール確認を終了する」を選びます。②「B：同じ対象の待機」と③アラームを鳴らす一般ルールには、本文に「状態=障害」を含む条件を設定します。対象キーは本文の行名「対象」の = の後、待機は90秒です。",
      "yes": "機器ごとの最初の障害と、同じ機器の直近の障害通知から90秒以上たって届いた障害。",
      "no": "復旧通知と、90秒未満で繰り返す同じ機器の障害。",
      "caution": "一致するたびにその対象の待機が始まります。時間が過ぎるだけでは鳴りません。キーが取得できない場合や曖昧な場合は抑制できないことがあります。",
      "timeline": [
        [
          "0秒",
          "若葉 障害",
          "初回・鳴る"
        ],
        [
          "20秒",
          "若葉 障害",
          "20秒差・抑制"
        ],
        [
          "25秒",
          "雲 障害",
          "別の対象・鳴る"
        ],
        [
          "50秒",
          "若葉 障害",
          "30秒差・抑制"
        ],
        [
          "80秒",
          "若葉 復旧",
          "待機前に無視"
        ],
        [
          "140秒",
          "若葉 障害",
          "90秒差・鳴る"
        ]
      ]
    }
  }
};
