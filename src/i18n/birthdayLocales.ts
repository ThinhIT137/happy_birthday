export type LocaleCode =
  | "vi"
  | "en"
  | "ko"
  | "ja"
  | "zh"
  | "th"
  | "de"
  | "fr"
  | "es";

export type WishId = "happier" | "lottery" | "healthier" | "peaceful";

export interface LocaleOption {
  readonly code: LocaleCode;
  readonly flag: string;
  readonly shortCode: string;
  readonly label: string;
}

export interface BirthdayLocaleStrings {
  readonly pageTitle: string;
  readonly introHeading: string;
  readonly formatMonth: (month: number) => string;
  readonly defaultReceiver: string;
  readonly defaultSender: string;
  readonly candlePreline: string;
  readonly candleHeading: string;
  readonly candlePromptIdle: string;
  readonly candlePromptHolding: string;
  readonly candleAriaLabel: string;
  readonly cakeAlt: string;
  readonly blackoutLine: string;
  readonly wishKicker: string;
  readonly wishHeading: string;
  readonly wishes: Record<WishId, string>;
  readonly mosaicHint: string;
  readonly mosaicTileLabel: string;
  readonly mosaicPreline: string;
  readonly formatMosaicTitle: (receiver: string) => string;
  readonly mosaicSubline: string;
  readonly mosaicCta: string;
  readonly photoTapToClose: string;
  readonly letterKicker: string;
  readonly letterParagraphs: readonly string[];
  readonly formatLetterSignature: (sender: string) => string;
  readonly letterCta: string;
  readonly cardKicker: string;
  readonly formatCardTitle: (receiver: string) => string;
  readonly formatCardFrom: (sender: string) => string;
  readonly cardWishMessage: string;
  readonly cardSendWishCta: string;
  readonly cardRestartCta: string;
  readonly skyKicker: string;
  readonly skyHeading: string;
  readonly skyPromptBefore: string;
  readonly skyStarAriaLabel: string;
  readonly skySentBadge: string;
  readonly skySentMessage: string;
  readonly skyTapSkyHint: string;
  readonly skyBackToCardCta: string;
  readonly musicOnLabel: string;
  readonly musicOffLabel: string;
}

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { code: "vi", flag: "🇻🇳", shortCode: "VN", label: "Tiếng Việt" },
  { code: "en", flag: "🇬🇧", shortCode: "EN", label: "English" },
  { code: "ko", flag: "🇰🇷", shortCode: "KR", label: "한국어" },
  { code: "ja", flag: "🇯🇵", shortCode: "JP", label: "日本語" },
  { code: "zh", flag: "🇨🇳", shortCode: "CN", label: "中文" },
  { code: "th", flag: "🇹🇭", shortCode: "TH", label: "ไทย" },
  { code: "de", flag: "🇩🇪", shortCode: "DE", label: "Deutsch" },
  { code: "fr", flag: "🇫🇷", shortCode: "FR", label: "Français" },
  { code: "es", flag: "🇪🇸", shortCode: "ES", label: "Español" },
];

const EN_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

const DE_MONTHS = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
] as const;

const FR_MONTHS = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
] as const;

const ES_MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
] as const;

