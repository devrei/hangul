// Everyday Korean words for the "common" question pool: the blocks a model has seen many
// times. The "random" pool draws from all 11,172 blocks instead, most of which are rare, so
// the two pools show whether a model only knows the blocks it has seen often.
//
// Chosen to include two-letter finals (닭, 값, 읽다, 앉다, 많다, 삶, 흙, 몫), doubled consonants
// (꿈, 쌀, 빨리, 짜다) and compound vowels (괜찮아요, 왜, 의사, 뭐, 쉬다, 됐다).

export const COMMON_WORDS = [
  "사랑", "한국어", "학교", "친구", "음식", "물", "밥", "김치", "닭", "값",
  "없다", "읽다", "앉다", "많다", "괜찮아요", "감사합니다", "안녕하세요", "선생님", "사람", "시간",
  "오늘", "내일", "어제", "날씨", "바다", "하늘", "꽃", "나무", "책", "의자",
  "전화", "가방", "사과", "우유", "커피", "돈", "집", "방", "문", "길",
  "밖", "부엌", "옷", "신발", "얼굴", "눈", "손", "발", "머리", "읽었다",
  "짧다", "넓다", "젊다", "삶", "흙", "몫", "닮다", "훨씬", "왜", "의사",
  "뭐", "쉬다", "됐다", "했다", "웃다", "끝", "꿈", "뛰다", "쌀", "짜다",
  "빨리",
] as const

/** Every distinct block in the common words. */
export const COMMON_BLOCKS: string[] = [...new Set(COMMON_WORDS.flatMap((w) => [...w]))]
