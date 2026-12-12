export type Lesson = {
  slug: "consonants" | "vowels" | "syllables";
  number: string;
  korean: string;
  /** The lesson's name in the page's language, for navigation. */
  name: string;
  eyebrow: string;
  title: string;
  summary: string;
  color: "coral" | "gold" | "green";
  examples: Array<{
    symbol: string;
    label: string;
    detail: string;
    audioText: string;
  }>;
  takeaway: string;
  reference?: {
    title: string;
    introduction: string;
    groups: Array<{
      label: string;
      letters: string;
      note: string;
    }>;
  };
  patterns?: Array<{
    label: string;
    title: string;
    explanation: string;
    forms: string[];
  }>;
  practice?: {
    prompt: string;
    hint: string;
    answer: string;
    explanation: string;
  };
  source?: {
    label: string;
    href: string;
  };
};

export const lessons: Lesson[] = [
  {
    slug: "consonants",
    number: "01",
    korean: "자음",
    name: "Consonants",
    eyebrow: "Begin with shape",
    title: "The consonants start in the mouth.",
    summary:
      "Hangul's basic consonants are diagrams. Their lines suggest what your tongue, teeth, and throat do when you make the sound.",
    color: "coral",
    examples: [
      { symbol: "ㄱ", label: "giyeok · g/k", detail: "The back of the tongue rises toward the soft palate.", audioText: "기역" },
      { symbol: "ㄴ", label: "nieun · n", detail: "The tongue tip reaches the ridge behind the upper teeth.", audioText: "니은" },
      { symbol: "ㅁ", label: "mieum · m", detail: "A simple square pictures the closed shape of the lips.", audioText: "미음" },
      { symbol: "ㅅ", label: "siot · s", detail: "The pointed form recalls the meeting edge of the teeth.", audioText: "시옷" },
    ],
    takeaway: "A Hangul consonant is a sound you can see and feel, not an arbitrary mark.",
    reference: {
      title: "See the full consonant system.",
      introduction:
        "The five foundational shapes describe speech organs. Related sounds reuse those shapes, adding strokes for aspiration or doubling a letter for tension.",
      groups: [
        { label: "Foundational shapes", letters: "ㄱ ㄴ ㅁ ㅅ ㅇ", note: "tongue, lips, teeth, and throat" },
        { label: "Plain sounds", letters: "ㄱ ㄷ ㅂ ㅅ ㅈ", note: "the unmarked obstruent series" },
        { label: "Aspirated sounds", letters: "ㅋ ㅌ ㅍ ㅊ", note: "a stronger release of air" },
        { label: "Tense sounds", letters: "ㄲ ㄸ ㅃ ㅆ ㅉ", note: "written by doubling the plain letter" },
        { label: "Sonorants and h", letters: "ㄴ ㄹ ㅁ ㅇ ㅎ", note: "nasal, liquid, and glottal sounds" },
      ],
    },
    patterns: [
      {
        label: "One family, three strengths",
        title: "The shape keeps the relationship visible.",
        explanation:
          "Compare each plain consonant with its aspirated and tense partner. The sound changes, but the shared skeleton tells you they belong together.",
        forms: ["ㄱ → ㅋ → ㄲ", "ㄷ → ㅌ → ㄸ", "ㅂ → ㅍ → ㅃ", "ㅈ → ㅊ → ㅉ"],
      },
      {
        label: "Position matters",
        title: "A roman letter is only a hint.",
        explanation:
          "ㄱ, ㄷ, and ㅂ are commonly romanized g, d, and b before a vowel, but k, t, and p at the end of a word. Learn the Korean sound in context rather than treating the Latin spelling as exact.",
        forms: ["가 · ga", "각 · gak", "다 · da", "닫 · dat"],
      },
    ],
    practice: {
      prompt: "Which foundational consonant pictures closed lips?",
      hint: "Look for the shape that encloses a space.",
      answer: "ㅁ · mieum",
      explanation: "The square outline represents the upper and lower lips meeting for the m sound.",
    },
    source: {
      label: "Letter-forming principles · National Institute of Korean Language",
      href: "https://www.korean.go.kr/eng_hangeul/principle/002.html",
    },
  },
  {
    slug: "vowels",
    number: "02",
    korean: "모음",
    name: "Vowels",
    eyebrow: "Find the orientation",
    title: "Vowels give the block its direction.",
    summary:
      "Every modern vowel grows from vertical and horizontal strokes. Its orientation decides whether the consonant sits beside it or above it.",
    color: "gold",
    examples: [
      { symbol: "ㅏ", label: "a", detail: "A vertical vowel: the consonant moves to its left.", audioText: "아" },
      { symbol: "ㅓ", label: "eo", detail: "The short stroke switches sides, changing the sound.", audioText: "어" },
      { symbol: "ㅗ", label: "o", detail: "A horizontal vowel: the consonant moves above it.", audioText: "오" },
      { symbol: "ㅜ", label: "u", detail: "The short stroke points down, mirroring ㅗ.", audioText: "우" },
    ],
    takeaway: "First notice the vowel's direction; the syllable layout follows automatically.",
    reference: {
      title: "Ten basics make the larger set.",
      introduction:
        "Modern Hangul has ten basic vowel letters. Eleven additional vowels are written by adding a stroke or combining basic forms, giving Standard Korean 21 vowel letters in all.",
      groups: [
        { label: "Basic vertical", letters: "ㅏ ㅑ ㅓ ㅕ ㅣ", note: "the consonant sits to the left" },
        { label: "Basic horizontal", letters: "ㅗ ㅛ ㅜ ㅠ ㅡ", note: "the consonant sits above" },
        { label: "Added vertical forms", letters: "ㅐ ㅒ ㅔ ㅖ", note: "a second long stroke distinguishes the letter" },
        { label: "Combined forms", letters: "ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ", note: "two or three basic shapes share one vowel slot" },
      ],
    },
    patterns: [
      {
        label: "Add the y glide",
        title: "A second short stroke changes the onset.",
        explanation:
          "The visual relationship is systematic: double the short stroke on a simple vowel and its sound begins with a y glide.",
        forms: ["ㅏ → ㅑ · a → ya", "ㅓ → ㅕ · eo → yeo", "ㅗ → ㅛ · o → yo", "ㅜ → ㅠ · u → yu"],
      },
      {
        label: "Combine the pieces",
        title: "Compound vowels still occupy one slot.",
        explanation:
          "Joined shapes such as ㅘ and ㅝ are read as one vowel unit. Their strokes preserve the simpler vowels that formed them.",
        forms: ["ㅗ + ㅏ = ㅘ · wa", "ㅜ + ㅓ = ㅝ · wo", "ㅡ + ㅣ = ㅢ · ui"],
      },
    ],
    practice: {
      prompt: "Which vowel makes its consonant sit above it?",
      hint: "Choose the vowel whose main stroke lies horizontally.",
      answer: "ㅗ · o",
      explanation: "Horizontal vowels build downward, so ㄱ and ㅗ combine as 고 rather than side by side.",
    },
    source: {
      label: "Vowel-forming principles · National Institute of Korean Language",
      href: "https://www.korean.go.kr/eng_hangeul/principle/003.html",
    },
  },
  {
    slug: "syllables",
    number: "03",
    korean: "한글",
    name: "Syllables",
    eyebrow: "Read the whole block",
    title: "Letters become one visual rhythm.",
    summary:
      "Korean is written in square syllable blocks. Read each block in sound order: initial consonant, vowel, then an optional final consonant.",
    color: "green",
    examples: [
      { symbol: "가", label: "ㄱ + ㅏ · ga", detail: "A vertical vowel places ㄱ on the left and ㅏ on the right.", audioText: "가" },
      { symbol: "고", label: "ㄱ + ㅗ · go", detail: "A horizontal vowel places ㄱ above and ㅗ below.", audioText: "고" },
      { symbol: "한", label: "ㅎ + ㅏ + ㄴ · han", detail: "The final ㄴ, called 받침, forms the block's floor.", audioText: "한" },
      { symbol: "글", label: "ㄱ + ㅡ + ㄹ · geul", detail: "The same three-step order works in a different layout.", audioText: "글" },
    ],
    takeaway: "The block is square, but the sounds still move in a simple sequence.",
    reference: {
      title: "Every block has the same grammar.",
      introduction:
        "A modern syllable always has an initial and a medial. It may also have a final consonant, called 받침. Unicode uses those same three positions to encode every modern Hangul block.",
      groups: [
        { label: "Initial · 초성", letters: "19 choices", note: "a consonant begins the syllable" },
        { label: "Medial · 중성", letters: "21 choices", note: "the vowel controls the block layout" },
        { label: "Final · 종성", letters: "28 states", note: "no final, or one of 27 final forms" },
        { label: "Modern combinations", letters: "11,172", note: "19 × 21 × 28 precomposed syllables" },
      ],
    },
    patterns: [
      {
        label: "Layout changes, order does not",
        title: "Follow the sounds, not the drawing direction.",
        explanation:
          "Vertical vowels build left to right. Horizontal vowels build top to bottom. Compound vowels can use both directions, but you still read initial, vowel, final.",
        forms: ["ㄱ + ㅏ = 가", "ㄱ + ㅗ = 고", "ㅎ + ㅘ = 화", "ㅎ + ㅏ + ㄴ = 한"],
      },
      {
        label: "The block's floor",
        title: "A 받침 closes the syllable.",
        explanation:
          "The optional final consonant sits beneath the initial-vowel pair. Its sound is usually shorter and less released than the same consonant at the beginning of a block.",
        forms: ["가 → 각", "하 → 한", "바 → 밤", "고 → 공"],
      },
    ],
    practice: {
      prompt: "Put ㅎ, ㅏ, and ㄴ into reading order.",
      hint: "Begin with the initial, give it a vowel, then close the floor.",
      answer: "ㅎ + ㅏ + ㄴ = 한",
      explanation: "ㅎ begins, ㅏ sits to its right, and final ㄴ rests underneath. Together they form han.",
    },
    source: {
      label: "Hangul syllables · The Unicode Standard",
      href: "https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-18/",
    },
  },
];

export function findLesson(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}