export const BIRTHDAY_LOCALES: Record<LocaleCode, BirthdayLocaleStrings> = {
  vi: {
    pageTitle: "Chúc Mừng Sinh Nhật Con Duyên Húi 🎂",
    introHeading: "Happy Birthday",
    formatMonth: (month) => `Tháng ${month}`,
    defaultReceiver: "con duyên húi",
    defaultSender: "Tớ",
    candlePreline: "Có một món quà nhỏ dành cho cậu…",
    candleHeading: "Nhưng trước khi mở, thổi nến trước nhé 🎂",
    candlePromptIdle: "👆 Nhấn & giữ ngọn nến cho đến khi tắt",
    candlePromptHolding: "giữ nữa… giữ tiếp…",
    candleAriaLabel: "Nhấn và giữ để thổi nến",
    cakeAlt: "Bánh sinh nhật",
    blackoutLine: "nhưng cậu không đi qua năm nay một mình đâu.",
    wishKicker: "MỘT ĐIỀU ƯỚC",
    wishHeading: "Bây giờ… chọn một điều ước cho ngày sinh nhật của cậu.",
    wishes: {
      happier: "Hạnh phúc hơn",
      lottery: "Trúng Vietlott",
      healthier: "Khỏe mạnh hơn",
      peaceful: "Bình yên hơn",
    },
    mosaicHint: "Chạm vào trái tim để xem ảnh ♡",
    mosaicTileLabel: "Xem ảnh",
    mosaicPreline: "Tất cả những kỷ niệm nhỏ này là dành cho cậu.",
    formatMosaicTitle: (receiver) => `Chúc mừng sinh nhật ${receiver}`,
    mosaicSubline: "Hôm nay cậu nhất định phải được ăn mừng.",
    mosaicCta: "Có một lá thư dành cho cậu →",
    photoTapToClose: "Chạm để đóng",
    letterKicker: "LÁ THƯ NHỎ",
    letterParagraphs: [
      "tuy món quà ko lớn mà giống như ngta nhưng mong món quà này sẽ giúp cho tao với m bền và chơi với nhau thật lâu nhé",
      "hôm nay là ngày sinh nhật của m chúc sinh nhật vui vẻ bên gia đình hạnh phúc và đạt nhiều điều mà m muốn sinh nhật vui vẻ nhé con duyên",
    ],
    formatLetterSignature: () => "",
    letterCta: "Vẫn còn nữa →",
    cardKicker: "DÀNH CHO CẬU",
    formatCardTitle: (receiver) => `Chúc mừng sinh nhật ${receiver}`,
    formatCardFrom: (sender) => `từ ${sender}`,
    cardWishMessage:
      "Mong điều ước cậu chọn lúc nãy thật sự tìm được đường đến với cậu trong năm nay.",
    cardSendWishCta: "Gửi điều ước lên trời ✨",
    cardRestartCta: "Bắt đầu lại từ đầu",
    skyKicker: "GỬI LÊN TRỜI",
    skyHeading: "Biến điều ước thành sao băng",
    skyPromptBefore: "Chạm vào ngôi sao để gửi điều ước của cậu lên trời đêm.",
    skyStarAriaLabel: "Chạm để thả sao băng điều ước",
    skySentBadge: "Điều ước đã được gửi đi ✨",
    skySentMessage:
      "Người ta nói điều ước theo sao băng sớm muộn cũng thành hiện thực. Từ đêm nay, sẽ luôn có một ngôi sao giữ lời ước ấy giúp cậu.",
    skyTapSkyHint: "Chạm vào bầu trời để thả thêm sao băng nhé ✧",
    skyBackToCardCta: "Quay lại thiệp",
    musicOnLabel: "Nhạc: Bật",
    musicOffLabel: "Nhạc: Tắt",
  },
  en: {
    pageTitle: "A Special Birthday Gift 🎂",
    introHeading: "Happy Birthday",
    formatMonth: (month) => EN_MONTHS[(month - 1) % 12] ?? `Month ${month}`,
    defaultReceiver: "You",
    defaultSender: "Me",
    candlePreline: "There is a little gift waiting for you…",
    candleHeading: "But before opening it, blow out the candle first 🎂",
    candlePromptIdle: "👆 Press & hold the candle until it goes out",
    candlePromptHolding: "keep holding… almost there…",
    candleAriaLabel: "Press and hold to blow out the candle",
    cakeAlt: "Birthday cake",
    blackoutLine: "but you are not walking through this year alone.",
    wishKicker: "ONE WISH",
    wishHeading: "Now… choose one wish for your birthday.",
    wishes: {
      happier: "Happier",
      lottery: "Win the lottery",
      healthier: "Healthier",
      peaceful: "More peaceful",
    },
    mosaicHint: "Tap the heart to view photos ♡",
    mosaicTileLabel: "View photo",
    mosaicPreline: "All these little memories are for you.",
    formatMosaicTitle: (receiver) => `Happy Birthday, ${receiver}.`,
    mosaicSubline: "Today, you deserve to be celebrated.",
    mosaicCta: "There is a letter for you →",
    photoTapToClose: "Tap to close",
    letterKicker: "A LITTLE LETTER",
    letterParagraphs: [
      "I am not great with grand speeches, so I will keep it simple: happy birthday to you.",
      "The past year was probably not easy, yet you still made it to today — stronger than you give yourself credit for.",
      "I just hope you eat well, sleep deeply, worry a little less, and remember someone is always here whenever you need.",
    ],
    formatLetterSignature: () => "",
    letterCta: "There is still more →",
    cardKicker: "FOR YOU",
    formatCardTitle: (receiver) => `Happy Birthday, ${receiver}`,
    formatCardFrom: (sender) => `from ${sender}`,
    cardWishMessage:
      "May the wish you chose earlier truly find its way to you this year.",
    cardSendWishCta: "Send wish to the sky ✨",
    cardRestartCta: "Start over from the beginning",
    skyKicker: "TO THE SKY",
    skyHeading: "Turn your wish into a shooting star",
    skyPromptBefore: "Tap the star to send your wish into the night sky.",
    skyStarAriaLabel: "Tap to launch your wish star",
    skySentBadge: "Your wish has been sent ✨",
    skySentMessage:
      "They say wishes carried by shooting stars eventually come true. From tonight on, a star will keep that wish safe for you.",
    skyTapSkyHint: "Tap anywhere in the sky to release more shooting stars ✧",
    skyBackToCardCta: "Back to the card",
    musicOnLabel: "Music: On",
    musicOffLabel: "Music: Off",
  },
  ko: {
    pageTitle: "특별한 생일 선물 🎂",
    introHeading: "Happy Birthday",
    formatMonth: (month) => `${month}월`,
    defaultReceiver: "너",
    defaultSender: "나",
    candlePreline: "너를 위한 작은 선물이 있어…",
    candleHeading: "열어보기 전에 먼저 촛불을 불어 꺼줘 🎂",
    candlePromptIdle: "👆 촛불이 꺼질 때까지 길게 눌러주세요",
    candlePromptHolding: "조금만 더… 계속 눌러주세요…",
    candleAriaLabel: "길게 눌러 촛불 끄기",
    cakeAlt: "생일 케이크",
    blackoutLine: "하지만 올해는 혼자 걷지 않을 거야.",
    wishKicker: "하나의 소원",
    wishHeading: "이제… 생일 소원을 하나 골라봐.",
    wishes: {
      happier: "더 행복해지기",
      lottery: "로또 당첨",
      healthier: "더 건강해지기",
      peaceful: "더 평온해지기",
    },
    mosaicHint: "하트를 눌러 사진을 확인해봐 ♡",
    mosaicTileLabel: "사진 보기",
    mosaicPreline: "이 작은 추억들은 모두 너를 위한 거야.",
    formatMosaicTitle: (receiver) => `생일 축하해, ${receiver}.`,
    mosaicSubline: "오늘만큼은 꼭 축하받아야 해.",
    mosaicCta: "너에게 온 편지가 있어 →",
    photoTapToClose: "눌러서 닫기",
    letterKicker: "작은 편지",
    letterParagraphs: [
      "거창한 말은 잘 못해서 담백하게 적어볼게. 진심으로 생일 축하해.",
      "지난 한 해가 쉽지 않았을 텐데, 오늘까지 잘 버텨온 너는 네 생각보다 훨씬 대단해.",
      "잘 먹고 푹 자고 걱정은 조금 덜어내길. 필요할 땐 언제든 곁에 있을게.",
    ],
    formatLetterSignature: () => "",
    letterCta: "아직 더 있어 →",
    cardKicker: "너에게",
    formatCardTitle: (receiver) => `생일 축하해, ${receiver}`,
    formatCardFrom: (sender) => `${sender} 보냄`,
    cardWishMessage: "아까 고른 소원이 올해 꼭 너에게 닿기를 바라.",
    cardSendWishCta: "하늘로 소원 보내기 ✨",
    cardRestartCta: "처음부터 다시 보기",
    skyKicker: "하늘로",
    skyHeading: "소원을 별똥별로 띄워 보내기",
    skyPromptBefore: "별을 눌러 밤하늘로 소원을 올려보내세요.",
    skyStarAriaLabel: "별을 눌러 소원 보내기",
    skySentBadge: "소원이 하늘로 날아갔어요 ✨",
    skySentMessage:
      "별똥별을 타고 간 소원은 언젠가 꼭 이루어진대. 오늘 밤부터 저 별 하나가 네 소원을 간직해 줄 거야.",
    skyTapSkyHint: "밤하늘을 누르면 별똥별이 더 떨어져요 ✧",
    skyBackToCardCta: "카드로 돌아가기",
    musicOnLabel: "음악: 켜짐",
    musicOffLabel: "음악: 꺼짐",
  },
  ja: {
    pageTitle: "特別な誕生日プレゼント 🎂",
    introHeading: "Happy Birthday",
    formatMonth: (month) => `${month}月`,
    defaultReceiver: "きみ",
    defaultSender: "ぼく",
    candlePreline: "小さなプレゼントを用意したよ…",
    candleHeading: "開ける前に、まずはキャンドルを吹き消して 🎂",
    candlePromptIdle: "👆 火が消えるまで長押ししてね",
    candlePromptHolding: "そのまま…もう少し…",
    candleAriaLabel: "長押ししてキャンドルを消す",
    cakeAlt: "バースデーケーキ",
    blackoutLine: "でも、今年をひとりで歩くわけじゃないよ。",
    wishKicker: "ひとつの願い",
    wishHeading: "さあ…誕生日の願いごとをひとつ選んで。",
    wishes: {
      happier: "もっと幸せに",
      lottery: "宝くじに当たる",
      healthier: "もっと健康に",
      peaceful: "穏やかな日々",
    },
    mosaicHint: "ハートをタップして写真を見てね ♡",
    mosaicTileLabel: "写真を見る",
    mosaicPreline: "この小さな思い出はすべてあなたへのもの。",
    formatMosaicTitle: (receiver) => `お誕生日おめでとう、${receiver}。`,
    mosaicSubline: "今日は思いきりお祝いされる日だよ。",
    mosaicCta: "手紙が届いています →",
    photoTapToClose: "タップして閉じる",
    letterKicker: "小さな手紙",
    letterParagraphs: [
      "きれいな言葉を並べるのは苦手だから、素直に書くね。お誕生日おめでとう。",
      "この一年はきっと簡単じゃなかったはず。それでも今日まで歩んできたあなたは本当にすごい。",
      "しっかり食べてぐっすり眠って、少しだけ肩の力を抜いてね。いつでもそばにいるよ。",
    ],
    formatLetterSignature: () => "",
    letterCta: "まだ続きがあるよ →",
    cardKicker: "あなたへ",
    formatCardTitle: (receiver) => `お誕生日おめでとう、${receiver}`,
    formatCardFrom: (sender) => `${sender} より`,
    cardWishMessage: "さっき選んだ願いごとが、今年きっとあなたのもとに届きますように。",
    cardSendWishCta: "空へ願いを送る ✨",
    cardRestartCta: "最初からやり直す",
    skyKicker: "夜空へ",
    skyHeading: "願いを流れ星にのせて",
    skyPromptBefore: "星をタップして、夜空へ願いを届けよう。",
    skyStarAriaLabel: "星をタップして流れ星を飛ばす",
    skySentBadge: "願いが空へ届きました ✨",
    skySentMessage:
      "流れ星にのせた願いは、いつかきっと叶うと言われているよ。今夜からあの星がずっと見守ってくれるはず。",
    skyTapSkyHint: "夜空をタップすると、さらに流れ星が流れます ✧",
    skyBackToCardCta: "カードに戻る",
    musicOnLabel: "音楽: ON",
    musicOffLabel: "音楽: OFF",
  },
  zh: {
    pageTitle: "特别的生日礼物 🎂",
    introHeading: "Happy Birthday",
    formatMonth: (month) => `${month}月`,
    defaultReceiver: "你",
    defaultSender: "我",
    candlePreline: "有一份小小的礼物要送给你…",
    candleHeading: "在打开之前，先吹灭蜡烛吧 🎂",
    candlePromptIdle: "👆 长按烛火直到它熄灭",
    candlePromptHolding: "继续按住…快好了…",
    candleAriaLabel: "长按吹灭蜡烛",
    cakeAlt: "生日蛋糕",
    blackoutLine: "但这一年，你不会一个人走过。",
    wishKicker: "一个心愿",
    wishHeading: "现在…为你的生日许下一个愿望吧。",
    wishes: {
      happier: "更加开心",
      lottery: "中大彩票",
      healthier: "更加健康",
      peaceful: "平安顺遂",
    },
    mosaicHint: "点击爱心查看照片 ♡",
    mosaicTileLabel: "查看照片",
    mosaicPreline: "这些小小的回忆都是为你准备的。",
    formatMosaicTitle: (receiver) => `生日快乐，${receiver}。`,
    mosaicSubline: "今天你值得被好好庆祝。",
    mosaicCta: "有一封信写给你 →",
    photoTapToClose: "点击关闭",
    letterKicker: "一封小信",
    letterParagraphs: [
      "我不太擅长说华丽的话，所以简单写几句：祝你生日快乐。",
      "过去的一年也许并不容易，但你依然走到了今天——你比自己想象中更了不起。",
      "只愿你吃好睡好，少一点烦恼，也记得需要的时候一直有人在这里。",
    ],
    formatLetterSignature: () => "",
    letterCta: "还有惊喜 →",
    cardKicker: "致特别的你",
    formatCardTitle: (receiver) => `生日快乐，${receiver}`,
    formatCardFrom: (sender) => `来自 ${sender}`,
    cardWishMessage: "愿你刚才选下的愿望，今年真的能如约来到你身边。",
    cardSendWishCta: "把心愿寄向星空 ✨",
    cardRestartCta: "从头再来一次",
    skyKicker: "寄向星空",
    skyHeading: "把心愿化作流星",
    skyPromptBefore: "轻触星辰，把你的愿望送进夜空。",
    skyStarAriaLabel: "点击星星许愿",
    skySentBadge: "心愿已经送出 ✨",
    skySentMessage:
      "听说随流星飞去的愿望迟早都会实现。从今晚起，总会有一颗星星替你守住这份心愿。",
    skyTapSkyHint: "点击夜空可以放飞更多流星哦 ✧",
    skyBackToCardCta: "返回贺卡",
    musicOnLabel: "音乐: 开",
    musicOffLabel: "音乐: 关",
  },
  th: {
    pageTitle: "ของขวัญวันเกิดสุดพิเศษ 🎂",
    introHeading: "Happy Birthday",
    formatMonth: (month) => `เดือน ${month}`,
    defaultReceiver: "เธอ",
    defaultSender: "เรา",
    candlePreline: "มีของขวัญเล็ก ๆ รอเธออยู่นะ…",
    candleHeading: "แต่ก่อนเปิด เป่าเทียนกันก่อนนะ 🎂",
    candlePromptIdle: "👆 กดค้างที่เปลวเทียนจนกว่าจะดับ",
    candlePromptHolding: "กดค้างไว้อีกนิด…",
    candleAriaLabel: "กดค้างเพื่อเป่าเทียน",
    cakeAlt: "เค้กวันเกิด",
    blackoutLine: "แต่เธอไม่ได้เดินผ่านปีนี้ไปคนเดียวหรอกนะ",
    wishKicker: "หนึ่งคำอธิษฐาน",
    wishHeading: "ทีนี้… เลือกหนึ่งคำอธิษฐานสำหรับวันเกิดของเธอสิ",
    wishes: {
      happier: "มีความสุขมากขึ้น",
      lottery: "ถูกลอตเตอรี่",
      healthier: "สุขภาพแข็งแรง",
      peaceful: "ใจสงบขึ้น",
    },
    mosaicHint: "แตะที่หัวใจเพื่อดูรูปภาพ ♡",
    mosaicTileLabel: "ดูรูป",
    mosaicPreline: "ความทรงจำเล็ก ๆ เหล่านี้มีไว้ให้เธอทั้งหมดเลย",
    formatMosaicTitle: (receiver) => `สุขสันต์วันเกิดนะ, ${receiver}`,
    mosaicSubline: "วันนี้เธอสมควรได้รับการฉลองที่สุดเลย",
    mosaicCta: "มีจดหมายถึงเธอด้วยนะ →",
    photoTapToClose: "แตะเพื่อปิด",
    letterKicker: "จดหมายฉบับน้อย",
    letterParagraphs: [
      "เราไม่ค่อยเก่งคำพูดสวยหรูเท่าไร เลยเขียนแบบเรียบง่ายนะ: สุขสันต์วันเกิดนะเธอ",
      "ปีที่ผ่านมาคงไม่ง่ายเลย แต่เธอก็ยังเดินมาจนถึงวันนี้ได้ — เธอเก่งกว่าที่คิดไว้มากเลยนะ",
      "ขอแค่เธอกินอิ่มนอนหลับ กังวลน้อยลงอีกนิด และจำไว้ว่ามีคนอยู่ตรงนี้เสมอเวลาเธอต้องการ",
    ],
    formatLetterSignature: () => "",
    letterCta: "ยังมีอีกนะ →",
    cardKicker: "สำหรับเธอ",
    formatCardTitle: (receiver) => `สุขสันต์วันเกิด, ${receiver}`,
    formatCardFrom: (sender) => `จาก ${sender}`,
    cardWishMessage:
      "ขอให้คำอธิษฐานที่เธอเลือกเมื่อกี้เดินทางมาหาเธอได้จริงในปีนี้นะ",
    cardSendWishCta: "ส่งคำอธิษฐานขึ้นฟ้า ✨",
    cardRestartCta: "เริ่มต้นใหม่อีกครั้ง",
    skyKicker: "สู่ท้องฟ้า",
    skyHeading: "เปลี่ยนคำอธิษฐานเป็นดาวตก",
    skyPromptBefore: "แตะที่ดวงดาวเพื่อส่งคำอธิษฐานขึ้นสู่ท้องฟ้ายามค่ำคืน",
    skyStarAriaLabel: "แตะเพื่อส่งดาวตก",
    skySentBadge: "ส่งคำอธิษฐานออกไปแล้ว ✨",
    skySentMessage:
      "เขาว่ากันว่าคำอธิษฐานที่ฝากไปกับดาวตกสักวันจะเป็นจริง จากคืนนี้ไปจะมีดวงดาวคอยรักษาคำขอนั้นให้เธอนะ",
    skyTapSkyHint: "แตะที่ท้องฟ้าเพื่อปล่อยดาวตกเพิ่มได้นะ ✧",
    skyBackToCardCta: "กลับไปที่การ์ด",
    musicOnLabel: "เพลง: เปิด",
    musicOffLabel: "เพลง: ปิด",
  },
  de: {
    pageTitle: "Ein besonderes Geburtstagsgeschenk 🎂",
    introHeading: "Happy Birthday",
    formatMonth: (month) => DE_MONTHS[(month - 1) % 12] ?? `Monat ${month}`,
    defaultReceiver: "Du",
    defaultSender: "Ich",
    candlePreline: "Hier wartet ein kleines Geschenk auf dich…",
    candleHeading: "Aber puste zuerst die Kerze aus, bevor du es öffnest 🎂",
    candlePromptIdle: "👆 Halte die Kerze gedrückt, bis sie ausgeht",
    candlePromptHolding: "weiter halten… gleich geschafft…",
    candleAriaLabel: "Gedrückt halten, um die Kerze auszupusten",
    cakeAlt: "Geburtstagstorte",
    blackoutLine: "aber du gehst nicht allein durch dieses Jahr.",
    wishKicker: "EIN WUNSCH",
    wishHeading: "Wähle nun einen Wunsch für deinen Geburtstag.",
    wishes: {
      happier: "Glücklicher",
      lottery: "Im Lotto gewinnen",
      healthier: "Gesünder",
      peaceful: "Mehr innere Ruhe",
    },
    mosaicHint: "Tippe auf das Herz, um Fotos zu sehen ♡",
    mosaicTileLabel: "Foto ansehen",
    mosaicPreline: "All diese kleinen Erinnerungen sind für dich.",
    formatMosaicTitle: (receiver) => `Alles Gute zum Geburtstag, ${receiver}.`,
    mosaicSubline: "Heute solltest du unbedingt gefeiert werden.",
    mosaicCta: "Es gibt einen Brief für dich →",
    photoTapToClose: "Zum Schließen tippen",
    letterKicker: "EIN KLEINER BRIEF",
    letterParagraphs: [
      "Ich bin nicht gut in großen Reden, darum sage ich es einfach: Alles Gute zum Geburtstag.",
      "Das letzte Jahr war sicher nicht leicht, und doch stehst du heute hier — stärker, als du denkst.",
      "Ich wünsche dir gutes Essen, erholsamen Schlaf, weniger Sorgen und das Wissen, dass immer jemand für dich da ist.",
    ],
    formatLetterSignature: () => "",
    letterCta: "Es geht noch weiter →",
    cardKicker: "FÜR DICH",
    formatCardTitle: (receiver) => `Alles Gute, ${receiver}`,
    formatCardFrom: (sender) => `von ${sender}`,
    cardWishMessage:
      "Möge der Wunsch, den du eben gewählt hast, in diesem Jahr seinen Weg zu dir finden.",
    cardSendWishCta: "Wunsch in den Himmel senden ✨",
    cardRestartCta: "Von vorne beginnen",
    skyKicker: "IN DEN HIMMEL",
    skyHeading: "Verwandle deinen Wunsch in eine Sternschnuppe",
    skyPromptBefore: "Tippe auf den Stern, um deinen Wunsch in den Nachthimmel zu schicken.",
    skyStarAriaLabel: "Stern antippen, um eine Sternschnuppe zu starten",
    skySentBadge: "Dein Wunsch wurde gesendet ✨",
    skySentMessage:
      "Man sagt, Wünsche auf Sternschnuppen gehen irgendwann in Erfüllung. Ab heute Nacht bewahrt ein Stern deinen Wunsch.",
    skyTapSkyHint: "Tippe in den Himmel für weitere Sternschnuppen ✧",
    skyBackToCardCta: "Zurück zur Karte",
    musicOnLabel: "Musik: An",
    musicOffLabel: "Musik: Aus",
  },
  fr: {
    pageTitle: "Un Cadeau d'Anniversaire Spécial 🎂",
    introHeading: "Happy Birthday",
    formatMonth: (month) => FR_MONTHS[(month - 1) % 12] ?? `Mois ${month}`,
    defaultReceiver: "Toi",
    defaultSender: "Moi",
    candlePreline: "Un petit cadeau t'attend ici…",
    candleHeading: "Mais avant de l'ouvrir, souffle d'abord la bougie 🎂",
    candlePromptIdle: "👆 Appuie et maintiens sur la bougie jusqu'à ce qu'elle s'éteigne",
    candlePromptHolding: "maintiens encore… presque…",
    candleAriaLabel: "Appuyer et maintenir pour souffler la bougie",
    cakeAlt: "Gâteau d'anniversaire",
    blackoutLine: "mais tu ne traverseras pas cette année seul(e).",
    wishKicker: "UN VŒU",
    wishHeading: "Maintenant… choisis un vœu pour ton anniversaire.",
    wishes: {
      happier: "Plus heureux",
      lottery: "Gagner au loto",
      healthier: "En meilleure santé",
      peaceful: "Plus serein",
    },
    mosaicHint: "Touche le cœur pour voir les photos ♡",
    mosaicTileLabel: "Voir la photo",
    mosaicPreline: "Tous ces petits souvenirs sont pour toi.",
    formatMosaicTitle: (receiver) => `Joyeux Anniversaire, ${receiver}.`,
    mosaicSubline: "Aujourd'hui, tu mérites d'être célébré(e).",
    mosaicCta: "Il y a une lettre pour toi →",
    photoTapToClose: "Toucher pour fermer",
    letterKicker: "UNE PETITE LETTRE",
    letterParagraphs: [
      "Je ne suis pas très doué pour les grands discours, alors je fais simple : joyeux anniversaire.",
      "L'année passée n'a sans doute pas été facile, mais tu es arrivé(e) jusqu'à aujourd'hui — bien plus fort(e) que tu ne le crois.",
      "Je te souhaite juste de bien manger, de bien dormir, de moins t'inquiéter et de garder quelqu'un près de toi quand tu en as besoin.",
    ],
    formatLetterSignature: () => "",
    letterCta: "Il y a encore une surprise →",
    cardKicker: "POUR TOI",
    formatCardTitle: (receiver) => `Joyeux Anniversaire, ${receiver}`,
    formatCardFrom: (sender) => `de ${sender}`,
    cardWishMessage:
      "Puisse le vœu que tu viens de choisir trouver vraiment son chemin jusqu'à toi cette année.",
    cardSendWishCta: "Envoyer le vœu au ciel ✨",
    cardRestartCta: "Recommencer depuis le début",
    skyKicker: "VERS LE CIEL",
    skyHeading: "Transforme ton vœu en étoile filante",
    skyPromptBefore: "Touche l'étoile pour envoyer ton vœu dans la nuit.",
    skyStarAriaLabel: "Toucher l'étoile pour lancer une étoile filante",
    skySentBadge: "Ton vœu a été envoyé ✨",
    skySentMessage:
      "On dit que les vœux portés par les étoiles filantes finissent par se réaliser. Dès ce soir, une étoile veille sur le tien.",
    skyTapSkyHint: "Touche le ciel pour lancer d'autres étoiles filantes ✧",
    skyBackToCardCta: "Retour à la carte",
    musicOnLabel: "Musique : Oui",
    musicOffLabel: "Musique : Non",
  },
  es: {
    pageTitle: "Un Regalo de Cumpleaños Especial 🎂",
    introHeading: "Happy Birthday",
    formatMonth: (month) => ES_MONTHS[(month - 1) % 12] ?? `Mes ${month}`,
    defaultReceiver: "Ti",
    defaultSender: "Mí",
    candlePreline: "Hay un pequeño regalo esperando por ti…",
    candleHeading: "Pero antes de abrirlo, apaga la vela primero 🎂",
    candlePromptIdle: "👆 Mantén presionada la vela hasta que se apague",
    candlePromptHolding: "sigue manteniendo… ya casi…",
    candleAriaLabel: "Mantener presionado para apagar la vela",
    cakeAlt: "Pastel de cumpleaños",
    blackoutLine: "pero no caminarás por este año en soledad.",
    wishKicker: "UN DESEO",
    wishHeading: "Ahora… elige un deseo para tu cumpleaños.",
    wishes: {
      happier: "Más feliz",
      lottery: "Ganar la lotería",
      healthier: "Más saludable",
      peaceful: "Más en paz",
    },
    mosaicHint: "Toca el corazón para ver las fotos ♡",
    mosaicTileLabel: "Ver foto",
    mosaicPreline: "Todos estos pequeños recuerdos son para ti.",
    formatMosaicTitle: (receiver) => `Feliz Cumpleaños, ${receiver}.`,
    mosaicSubline: "Hoy mereces que te celebren.",
    mosaicCta: "Hay una carta para ti →",
    photoTapToClose: "Toca para cerrar",
    letterKicker: "UNA PEQUEÑA CARTA",
    letterParagraphs: [
      "No se me dan bien las grandes palabras, así que seré breve: feliz cumpleaños.",
      "El año pasado seguramente no fue fácil, pero aun así llegaste hasta hoy — mucho más fuerte de lo que crees.",
      "Solo espero que comas bien, descanses, te preocupes un poco menos y recuerdes que siempre habrá alguien aquí cuando lo necesites.",
    ],
    formatLetterSignature: () => "",
    letterCta: "Aún hay más →",
    cardKicker: "PARA TI",
    formatCardTitle: (receiver) => `Feliz Cumpleaños, ${receiver}`,
    formatCardFrom: (sender) => `de ${sender}`,
    cardWishMessage:
      "Ojalá el deseo que elegiste hace un momento encuentre su camino hacia ti este año.",
    cardSendWishCta: "Enviar deseo al cielo ✨",
    cardRestartCta: "Volver a empezar",
    skyKicker: "AL CIELO",
    skyHeading: "Convierte tu deseo en estrella fugaz",
    skyPromptBefore: "Toca la estrella para enviar tu deseo al cielo nocturno.",
    skyStarAriaLabel: "Toca la estrella para lanzar una estrella fugaz",
    skySentBadge: "Tu deseo ha sido enviado ✨",
    skySentMessage:
      "Dicen que los deseos que viajan con estrellas fugaces terminan cumpliéndose. Desde esta noche, una estrella cuidará el tuyo.",
    skyTapSkyHint: "Toca el cielo para lanzar más estrellas fugaces ✧",
    skyBackToCardCta: "Volver a la tarjeta",
    musicOnLabel: "Música: Sí",
    musicOffLabel: "Música: No",
  },
};
