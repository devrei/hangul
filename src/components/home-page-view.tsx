import Link from "next/link";
import { localeInfo, localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";
import { SyllableBuilder } from "./syllable-builder";
import { ThemeToggle } from "./theme-toggle";
import styles from "@/app/page.module.css";

const lessonCards = [
  { number: "01", slug: "consonants", korean: "자음", color: "coral" },
  { number: "02", slug: "vowels", korean: "모음", color: "gold" },
  { number: "03", slug: "syllables", korean: "한글", color: "green" },
] as const;

export function HomePageView({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { home, builder, ui } = dictionary;

  return (
    <main id="top" lang={localeInfo[locale].htmlLang}>
      <a className="skip-link" href="#main-content">{ui.skipToContent}</a>
      <header className={styles.header}>
        <a className={styles.brand} href="#top" aria-label={ui.homeAria}>
          <span className={styles.brandMark} aria-hidden="true">한</span>
          <span>Hangul</span>
        </a>
        <nav className={styles.nav} aria-label={ui.mainNavigation}>
          <a href="#builder">{home.tryIt}</a>
          <a href="#path">{home.learningPath}</a>
          <Link href="/ai">{home.ai.link}</Link>
          <span className={styles.progressPill}>{home.progress}</span>
        </nav>
        <div className={styles.headerActions}>
          <ThemeToggle lightLabel={ui.switchToLightTheme} darkLabel={ui.switchToDarkTheme} />
          <LanguageSwitcher locale={locale} path="/" label={ui.language} />
        </div>
      </header>

      <section className={styles.hero} id="main-content" tabIndex={-1}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{home.eyebrow}</p>
          <h1>{home.heroLead}<span>{home.heroAccent}</span></h1>
          <p className={styles.intro}>{home.intro}</p>
          <a className={styles.primaryAction} href="#builder">
            {home.primaryAction}<span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className={styles.heroGlyph} aria-hidden="true">
          {home.orbit.map((label) => <span className={styles.orbitLabel} key={label}>{label}</span>)}
          <strong>한</strong>
          <p>{home.orbitCaption[0]}<br />{home.orbitCaption[1]}</p>
        </div>
      </section>

      <section className={styles.builderSection} id="builder">
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>{home.builderKicker}</p>
          <h2>{home.builderTitle}</h2>
          <p>{home.builderIntro}</p>
        </div>
        <SyllableBuilder
          copy={builder}
          audioCopy={{ playing: ui.playing, deviceVoice: ui.deviceVoice, unavailable: ui.audioUnavailable }}
          composedSyllableLabel={ui.composedSyllable}
        />
      </section>

      <section className={styles.principles} aria-label={home.learningPath}>
        <p><strong>24</strong><span>{home.principles[0]}</span></p>
        <p><strong>1</strong><span>{home.principles[1]}</span></p>
        <p><strong>0</strong><span>{home.principles[2]}</span></p>
      </section>

      <section className={styles.pathSection} id="path">
        <div className={styles.pathIntro}>
          <p className={styles.kicker}>{home.pathKicker}</p>
          <h2>{home.pathTitle[0]}<br />{home.pathTitle[1]}</h2>
          <p>{home.pathIntro}</p>
        </div>
        <ol className={styles.pathList}>
          {lessonCards.map((step, index) => (
            <li key={step.number}>
              <Link className={styles.pathCard} data-color={step.color} href={localePath(locale, `/learn/${step.slug}`)}>
                <div className={styles.cardTopline}><span>{step.number}</span><span lang="ko">{step.korean}</span></div>
                <h3>{home.cards[index].title}</h3>
                <p>{home.cards[index].description}</p>
                <span className={styles.cardArrow} aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.aiSection} aria-labelledby="ai-title">
        <Link className={styles.aiCard} href="/ai">
          <span className={styles.aiGlyph} aria-hidden="true" lang="ko">닭<small>ㄷ ㅏ ㄺ ?</small></span>
          <span className={styles.aiCopy}>
            <span className={styles.kicker}>{home.ai.kicker}</span>
            <strong id="ai-title">{home.ai.title}</strong>
            <span>{home.ai.text}</span>
          </span>
          <span className={styles.aiAction}>{home.ai.action}<span aria-hidden="true">→</span></span>
        </Link>
      </section>

      <footer className={styles.footer}>
        <span lang="ko">천천히, 또렷하게.</span>
        <p>{home.footer}</p>
        <small className={styles.disclaimer}>{dictionary.disclaimer}</small>
      </footer>
    </main>
  );
}
