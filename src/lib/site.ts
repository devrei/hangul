export const SITE_NAME = "Hangul";
export const SITE_URL = "https://devrei.github.io/hangul";
export const BASE_PATH = "/hangul";
export const SITE_DESCRIPTION =
  "Learn the logic of the Korean alphabet by building syllable blocks yourself.";
export const SOCIAL_IMAGE_URL = `${SITE_URL}/social-card.png`;

export function lessonUrl(slug: string) {
  return `${SITE_URL}/learn/${slug}/`;
}
