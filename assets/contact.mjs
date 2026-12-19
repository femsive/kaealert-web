const labels = {
  "usage": [
    "사용 문의",
    "How to use the app",
    "使い方について"
  ],
  "bug": [
    "오류 제보",
    "Report a bug",
    "不具合の報告"
  ],
  "idea": [
    "기능 제안",
    "Suggest a feature",
    "機能の提案"
  ],
  "purchase": [
    "구매 문의",
    "Purchase question",
    "購入について"
  ],
  "contact": [
    "문의하기",
    "Contact",
    "お問い合わせ"
  ],
  "copy": [
    "이메일 주소 복사",
    "Copy email address",
    "メールアドレスをコピー"
  ],
  "copied": [
    "이메일 주소를 복사했어요.",
    "Email address copied.",
    "メールアドレスをコピーしました。"
  ],
  "copy_failed": [
    "주소를 복사하지 못했어요. 표시된 주소를 직접 선택해 복사해 주세요.",
    "Couldn’t copy the address. Select and copy it manually.",
    "コピーできませんでした。表示されたアドレスを選択してコピーしてください。"
  ],
  "private_hint": [
    "비밀번호, 인증번호, 개인·업무 알림은 보내지 마세요.",
    "Please leave out passwords, verification codes, and personal or work notifications.",
    "パスワード、認証コード、個人や業務に関する通知は送らないでください。"
  ],
  "developer": [
    "개발 및 운영 · 깨알랩 (femsive)",
    "Developed and operated by KAEALab (femsive)",
    "開発・運営 · ケアルラボ（femsive）"
  ],
  "email": [
    "이메일로 문의하기",
    "Email support",
    "メールで問い合わせる"
  ],
  "choose": [
    "문의 유형",
    "Contact topic",
    "お問い合わせの種類"
  ],
  "language": [
    "지원 언어 · 한국어, 영어, 일본어",
    "Support in Korean, English, and Japanese",
    "対応言語 · 韓国語、英語、日本語"
  ],
  "help": [
    "사용 설명서",
    "User guide",
    "使い方ガイド"
  ],
  "faq": [
    "자주 묻는 질문",
    "FAQ",
    "よくある質問"
  ]
};
const email = "femsive.support@gmail.com";

const topic = document.querySelector('#contact-topic');
const draft = document.querySelector('#contact-draft');
const status = document.querySelector('#contact-status');
const language = () => ({ko: 0, en: 1, ja: 2}[document.documentElement.lang] ?? 0);
const label = key => labels[key][language()];

function render() {
  for (const node of document.querySelectorAll('[data-contact-copy]')) {
    node.textContent = label(node.dataset.contactCopy);
  }
  if (topic) {
    draft.href = 'mailto:' + email + '?subject=' + encodeURIComponent('[KAEALert] ' + label(topic.value));
    document.title = label('contact') + ' · KAEALert';
    if (status.dataset.result) status.textContent = label(status.dataset.result);
  }
}
topic?.addEventListener('change', render);
document.querySelector('#contact-copy')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(email);
    status.dataset.result = 'copied';
  } catch {
    status.dataset.result = 'copy_failed';
  }
  render();
});
document.addEventListener('kaealert-language-change', render);
render();
