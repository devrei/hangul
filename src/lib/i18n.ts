import { lessons, type Lesson } from "./lessons";

export const locales = ["en", "ko", "tl", "es-mx", "ceb"] as const;
export const translatedLocales = ["ko", "tl", "es-mx", "ceb"] as const;

export type Locale = (typeof locales)[number];
export type TranslatedLocale = (typeof translatedLocales)[number];
export type LessonSlug = Lesson["slug"];

export const localeInfo: Record<Locale, { label: string; htmlLang: string; ogLocale: string }> = {
  en: { label: "English", htmlLang: "en", ogLocale: "en_US" },
  ko: { label: "한국어", htmlLang: "ko", ogLocale: "ko_KR" },
  tl: { label: "Tagalog", htmlLang: "tl", ogLocale: "tl_PH" },
  "es-mx": { label: "Español (México)", htmlLang: "es-MX", ogLocale: "es_MX" },
  ceb: { label: "Cebuano", htmlLang: "ceb", ogLocale: "ceb_PH" },
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localePath(locale: Locale, path = "/") {
  if (locale === "en") return path;
  return `/${locale}${path === "/" ? "" : path}`;
}

export type BuilderCopy = {
  startingSound: string;
  vowel: string;
  finalSound: string;
  optional: string;
  yourSyllable: string;
  noFinal: string;
  open: string;
  explanationOpen: string;
  explanationFinal: string;
  reset: string;
  hear: string;
};

export type UiCopy = {
  skipToContent: string;
  composedSyllable: string;
  switchToLightTheme: string;
  switchToDarkTheme: string;
  homeAria: string;
  mainNavigation: string;
  lessonNavigation: string;
  language: string;
  hearExample: string;
  playing: string;
  deviceVoice: string;
  audioUnavailable: string;
  audioNote: string;
  reference: string;
  checkYourself: string;
  keepThis: string;
  source: string;
  previous: string;
  next: string;
  practice: string;
  buildBlock: string;
  shareLesson: string;
  linkCopied: string;
  copyError: string;
};

type HomeCopy = {
  tryIt: string;
  learningPath: string;
  progress: string;
  eyebrow: string;
  heroLead: string;
  heroAccent: string;
  intro: string;
  primaryAction: string;
  orbit: [string, string, string];
  orbitCaption: [string, string];
  builderKicker: string;
  builderTitle: string;
  builderIntro: string;
  principles: [string, string, string];
  pathKicker: string;
  pathTitle: [string, string];
  pathIntro: string;
  cards: Array<{ title: string; description: string }>;
  footer: string;
  ai: { link: string; kicker: string; title: string; text: string; action: string };
};

type LessonCopy = {
  name: string;
  eyebrow: string;
  title: string;
  summary: string;
  exampleDetails: [string, string, string, string];
  takeaway: string;
  reference: {
    title: string;
    introduction: string;
    groups: Array<{ label: string; note: string; letters?: string }>;
  };
  patterns: Array<{ label: string; title: string; explanation: string }>;
  practice: { prompt: string; hint: string; explanation: string };
  sourceLabel: string;
};

export type Dictionary = {
  home: HomeCopy;
  builder: BuilderCopy;
  ui: UiCopy;
  lessons?: Record<LessonSlug, LessonCopy>;
  disclaimer: string;
};

const english: Dictionary = {
  home: {
    tryIt: "Try it",
    learningPath: "Learning path",
    progress: "0 syllables learned",
    eyebrow: "The Korean alphabet, made visible",
    heroLead: "Don't memorize Hangul.",
    heroAccent: "See how it fits together.",
    intro: "Hangul is not a wall of symbols. It is a small, logical alphabet arranged into syllable blocks. Build one and the pattern clicks.",
    primaryAction: "Build your first syllable",
    orbit: ["consonant", "vowel", "final"],
    orbitCaption: ["three letters", "one syllable"],
    builderKicker: "Try the system",
    builderTitle: "Letters snap into a block.",
    builderIntro: "Choose a starting consonant and a vowel. Add a final consonant when you are ready.",
    principles: ["basic letters", "visual system", "romanization required"],
    pathKicker: "A short path to reading",
    pathTitle: ["Learn the logic,", "then lose the hints."],
    pathIntro: "The course moves from shape to sound to instant recognition. Every lesson earns its place.",
    cards: [
      { title: "Meet the consonants", description: "Learn each shape through the mouth position that inspired it." },
      { title: "Place the vowels", description: "See how sky, earth, and person became a small visual system." },
      { title: "Build real syllables", description: "Combine letters into blocks, then read your first Korean words." },
    ],
    footer: "Slowly, clearly—one block at a time.",
    ai: { link: "AI test", kicker: "An experiment", title: "Can AI spell Korean?", text: "We asked a language model about the letters inside syllable blocks and about everyday spelling. Code checked every answer; see each one it got wrong.", action: "See the results" },
  },
  builder: {
    startingSound: "Starting sound", vowel: "Vowel", finalSound: "Final sound", optional: "optional",
    yourSyllable: "Your syllable", noFinal: "no final", open: "open",
    explanationOpen: "{initial} begins the block, and {vowel} gives it a voice.",
    explanationFinal: "{initial} begins the block, {vowel} gives it a voice, and {final} closes it.",
    reset: "Reset to 가", hear: "Hear {syllable}",
  },
  ui: {
    skipToContent: "Skip to content", composedSyllable: "Composed syllable: {syllable}",
    switchToLightTheme: "Switch to light theme", switchToDarkTheme: "Switch to dark theme",
    homeAria: "Hangul home", mainNavigation: "Main navigation", lessonNavigation: "Hangul lessons", language: "Language",
    hearExample: "Hear example", playing: "Playing", deviceVoice: "Play with your device's Korean voice",
    audioUnavailable: "Speech is unavailable in this browser",
    audioNote: "Audio previews use your device's Korean voice, so voice quality varies by browser and operating system.",
    reference: "Reference", checkYourself: "Check yourself", keepThis: "Keep this", source: "Source",
    previous: "Previous", next: "Next", practice: "Practice", buildBlock: "Build a block",
    shareLesson: "Share lesson", linkCopied: "Link copied", copyError: "Copy the URL from your browser",
  },
  disclaimer: "Korean, Tagalog, Mexican Spanish, and Cebuano translations are AI-generated for convenience.",
};

const korean: Dictionary = {
  home: {
    tryIt: "직접 해보기", learningPath: "학습 순서", progress: "배운 음절 0개", eyebrow: "눈으로 이해하는 한국어 문자",
    heroLead: "한글을 외우지 마세요.", heroAccent: "짜임새를 눈으로 익혀 보세요.",
    intro: "한글은 기호가 빽빽한 벽이 아닙니다. 작은 규칙을 가진 문자들이 음절 블록으로 모이는 논리적인 글자입니다. 하나를 직접 만들어 보면 원리가 보입니다.",
    primaryAction: "첫 음절 만들기", orbit: ["자음", "모음", "받침"], orbitCaption: ["세 글자", "한 음절"],
    builderKicker: "원리 체험하기", builderTitle: "글자가 한 블록에 맞춰집니다.",
    builderIntro: "첫 자음과 모음을 고르세요. 익숙해지면 받침도 더해 보세요.",
    principles: ["기본 글자", "시각적 체계", "필요한 로마자 표기"], pathKicker: "읽기로 가는 짧은 길",
    pathTitle: ["원리를 익히고,", "힌트는 내려놓으세요."],
    pathIntro: "모양에서 소리로, 다시 즉각적인 인식으로 나아갑니다. 모든 수업에는 분명한 이유가 있습니다.",
    cards: [
      { title: "자음 만나기", description: "각 모양의 바탕이 된 발음 기관의 위치로 자음을 익힙니다." },
      { title: "모음 놓기", description: "하늘, 땅, 사람이 어떻게 작은 시각 체계가 되었는지 살펴봅니다." },
      { title: "진짜 음절 만들기", description: "글자를 블록으로 합치고 첫 한국어 단어를 읽어 봅니다." },
    ], footer: "천천히, 또렷하게—한 음절씩.",
    ai: { link: "AI 실험", kicker: "실험", title: "AI는 한글을 바르게 쓸까?", text: "언어 모델에게 음절 블록 속 글자와 자주 틀리는 맞춤법을 물었습니다. 모든 답은 코드로 채점했고, 틀린 답도 모두 보여 줍니다. (영어 페이지)", action: "결과 보기" },
  },
  builder: {
    startingSound: "첫소리", vowel: "모음", finalSound: "받침", optional: "선택", yourSyllable: "만든 음절",
    noFinal: "받침 없음", open: "열린 소리", explanationOpen: "첫소리는 {initial}, 모음은 {vowel}입니다.",
    explanationFinal: "첫소리는 {initial}, 모음은 {vowel}, 받침은 {final}입니다.", reset: "가로 초기화", hear: "{syllable} 듣기",
  },
  ui: {
    skipToContent: "본문으로 건너뛰기", composedSyllable: "만든 음절: {syllable}",
    switchToLightTheme: "밝은 테마로 전환", switchToDarkTheme: "어두운 테마로 전환",
    homeAria: "한글 홈", mainNavigation: "주요 메뉴", lessonNavigation: "한글 수업", language: "언어",
    hearExample: "예시 듣기", playing: "재생 중", deviceVoice: "기기의 한국어 음성으로 듣기",
    audioUnavailable: "이 브라우저에서는 음성을 사용할 수 없습니다",
    audioNote: "음성 예시는 기기의 한국어 음성을 사용하므로 브라우저와 운영체제에 따라 품질이 다를 수 있습니다.",
    reference: "한눈에 보기", checkYourself: "확인 문제", keepThis: "기억하세요", source: "출처",
    previous: "이전", next: "다음", practice: "연습", buildBlock: "블록 만들기",
    shareLesson: "수업 공유", linkCopied: "링크를 복사했습니다", copyError: "브라우저에서 주소를 복사해 주세요",
  },
  disclaimer: "한국어, 타갈로그어, 멕시코 스페인어, 세부아노어 번역은 편의를 위해 AI로 생성되었습니다.",
  lessons: {
    consonants: {
      name: "자음", eyebrow: "모양부터 시작하기", title: "자음은 입안에서 시작됩니다.",
      summary: "한글의 기본 자음은 발음 기관을 본뜬 그림입니다. 선의 모양은 소리를 낼 때 혀, 이, 목이 어떻게 움직이는지 보여 줍니다.",
      exampleDetails: ["혀뿌리가 연구개 쪽으로 올라갑니다.", "혀끝이 윗니 뒤쪽의 잇몸에 닿습니다.", "단순한 네모는 다문 입술의 모양을 나타냅니다.", "뾰족한 모양은 서로 맞닿는 이의 가장자리를 떠올리게 합니다."],
      takeaway: "한글 자음은 임의의 기호가 아니라 눈으로 보고 몸으로 느낄 수 있는 소리입니다.",
      reference: { title: "자음 체계 전체를 살펴보세요.", introduction: "다섯 기본 모양은 발음 기관을 나타냅니다. 관련된 소리는 같은 모양에 획을 더해 거센소리를 만들거나 글자를 겹쳐 된소리를 만듭니다.", groups: [
        { label: "기본 모양", note: "혀, 입술, 이, 목" }, { label: "예사소리", note: "표시가 더해지지 않은 장애음" },
        { label: "거센소리", note: "공기를 더 세게 내보내는 소리" }, { label: "된소리", note: "예사소리를 겹쳐 적는 소리" },
        { label: "울림소리와 ㅎ", note: "비음, 유음, 성문음" },
      ] },
      patterns: [
        { label: "한 가족, 세 가지 세기", title: "모양이 소리의 관계를 보여 줍니다.", explanation: "예사소리와 거센소리, 된소리를 비교해 보세요. 소리는 달라져도 공통된 뼈대가 같은 계열임을 알려 줍니다." },
        { label: "위치가 중요해요", title: "로마자는 힌트일 뿐입니다.", explanation: "ㄱ, ㄷ, ㅂ은 모음 앞에서 흔히 g, d, b로 적지만 단어 끝에서는 k, t, p로 적습니다. 라틴 문자 표기를 정확한 소리로 여기지 말고 맥락 속 한국어 소리를 익히세요." },
      ],
      practice: { prompt: "다문 입술을 본뜬 기본 자음은 무엇일까요?", hint: "안쪽에 공간을 둘러싼 모양을 찾아보세요.", explanation: "네모난 윤곽은 ㅁ 소리를 낼 때 윗입술과 아랫입술이 맞닿는 모습을 나타냅니다." },
      sourceLabel: "제자 원리 · 국립국어원",
    },
    vowels: {
      name: "모음", eyebrow: "방향 찾기", title: "모음이 블록의 방향을 정합니다.",
      summary: "현대 모음은 모두 세로획과 가로획에서 자랍니다. 모음의 방향에 따라 자음이 옆에 놓일지 위에 놓일지가 정해집니다.",
      exampleDetails: ["세로 모음: 자음이 왼쪽에 놓입니다.", "짧은 획의 방향이 바뀌면서 소리도 달라집니다.", "가로 모음: 자음이 위에 놓입니다.", "짧은 획이 아래를 향해 ㅗ와 짝을 이룹니다."],
      takeaway: "먼저 모음의 방향을 살피면 음절의 배치는 자연스럽게 따라옵니다.",
      reference: { title: "기본 열 글자가 더 큰 체계를 만듭니다.", introduction: "현대 한글에는 열 개의 기본 모음이 있습니다. 획을 더하거나 기본 모양을 합친 열한 모음까지 더하면 표준 한국어의 모음 글자는 모두 21개입니다.", groups: [
        { label: "기본 세로 모음", note: "자음이 왼쪽에 놓임" }, { label: "기본 가로 모음", note: "자음이 위에 놓임" },
        { label: "획을 더한 세로 모음", note: "긴 획 하나를 더해 구별" }, { label: "결합 모음", note: "두세 기본 모양이 한 모음 자리를 공유" },
      ] },
      patterns: [
        { label: "y 반모음 더하기", title: "짧은 획 하나가 첫소리를 바꿉니다.", explanation: "단순 모음의 짧은 획을 두 개로 만들면 소리 앞에 y가 붙습니다. 모양의 관계가 규칙적으로 드러납니다." },
        { label: "조각 합치기", title: "겹모음도 한 자리를 차지합니다.", explanation: "ㅘ와 ㅝ처럼 합쳐진 모양은 하나의 모음 단위로 읽습니다. 획에는 결합 전의 단순 모음이 그대로 남아 있습니다." },
      ],
      practice: { prompt: "자음을 위에 놓이게 하는 모음은 무엇일까요?", hint: "중심 획이 가로로 놓인 모음을 고르세요.", explanation: "가로 모음은 아래쪽으로 블록을 쌓으므로 ㄱ과 ㅗ는 옆이 아니라 위아래로 만나 고가 됩니다." },
      sourceLabel: "모음 제자 원리 · 국립국어원",
    },
    syllables: {
      name: "한글", eyebrow: "블록 전체 읽기", title: "글자가 하나의 시각적 리듬이 됩니다.",
      summary: "한국어는 네모난 음절 블록으로 적습니다. 초성, 중성, 선택적인 종성 순서로 각 블록의 소리를 읽으세요.",
      exampleDetails: ["세로 모음에서는 ㄱ이 왼쪽, ㅏ가 오른쪽에 놓입니다.", "가로 모음에서는 ㄱ이 위, ㅗ가 아래에 놓입니다.", "받침이라 부르는 마지막 ㄴ이 블록의 바닥을 이룹니다.", "배치가 달라도 세 단계의 읽기 순서는 같습니다."],
      takeaway: "블록은 네모나지만 소리는 언제나 단순한 순서로 흐릅니다.",
      reference: { title: "모든 블록에는 같은 문법이 있습니다.", introduction: "현대 음절에는 언제나 초성과 중성이 있고 종성인 받침이 올 수도 있습니다. 유니코드도 같은 세 자리를 이용해 현대 한글 음절을 부호화합니다.", groups: [
        { label: "초성", letters: "19가지", note: "자음이 음절을 시작함" }, { label: "중성", letters: "21가지", note: "모음이 블록의 배치를 정함" },
        { label: "종성", letters: "28가지 상태", note: "받침 없음 또는 27개 받침" }, { label: "현대 음절 조합", letters: "11,172개", note: "19 × 21 × 28개의 완성형 음절" },
      ] },
      patterns: [
        { label: "배치는 달라도 순서는 같아요", title: "그림 방향이 아니라 소리를 따라가세요.", explanation: "세로 모음은 왼쪽에서 오른쪽으로, 가로 모음은 위에서 아래로 쌓입니다. 겹모음은 두 방향을 함께 쓸 수 있지만 초성, 중성, 종성 순서로 읽습니다." },
        { label: "블록의 바닥", title: "받침이 음절을 닫습니다.", explanation: "선택적인 마지막 자음은 초성과 중성 아래에 놓입니다. 첫소리로 날 때보다 보통 더 짧고 약하게 끝납니다." },
      ],
      practice: { prompt: "ㅎ, ㅏ, ㄴ을 읽는 순서로 놓아 보세요.", hint: "초성으로 시작하고 모음을 더한 뒤 바닥을 닫으세요.", explanation: "ㅎ이 시작하고 ㅏ가 오른쪽에 놓이며 마지막 ㄴ이 아래에 자리합니다. 셋이 모여 한이 됩니다." },
      sourceLabel: "한글 음절 · 유니코드 표준",
    },
  },
};

const tagalog: Dictionary = {
  home: {
    tryIt: "Subukan", learningPath: "Landas ng pag-aaral", progress: "0 pantig ang natutuhan", eyebrow: "Ang alpabetong Koreano, nakikita ang sistema",
    heroLead: "Huwag lang kabisaduhin ang Hangul.", heroAccent: "Tingnan kung paano ito nabubuo.",
    intro: "Ang Hangul ay hindi pader ng mga simbolo. Isa itong maliit at lohikal na alpabeto na inaayos bilang mga bloke ng pantig. Bumuo ng isa at lilinaw ang padron.",
    primaryAction: "Buuin ang una mong pantig", orbit: ["katinig", "patinig", "pangwakas"], orbitCaption: ["tatlong titik", "isang pantig"],
    builderKicker: "Subukan ang sistema", builderTitle: "Nagsasama ang mga titik sa isang bloke.",
    builderIntro: "Pumili ng panimulang katinig at patinig. Magdagdag ng pangwakas na katinig kapag handa ka na.",
    principles: ["batayang titik", "biswal na sistema", "romanization na kailangan"], pathKicker: "Maikling landas tungo sa pagbasa",
    pathTitle: ["Aralin ang lohika,", "saka alisin ang mga gabay."],
    pathIntro: "Mula sa hugis tungo sa tunog at mabilis na pagkilala. May malinaw na silbi ang bawat aralin.",
    cards: [
      { title: "Kilalanin ang mga katinig", description: "Aralin ang bawat hugis sa pamamagitan ng posisyon ng bibig na pinagmulan nito." },
      { title: "Ilagay ang mga patinig", description: "Tingnan kung paano naging maliit na biswal na sistema ang langit, lupa, at tao." },
      { title: "Bumuo ng tunay na mga pantig", description: "Pagsamahin ang mga titik sa mga bloke at basahin ang una mong salitang Koreano." },
    ], footer: "Dahan-dahan at malinaw—isang bloke bawat hakbang.",
    ai: { link: "Pagsubok sa AI", kicker: "Isang eksperimento", title: "Marunong bang magbaybay ng Korean ang AI?", text: "Tinanong namin ang isang language model tungkol sa mga titik sa loob ng mga bloke ng pantig at sa karaniwang baybay. Code ang nagsuri sa bawat sagot; tingnan ang bawat mali nito. (Nasa Ingles ang pahina.)", action: "Tingnan ang resulta" },
  },
  builder: {
    startingSound: "Panimulang tunog", vowel: "Patinig", finalSound: "Pangwakas na tunog", optional: "opsyonal",
    yourSyllable: "Pantig mo", noFinal: "walang pangwakas", open: "bukas", explanationOpen: "Nagsisimula ang bloke sa {initial}, at binibigyan ito ng patinig na {vowel}.",
    explanationFinal: "Nagsisimula ang bloke sa {initial}, binibigyan ito ng patinig na {vowel}, at isinasara ng {final}.", reset: "Ibalik sa 가", hear: "Pakinggan ang {syllable}",
  },
  ui: {
    skipToContent: "Lumaktaw sa nilalaman", composedSyllable: "Nabuong pantig: {syllable}",
    switchToLightTheme: "Lumipat sa maliwanag na tema", switchToDarkTheme: "Lumipat sa madilim na tema",
    homeAria: "Pangunahing pahina ng Hangul", mainNavigation: "Pangunahing nabigasyon", lessonNavigation: "Mga aralin sa Hangul", language: "Wika",
    hearExample: "Pakinggan", playing: "Tumutugtog", deviceVoice: "Pakinggan gamit ang Korean voice ng device",
    audioUnavailable: "Walang speech synthesis sa browser na ito", audioNote: "Ginagamit ng mga audio preview ang Korean voice ng iyong device, kaya nag-iiba ang kalidad ayon sa browser at operating system.",
    reference: "Sanggunian", checkYourself: "Subukan ang sarili", keepThis: "Tandaan", source: "Pinagmulan",
    previous: "Nakaraan", next: "Susunod", practice: "Magsanay", buildBlock: "Bumuo ng bloke",
    shareLesson: "Ibahagi ang aralin", linkCopied: "Nakopya ang link", copyError: "Kopyahin ang URL mula sa browser",
  },
  disclaimer: "Ang mga salin sa Korean, Tagalog, Mexican Spanish, at Cebuano ay ginawa ng AI para sa kaginhawaan.",
  lessons: {
    consonants: {
      name: "Katinig", eyebrow: "Magsimula sa hugis", title: "Nagsisimula sa bibig ang mga katinig.",
      summary: "Ang mga batayang katinig ng Hangul ay parang mga diagram. Ipinahihiwatig ng mga guhit kung ano ang ginagawa ng dila, ngipin, at lalamunan kapag binibigkas ang tunog.",
      exampleDetails: ["Umaangat ang likod ng dila patungo sa malambot na ngalangala.", "Umaabot ang dulo ng dila sa bahaging nasa likod ng mga ngipin sa itaas.", "Ipinapakita ng payak na parisukat ang hugis ng nakasarang mga labi.", "Ipinapaalala ng matulis na hugis ang nagtatagpong gilid ng mga ngipin."],
      takeaway: "Ang katinig sa Hangul ay tunog na nakikita at nararamdaman, hindi basta markang walang dahilan.",
      reference: { title: "Tingnan ang buong sistema ng mga katinig.", introduction: "Inilalarawan ng limang pangunahing hugis ang mga sangkap sa pagbigkas. Ginagamit muli ng magkakaugnay na tunog ang mga hugis na ito, nagdaragdag ng guhit para sa aspirasyon o nagdodoble ng titik para sa tensiyon.", groups: [
        { label: "Pangunahing hugis", note: "dila, labi, ngipin, at lalamunan" }, { label: "Payak na tunog", note: "seryeng walang dagdag na marka" },
        { label: "Aspirated na tunog", note: "mas malakas na paglabas ng hangin" }, { label: "Tense na tunog", note: "isinasulat sa pagdodoble ng payak na titik" },
        { label: "Sonorant at h", note: "tunog na nasal, liquid, at glottal" },
      ] },
      patterns: [
        { label: "Isang pamilya, tatlong lakas", title: "Ipinakikita ng hugis ang ugnayan.", explanation: "Ihambing ang bawat payak na katinig sa aspirated at tense na kapareha nito. Nagbabago ang tunog, ngunit ipinakikita ng iisang balangkas na magkakaugnay sila." },
        { label: "Mahalaga ang posisyon", title: "Gabay lamang ang Romanong titik.", explanation: "Karaniwang isinusulat ang ㄱ, ㄷ, at ㅂ bilang g, d, at b bago ang patinig, ngunit k, t, at p sa dulo ng salita. Aralin ang tunog na Koreano sa konteksto at huwag ituring na eksakto ang Latin na baybay." },
      ], practice: { prompt: "Aling pangunahing katinig ang larawan ng nakasarang mga labi?", hint: "Hanapin ang hugis na nakapalibot sa isang espasyo.", explanation: "Kinakatawan ng parisukat na balangkas ang pagtatagpo ng itaas at ibabang labi para sa tunog na m." },
      sourceLabel: "Mga prinsipyo sa pagbuo ng titik · National Institute of Korean Language",
    },
    vowels: {
      name: "Patinig", eyebrow: "Hanapin ang direksiyon", title: "Ang mga patinig ang nagbibigay ng direksiyon sa bloke.",
      summary: "Nagmula ang bawat makabagong patinig sa patayo at pahigang guhit. Ang oryentasyon nito ang nagtatakda kung katabi o nasa ibabaw ang katinig.",
      exampleDetails: ["Patayong patinig: napupunta sa kaliwa nito ang katinig.", "Lumalipat ng panig ang maikling guhit at nagbabago ang tunog.", "Pahigang patinig: napupunta sa ibabaw nito ang katinig.", "Nakaturo pababa ang maikling guhit, kabaligtaran ng ㅗ."],
      takeaway: "Pansinin muna ang direksiyon ng patinig; kusang susunod ang ayos ng pantig.",
      reference: { title: "Sampung batayan ang bumubuo sa mas malaking set.", introduction: "May sampung batayang titik-patinig ang makabagong Hangul. Labing-isa pa ang ginagawa sa pagdagdag ng guhit o pagsasama ng batayang hugis, kaya 21 lahat ang patinig sa Standard Korean.", groups: [
        { label: "Batayang patayo", note: "nasa kaliwa ang katinig" }, { label: "Batayang pahiga", note: "nasa ibabaw ang katinig" },
        { label: "Dinagdagang patayo", note: "ikinakabit ang ikalawang mahabang guhit" }, { label: "Pinagsamang anyo", note: "dalawa o tatlong hugis sa isang puwesto ng patinig" },
      ] },
      patterns: [
        { label: "Idagdag ang y glide", title: "Binabago ng ikalawang maikling guhit ang simula.", explanation: "Sistematiko ang ugnayang biswal: doblehin ang maikling guhit ng payak na patinig at magsisimula sa y glide ang tunog nito." },
        { label: "Pagsamahin ang mga bahagi", title: "Isang puwesto pa rin ang tambalang patinig.", explanation: "Binabasa bilang isang patinig ang pinagsamang hugis gaya ng ㅘ at ㅝ. Nananatili sa mga guhit ang mas payak na patinig na pinagmulan nito." },
      ], practice: { prompt: "Aling patinig ang nagpapalagay ng katinig sa ibabaw nito?", hint: "Piliin ang patinig na pahiga ang pangunahing guhit.", explanation: "Pababa binubuo ang pahigang patinig, kaya nagiging 고 ang ㄱ at ㅗ sa halip na magkatabi." },
      sourceLabel: "Mga prinsipyo sa pagbuo ng patinig · National Institute of Korean Language",
    },
    syllables: {
      name: "Pantig", eyebrow: "Basahin ang buong bloke", title: "Nagiging isang biswal na ritmo ang mga titik.",
      summary: "Isinusulat ang Koreano sa parisukat na mga bloke ng pantig. Basahin ayon sa tunog: panimulang katinig, patinig, at opsyonal na pangwakas na katinig.",
      exampleDetails: ["Inilalagay ng patayong patinig ang ㄱ sa kaliwa at ㅏ sa kanan.", "Inilalagay ng pahigang patinig ang ㄱ sa itaas at ㅗ sa ibaba.", "Ang pangwakas na ㄴ, na tinatawag na 받침, ang bumubuo sa sahig ng bloke.", "Gumagana ang parehong tatlong hakbang kahit iba ang ayos."],
      takeaway: "Parisukat ang bloke, ngunit dumadaloy pa rin ang mga tunog sa payak na pagkakasunod-sunod.",
      reference: { title: "Iisa ang balarila ng bawat bloke.", introduction: "Laging may panimula at patinig ang makabagong pantig. Maaari rin itong magkaroon ng pangwakas na katinig na 받침. Ginagamit din ng Unicode ang tatlong posisyong ito sa pag-encode ng bawat makabagong bloke ng Hangul.", groups: [
        { label: "Panimula · 초성", letters: "19 na pagpipilian", note: "sinisimulan ng katinig ang pantig" }, { label: "Gitna · 중성", letters: "21 pagpipilian", note: "kinokontrol ng patinig ang ayos" },
        { label: "Pangwakas · 종성", letters: "28 kalagayan", note: "walang pangwakas o isa sa 27 anyo" }, { label: "Makabagong kombinasyon", letters: "11,172", note: "19 × 21 × 28 na nabuo nang pantig" },
      ] },
      patterns: [
        { label: "Nagbabago ang ayos, hindi ang pagkakasunod", title: "Sundan ang mga tunog, hindi ang direksiyon ng guhit.", explanation: "Kaliwa-pakanan ang patayong patinig at itaas-pababa ang pahiga. Maaaring gamitin ng tambalang patinig ang dalawa, ngunit panimula, patinig, pangwakas pa rin ang pagbasa." },
        { label: "Sahig ng bloke", title: "Isinasara ng 받침 ang pantig.", explanation: "Nasa ilalim ng pares na panimula-patinig ang opsyonal na pangwakas na katinig. Karaniwan itong mas maikli at hindi gaanong pinakakawalan kaysa sa parehong katinig sa simula." },
      ], practice: { prompt: "Iayos ang ㅎ, ㅏ, at ㄴ ayon sa pagbasa.", hint: "Magsimula sa panimula, lagyan ng patinig, at saka isara ang sahig.", explanation: "Nagsisimula ang ㅎ, nasa kanan nito ang ㅏ, at nasa ilalim ang pangwakas na ㄴ. Magkasama silang bumubuo ng 한, o han." },
      sourceLabel: "Mga pantig ng Hangul · The Unicode Standard",
    },
  },
};

const spanish: Dictionary = {
  home: {
    tryIt: "Pruébalo", learningPath: "Ruta de aprendizaje", progress: "0 sílabas aprendidas", eyebrow: "El alfabeto coreano, explicado a simple vista",
    heroLead: "No memorices el hangul.", heroAccent: "Mira cómo encaja.",
    intro: "El hangul no es una pared de símbolos. Es un alfabeto pequeño y lógico que se organiza en bloques silábicos. Arma uno y el patrón se vuelve claro.",
    primaryAction: "Arma tu primera sílaba", orbit: ["consonante", "vocal", "final"], orbitCaption: ["tres letras", "una sílaba"],
    builderKicker: "Prueba el sistema", builderTitle: "Las letras encajan en un bloque.",
    builderIntro: "Elige una consonante inicial y una vocal. Agrega una consonante final cuando estés listo.",
    principles: ["letras básicas", "sistema visual", "romanización necesaria"], pathKicker: "Una ruta corta para leer",
    pathTitle: ["Aprende la lógica", "y luego deja las pistas."],
    pathIntro: "El curso avanza de la forma al sonido y al reconocimiento inmediato. Cada lección tiene una razón de ser.",
    cards: [
      { title: "Conoce las consonantes", description: "Aprende cada forma mediante la posición de la boca que la inspiró." },
      { title: "Coloca las vocales", description: "Observa cómo cielo, tierra y persona se convirtieron en un pequeño sistema visual." },
      { title: "Arma sílabas reales", description: "Combina letras en bloques y lee tus primeras palabras en coreano." },
    ], footer: "Despacio y con claridad, un bloque a la vez.",
    ai: { link: "Prueba de IA", kicker: "Un experimento", title: "¿Sabe la IA escribir coreano?", text: "Le preguntamos a un modelo de lenguaje por las letras dentro de los bloques silábicos y por la ortografía de todos los días. Un programa revisó cada respuesta; mira cada una que falló. (Página en inglés.)", action: "Ver los resultados" },
  },
  builder: {
    startingSound: "Sonido inicial", vowel: "Vocal", finalSound: "Sonido final", optional: "opcional", yourSyllable: "Tu sílaba",
    noFinal: "sin final", open: "abierta", explanationOpen: "{initial} inicia el bloque y {vowel} le da la vocal.",
    explanationFinal: "{initial} inicia el bloque, {vowel} le da la vocal y {final} lo cierra.", reset: "Restablecer a 가", hear: "Escuchar {syllable}",
  },
  ui: {
    skipToContent: "Saltar al contenido", composedSyllable: "Sílaba formada: {syllable}",
    switchToLightTheme: "Cambiar al tema claro", switchToDarkTheme: "Cambiar al tema oscuro",
    homeAria: "Inicio de Hangul", mainNavigation: "Navegación principal", lessonNavigation: "Lecciones de Hangul", language: "Idioma",
    hearExample: "Escuchar ejemplo", playing: "Reproduciendo", deviceVoice: "Reproducir con la voz coreana del dispositivo",
    audioUnavailable: "La síntesis de voz no está disponible en este navegador", audioNote: "Los ejemplos de audio usan la voz coreana de tu dispositivo; la calidad puede variar según el navegador y el sistema operativo.",
    reference: "Referencia", checkYourself: "Comprueba lo aprendido", keepThis: "Quédate con esto", source: "Fuente",
    previous: "Anterior", next: "Siguiente", practice: "Practicar", buildBlock: "Armar un bloque",
    shareLesson: "Compartir lección", linkCopied: "Enlace copiado", copyError: "Copia la URL desde tu navegador",
  },
  disclaimer: "Las traducciones al coreano, tagalo, español de México y cebuano fueron generadas por IA para facilitar el acceso.",
  lessons: {
    consonants: {
      name: "Consonantes", eyebrow: "Empieza por la forma", title: "Las consonantes comienzan en la boca.",
      summary: "Las consonantes básicas del hangul son diagramas. Sus líneas sugieren lo que hacen la lengua, los dientes y la garganta al producir el sonido.",
      exampleDetails: ["La parte posterior de la lengua se eleva hacia el paladar blando.", "La punta de la lengua llega al borde detrás de los dientes superiores.", "Un cuadrado sencillo representa la forma de los labios cerrados.", "La forma puntiaguda recuerda el borde donde se encuentran los dientes."],
      takeaway: "Una consonante del hangul es un sonido que puedes ver y sentir, no una marca arbitraria.",
      reference: { title: "Observa el sistema completo de consonantes.", introduction: "Las cinco formas fundamentales describen los órganos del habla. Los sonidos relacionados reutilizan esas formas: agregan trazos para la aspiración o duplican una letra para indicar tensión.", groups: [
        { label: "Formas fundamentales", note: "lengua, labios, dientes y garganta" }, { label: "Sonidos simples", note: "la serie de obstruyentes sin marca" },
        { label: "Sonidos aspirados", note: "una salida de aire más fuerte" }, { label: "Sonidos tensos", note: "se escriben duplicando la letra simple" },
        { label: "Sonorantes y h", note: "sonidos nasales, líquidos y glotales" },
      ] },
      patterns: [
        { label: "Una familia, tres intensidades", title: "La forma mantiene visible la relación.", explanation: "Compara cada consonante simple con su pareja aspirada y tensa. El sonido cambia, pero el esqueleto compartido muestra que pertenecen a la misma familia." },
        { label: "La posición importa", title: "Una letra latina es solo una pista.", explanation: "ㄱ, ㄷ y ㅂ suelen romanizarse como g, d y b antes de una vocal, pero como k, t y p al final de una palabra. Aprende el sonido coreano en contexto en vez de tratar la escritura latina como exacta." },
      ], practice: { prompt: "¿Qué consonante fundamental representa los labios cerrados?", hint: "Busca la forma que encierra un espacio.", explanation: "El contorno cuadrado representa el encuentro de los labios superior e inferior para producir el sonido m." },
      sourceLabel: "Principios de formación de letras · Instituto Nacional de la Lengua Coreana",
    },
    vowels: {
      name: "Vocales", eyebrow: "Encuentra la orientación", title: "Las vocales dan dirección al bloque.",
      summary: "Todas las vocales modernas surgen de trazos verticales y horizontales. Su orientación decide si la consonante queda a un lado o arriba.",
      exampleDetails: ["Vocal vertical: la consonante se coloca a su izquierda.", "El trazo corto cambia de lado y modifica el sonido.", "Vocal horizontal: la consonante se coloca encima.", "El trazo corto apunta hacia abajo y refleja a ㅗ."],
      takeaway: "Primero observa la dirección de la vocal; la distribución de la sílaba vendrá sola.",
      reference: { title: "Diez formas básicas crean el conjunto mayor.", introduction: "El hangul moderno tiene diez vocales básicas. Once vocales adicionales se escriben agregando un trazo o combinando formas básicas, para un total de 21 vocales en el coreano estándar.", groups: [
        { label: "Verticales básicas", note: "la consonante va a la izquierda" }, { label: "Horizontales básicas", note: "la consonante va arriba" },
        { label: "Verticales ampliadas", note: "un segundo trazo largo distingue la letra" }, { label: "Formas combinadas", note: "dos o tres formas comparten un espacio vocálico" },
      ] },
      patterns: [
        { label: "Agrega el deslizamiento y", title: "Un segundo trazo corto cambia el inicio.", explanation: "La relación visual es sistemática: duplica el trazo corto de una vocal sencilla y su sonido comenzará con un deslizamiento y." },
        { label: "Une las piezas", title: "Las vocales compuestas ocupan un solo lugar.", explanation: "Las formas unidas como ㅘ y ㅝ se leen como una sola unidad vocálica. Sus trazos conservan las vocales sencillas que las formaron." },
      ], practice: { prompt: "¿Qué vocal hace que la consonante se coloque encima?", hint: "Elige la vocal cuyo trazo principal es horizontal.", explanation: "Las vocales horizontales construyen hacia abajo, por eso ㄱ y ㅗ forman 고 en vez de quedar lado a lado." },
      sourceLabel: "Principios de formación de vocales · Instituto Nacional de la Lengua Coreana",
    },
    syllables: {
      name: "Sílabas", eyebrow: "Lee el bloque completo", title: "Las letras se convierten en un solo ritmo visual.",
      summary: "El coreano se escribe en bloques silábicos cuadrados. Lee cada bloque en orden sonoro: consonante inicial, vocal y una consonante final opcional.",
      exampleDetails: ["Una vocal vertical coloca ㄱ a la izquierda y ㅏ a la derecha.", "Una vocal horizontal coloca ㄱ arriba y ㅗ abajo.", "La ㄴ final, llamada 받침, forma el piso del bloque.", "El mismo orden de tres pasos funciona con otra distribución."],
      takeaway: "El bloque es cuadrado, pero los sonidos siguen una secuencia sencilla.",
      reference: { title: "Todos los bloques comparten la misma gramática.", introduction: "Una sílaba moderna siempre tiene una inicial y una vocal medial. También puede tener una consonante final llamada 받침. Unicode usa esas mismas tres posiciones para codificar todos los bloques modernos de hangul.", groups: [
        { label: "Inicial · 초성", letters: "19 opciones", note: "una consonante inicia la sílaba" }, { label: "Medial · 중성", letters: "21 opciones", note: "la vocal controla la distribución" },
        { label: "Final · 종성", letters: "28 estados", note: "sin final o una de 27 formas finales" }, { label: "Combinaciones modernas", letters: "11,172", note: "19 × 21 × 28 sílabas precompuestas" },
      ] },
      patterns: [
        { label: "Cambia la distribución, no el orden", title: "Sigue los sonidos, no la dirección del dibujo.", explanation: "Las vocales verticales se construyen de izquierda a derecha; las horizontales, de arriba abajo. Las compuestas pueden usar ambas direcciones, pero siempre lees inicial, vocal y final." },
        { label: "El piso del bloque", title: "Un 받침 cierra la sílaba.", explanation: "La consonante final opcional se coloca debajo del par inicial-vocal. Su sonido suele ser más corto y menos liberado que el de la misma consonante al principio." },
      ], practice: { prompt: "Ordena ㅎ, ㅏ y ㄴ según su lectura.", hint: "Empieza con la inicial, agrega una vocal y cierra el piso.", explanation: "ㅎ comienza, ㅏ se coloca a su derecha y la ㄴ final descansa abajo. Juntas forman 한, han." },
      sourceLabel: "Sílabas hangul · El Estándar Unicode",
    },
  },
};

const cebuano: Dictionary = {
  home: {
    tryIt: "Sulayi", learningPath: "Agianan sa pagkat-on", progress: "0 ka silaba ang nakat-onan", eyebrow: "Ang alpabetong Koreano, makita ang sistema",
    heroLead: "Ayaw lang memorisaha ang Hangul.", heroAccent: "Tan-awa kon giunsa kini pagkabuo.",
    intro: "Ang Hangul dili bungbong sa mga simbolo. Gamay ug lohikal kini nga alpabeto nga gihan-ay ngadto sa mga bloke sa silaba. Paghimo og usa ug makita dayon ang sumbanan.",
    primaryAction: "Himoa ang imong unang silaba", orbit: ["katingog", "bokales", "kataposan"], orbitCaption: ["tulo ka letra", "usa ka silaba"],
    builderKicker: "Sulayi ang sistema", builderTitle: "Ang mga letra mohaom sa usa ka bloke.",
    builderIntro: "Pilia ang unang katingog ug bokales. Idugang ang kataposang katingog kon andam ka na.",
    principles: ["batakang letra", "biswal nga sistema", "gikinahanglang romanization"], pathKicker: "Mubo nga agianan padulong sa pagbasa",
    pathTitle: ["Kat-ona ang lohika,", "unya biyaa ang mga timailhan."],
    pathIntro: "Gikan sa porma ngadto sa tingog ug dayon sa dihadiha nga pag-ila. Ang matag leksiyon adunay klarong katuyoan.",
    cards: [
      { title: "Ilha ang mga katingog", description: "Kat-ona ang matag porma pinaagi sa posisyon sa baba nga gigikanan niini." },
      { title: "Ibutang ang mga bokales", description: "Tan-awa kon giunsa sa langit, yuta, ug tawo pagkahimong gamay nga biswal nga sistema." },
      { title: "Paghimo og tinuod nga mga silaba", description: "Tigoma ang mga letra ngadto sa bloke ug basaha ang imong unang Koreanong mga pulong." },
    ], footer: "Hinay-hinay ug klaro—usa ka bloke matag higayon.",
    ai: { link: "Pagsulay sa AI", kicker: "Usa ka eksperimento", title: "Kahibalo ba ang AI mosulat og Korean?", text: "Gipangutana namo ang usa ka language model bahin sa mga letra sulod sa mga bloke sa silaba ug sa adlaw-adlaw nga espeling. Code ang misusi sa matag tubag; tan-awa ang matag sayop niini. (Iningles ang panid.)", action: "Tan-awa ang resulta" },
  },
  builder: {
    startingSound: "Unang tingog", vowel: "Bokales", finalSound: "Kataposang tingog", optional: "opsyonal", yourSyllable: "Imong silaba",
    noFinal: "walay kataposan", open: "abli", explanationOpen: "Ang {initial} maoy sinugdanan sa bloke, ug ang {vowel} maoy bokales niini.",
    explanationFinal: "Ang {initial} maoy sinugdanan, ang {vowel} maoy bokales, ug ang {final} maoy mosira sa bloke.", reset: "Ibalik sa 가", hear: "Paminawa ang {syllable}",
  },
  ui: {
    skipToContent: "Laktawi ngadto sa sulod", composedSyllable: "Napormang silaba: {syllable}",
    switchToLightTheme: "Ilis sa hayag nga tema", switchToDarkTheme: "Ilis sa ngitngit nga tema",
    homeAria: "Panid sa Hangul", mainNavigation: "Pangunang nabigasyon", lessonNavigation: "Mga leksiyon sa Hangul", language: "Pinulongan",
    hearExample: "Paminawa ang pananglitan", playing: "Nagpatugtog", deviceVoice: "Paminawa gamit ang Koreanong tingog sa device",
    audioUnavailable: "Dili magamit ang speech synthesis niini nga browser", audioNote: "Ang mga audio preview naggamit sa Koreanong tingog sa imong device, busa magkalahi ang kalidad depende sa browser ug operating system.",
    reference: "Reperensiya", checkYourself: "Sulayi ang imong nahibaloan", keepThis: "Hinumdumi", source: "Tinubdan",
    previous: "Miagi", next: "Sunod", practice: "Pagpraktis", buildBlock: "Paghimo og bloke",
    shareLesson: "Ipakigbahin ang leksiyon", linkCopied: "Nakopya ang link", copyError: "Kopyaha ang URL gikan sa browser",
  },
  disclaimer: "Ang mga hubad sa Korean, Tagalog, Mexican Spanish, ug Cebuano gihimo sa AI alang sa kasayon.",
  lessons: {
    consonants: {
      name: "Katingog", eyebrow: "Sugdi sa porma", title: "Ang mga katingog nagsugod sa baba.",
      summary: "Ang batakang mga katingog sa Hangul sama sa mga diagram. Ang ilang mga linya nagpakita kon unsay buhaton sa dila, ngipon, ug tutunlan sa paghimo sa tingog.",
      exampleDetails: ["Ang likod sa dila mosaka padulong sa humok nga alingagngag.", "Ang tumoy sa dila modapat sa bahin luyo sa ibabaw nga mga ngipon.", "Ang yano nga kwadrado naghulagway sa siradong mga ngabil.", "Ang talinis nga porma nagpahinumdom sa nagtagbo nga daplin sa mga ngipon."],
      takeaway: "Ang katingog sa Hangul usa ka tingog nga makita ug mabati, dili kay marka lamang nga walay hinungdan.",
      reference: { title: "Tan-awa ang tibuok sistema sa mga katingog.", introduction: "Ang lima ka pundamental nga porma naghulagway sa mga organo sa pagsulti. Gigamit pag-usab sa may kalabotang mga tingog kini nga mga porma, nagdugang og linya alang sa aspirasyon o nagdoble sa letra alang sa tensiyon.", groups: [
        { label: "Pundamental nga porma", note: "dila, ngabil, ngipon, ug tutunlan" }, { label: "Yano nga tingog", note: "ang serye nga walay dugang nga marka" },
        { label: "Aspirated nga tingog", note: "mas kusog nga pagpagawas sa hangin" }, { label: "Tense nga tingog", note: "gisulat pinaagi sa pagdoble sa yano nga letra" },
        { label: "Sonorant ug h", note: "nasal, liquid, ug glottal nga mga tingog" },
      ] },
      patterns: [
        { label: "Usa ka pamilya, tulo ka kusog", title: "Ang porma nagpakita sa relasyon.", explanation: "Itandi ang matag yano nga katingog sa aspirated ug tense nga kaparis niini. Mausab ang tingog, apan ang managsamang balangkas nagpakita nga paryente sila." },
        { label: "Importante ang posisyon", title: "Timailhan lamang ang Romanong letra.", explanation: "Ang ㄱ, ㄷ, ug ㅂ kasagarang gisulat nga g, d, ug b sa wala pa ang bokales, apan k, t, ug p sa kataposan sa pulong. Kat-ona ang Koreanong tingog sulod sa konteksto imbes isipon nga eksakto ang Latin nga baybay." },
      ], practice: { prompt: "Unsang pundamental nga katingog ang naghulagway sa siradong mga ngabil?", hint: "Pangitaa ang porma nga naglibot sa usa ka luna.", explanation: "Ang kwadradong linya nagrepresentar sa pagtagbo sa ibabaw ug ubos nga ngabil alang sa tingog nga m." },
      sourceLabel: "Mga prinsipyo sa pagporma sa letra · National Institute of Korean Language",
    },
    vowels: {
      name: "Bokales", eyebrow: "Pangitaa ang direksiyon", title: "Ang mga bokales maoy naghatag og direksiyon sa bloke.",
      summary: "Ang matag modernong bokales naggikan sa bertikal ug pinahigang mga linya. Ang oryentasyon niini maoy magbuot kon ang katingog ibutang sa kilid o sa ibabaw.",
      exampleDetails: ["Bertikal nga bokales: ang katingog ibutang sa wala niini.", "Mobalhin sa pikas kilid ang mubo nga linya ug mausab ang tingog.", "Pinahigang bokales: ang katingog ibutang sa ibabaw niini.", "Ang mubo nga linya nagtudlo paubos, kabaliktaran sa ㅗ."],
      takeaway: "Tan-awa una ang direksiyon sa bokales; natural nga mosunod ang han-ay sa silaba.",
      reference: { title: "Napulo ka batakan ang nagmugna sa mas dakong hugpong.", introduction: "Ang modernong Hangul adunay napulo ka batakang bokales. Napulog-usa pa ang gihimo pinaagi sa pagdugang og linya o pagtigom sa batakang mga porma, busa 21 tanan ang mga bokales sa Standard Korean.", groups: [
        { label: "Batakang bertikal", note: "ang katingog anaa sa wala" }, { label: "Batakang pinahigda", note: "ang katingog anaa sa ibabaw" },
        { label: "Gidugang nga bertikal", note: "ikaduhang taas nga linya ang nagpalahi sa letra" }, { label: "Gitigom nga porma", note: "duha o tulo ka porma sa usa ka luna sa bokales" },
      ] },
      patterns: [
        { label: "Idugang ang y glide", title: "Ang ikaduhang mubo nga linya mag-usab sa sinugdanan.", explanation: "Sistematiko ang biswal nga relasyon: dobleha ang mubo nga linya sa yano nga bokales ug magsugod sa y glide ang tingog niini." },
        { label: "Tigoma ang mga bahin", title: "Usa ra gihapon ka luna ang compound vowel.", explanation: "Ang gitigom nga mga porma sama sa ㅘ ug ㅝ basahon isip usa ka bokales. Gipabilin sa mga linya ang mas yano nga mga bokales nga gigikanan niini." },
      ], practice: { prompt: "Unsang bokales ang magpabutang sa katingog sa ibabaw niini?", hint: "Pilia ang bokales nga pinahigda ang pangunang linya.", explanation: "Ang pinahigang bokales magtukod paubos, busa ang ㄱ ug ㅗ mahimong 고 imbes magtapad." },
      sourceLabel: "Mga prinsipyo sa pagporma sa bokales · National Institute of Korean Language",
    },
    syllables: {
      name: "Silaba", eyebrow: "Basaha ang tibuok bloke", title: "Ang mga letra mahimong usa ka biswal nga ritmo.",
      summary: "Ang Koreano gisulat sa kwadradong mga bloke sa silaba. Basaha ang matag bloke sumala sa tingog: unang katingog, bokales, ug opsyonal nga kataposang katingog.",
      exampleDetails: ["Ang bertikal nga bokales magbutang sa ㄱ sa wala ug ㅏ sa tuo.", "Ang pinahigang bokales magbutang sa ㄱ sa ibabaw ug ㅗ sa ubos.", "Ang kataposang ㄴ, nga gitawag og 받침, maoy salog sa bloke.", "Ang mao gihapong tulo ka lakang magamit bisan lahi ang han-ay."],
      takeaway: "Kwadrado ang bloke, apan ang mga tingog mosunod gihapon sa yano nga han-ay.",
      reference: { title: "Pareho ang gramatika sa matag bloke.", introduction: "Ang modernong silaba kanunay adunay unang katingog ug bokales. Mahimo usab kini adunay kataposang katingog nga gitawag og 받침. Gigamit usab sa Unicode kining tulo ka posisyon sa pag-encode sa matag modernong bloke sa Hangul.", groups: [
        { label: "Unang posisyon · 초성", letters: "19 ka kapilian", note: "katingog ang magsugod sa silaba" }, { label: "Tunga · 중성", letters: "21 ka kapilian", note: "bokales ang magbuot sa han-ay" },
        { label: "Kataposan · 종성", letters: "28 ka kahimtang", note: "walay kataposan o usa sa 27 ka porma" }, { label: "Modernong kombinasyon", letters: "11,172", note: "19 × 21 × 28 ka precomposed nga silaba" },
      ] },
      patterns: [
        { label: "Mausab ang han-ay, dili ang pagkasunod", title: "Sunda ang mga tingog, dili ang direksiyon sa hulagway.", explanation: "Ang bertikal nga bokales matukod gikan sa wala paingon sa tuo; ang pinahigda gikan sa ibabaw paubos. Mahimong gamiton sa compound vowel ang duha, apan unang katingog, bokales, kataposan gihapon ang pagbasa." },
        { label: "Salog sa bloke", title: "Ang 받침 maoy mosira sa silaba.", explanation: "Ang opsyonal nga kataposang katingog anaa ubos sa pares nga unang katingog ug bokales. Kasagaran mas mubo ug dili kaayo buhian ang tingog niini kay sa mao nga katingog sa sinugdanan." },
      ], practice: { prompt: "Ihan-ay ang ㅎ, ㅏ, ug ㄴ sumala sa pagbasa.", hint: "Sugdi sa unang katingog, dugangi og bokales, ug dayon sirad-i ang salog.", explanation: "Ang ㅎ maoy magsugod, ang ㅏ anaa sa tuo niini, ug ang kataposang ㄴ anaa sa ubos. Mag-uban sila sa pagporma sa 한, han." },
      sourceLabel: "Mga silaba sa Hangul · The Unicode Standard",
    },
  },
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: english,
  ko: korean,
  tl: tagalog,
  "es-mx": spanish,
  ceb: cebuano,
};

export function getLessons(locale: Locale): Lesson[] {
  const copy = dictionaries[locale].lessons;
  if (!copy) return lessons;

  // Translated arrays mirror the canonical lesson data by position so structural
  // fields (characters, audio text, and source URLs) remain language-independent.
  return lessons.map((lesson) => {
    const translated = copy[lesson.slug];
    return {
      ...lesson,
      name: translated.name,
      eyebrow: translated.eyebrow,
      title: translated.title,
      summary: translated.summary,
      examples: lesson.examples.map((example, index) => ({
        ...example,
        detail: translated.exampleDetails[index],
      })),
      takeaway: translated.takeaway,
      reference: lesson.reference && {
        title: translated.reference.title,
        introduction: translated.reference.introduction,
        groups: lesson.reference.groups.map((group, index) => ({
          ...group,
          ...translated.reference.groups[index],
        })),
      },
      patterns: lesson.patterns?.map((pattern, index) => ({
        ...pattern,
        ...translated.patterns[index],
      })),
      practice: lesson.practice && {
        ...lesson.practice,
        ...translated.practice,
      },
      source: lesson.source && { ...lesson.source, label: translated.sourceLabel },
    };
  });
}
