export type Lesson = {
  slug: "consonants" | "vowels" | "syllables";
  number: string;
  korean: string;
  eyebrow: string;
  title: string;
  summary: string;
  color: "coral" | "gold" | "green";
  examples: Array<{
    symbol: string;
    label: string;
    detail: string;
  }>;
  takeaway: string;
};

export const lessons: Lesson[] = [
  {
    slug: "consonants",
    number: "01",
    korean: "자음",
    eyebrow: "Begin with shape",
    title: "The consonants start in the mouth.",
    summary:
      "Hangul's basic consonants are diagrams. Their lines suggest what your tongue, teeth, and throat do when you make the sound.",
    color: "coral",
    examples: [
      { symbol: "ㄱ", label: "giyeok · g/k", detail: "The back of the tongue rises toward the soft palate." },
      { symbol: "ㄴ", label: "nieun · n", detail: "The tongue tip reaches the ridge behind the upper teeth." },
      { symbol: "ㅁ", label: "mieum · m", detail: "A simple square pictures the closed shape of the lips." },
      { symbol: "ㅅ", label: "siot · s", detail: "The pointed form recalls the meeting edge of the teeth." },
    ],
    takeaway: "A Hangul consonant is a sound you can see and feel, not an arbitrary mark.",
  },
  {
    slug: "vowels",
    number: "02",
    korean: "모음",
    eyebrow: "Find the orientation",
    title: "Vowels give the block its direction.",
    summary:
      "Every modern vowel grows from vertical and horizontal strokes. Its orientation decides whether the consonant sits beside it or above it.",
    color: "gold",
    examples: [
      { symbol: "ㅏ", label: "a", detail: "A vertical vowel: the consonant moves to its left." },
      { symbol: "ㅓ", label: "eo", detail: "The short stroke switches sides, changing the sound." },
      { symbol: "ㅗ", label: "o", detail: "A horizontal vowel: the consonant moves above it." },
      { symbol: "ㅜ", label: "u", detail: "The short stroke points down, mirroring ㅗ." },
    ],
    takeaway: "First notice the vowel's direction; the syllable layout follows automatically.",
  },
  {
    slug: "syllables",
    number: "03",
    korean: "한글",
    eyebrow: "Read the whole block",
    title: "Letters become one visual rhythm.",
    summary:
      "Korean is written in square syllable blocks. Read each block in sound order: initial consonant, vowel, then an optional final consonant.",
    color: "green",
    examples: [
      { symbol: "가", label: "ㄱ + ㅏ · ga", detail: "A vertical vowel places ㄱ on the left and ㅏ on the right." },
      { symbol: "고", label: "ㄱ + ㅗ · go", detail: "A horizontal vowel places ㄱ above and ㅗ below." },
      { symbol: "한", label: "ㅎ + ㅏ + ㄴ · han", detail: "The final ㄴ, called 받침, forms the block's floor." },
      { symbol: "글", label: "ㄱ + ㅡ + ㄹ · geul", detail: "The same three-step order works in a different layout." },
    ],
    takeaway: "The block is square, but the sounds still move in a simple sequence.",
  },
];

export function findLesson(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}
