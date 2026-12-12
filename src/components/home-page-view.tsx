import Link from "next/link";
import { ViewTransition } from "react";
import { localeInfo, localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";
import { SyllableBuilder } from "./syllable-builder";
import { ThemeToggle } from "./theme-toggle";

const lessonCards = [
  { number: "01", slug: "consonants", korean: "자음", color: "coral" },
  { number: "02", slug: "vowels", korean: "모음", color: "gold" },
  { number: "03", slug: "syllables", korean: "한글", color: "green" },
] as const;

export function HomePageView({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { home, builder, ui } = dictionary;

  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main className="home-page" id="top" lang={localeInfo[locale].htmlLang}>
        <a className="skip-link" href="#main-content">{ui.skipToContent}</a>
        <header className="header">
          <a className="brand" href="#top" aria-label={ui.homeAria}>
            <span className="brand-mark" aria-hidden="true">한</span>
            <span>Hangul</span>
          </a>
          <nav className="nav" aria-label={ui.mainNavigation}>
            <a href="#builder">{home.tryIt}</a>
            <a href="#path">{home.learningPath}</a>
            <Link href="/ai">{home.ai.link}</Link>
            <span className="progress-pill">{home.progress}</span>
          </nav>
          <div className="header-actions">
            <ThemeToggle lightLabel={ui.switchToLightTheme} darkLabel={ui.switchToDarkTheme} />
            <LanguageSwitcher locale={locale} path="/" label={ui.language} />
          </div>
        </header>

        <section className="hero" id="main-content" tabIndex={-1}>
          <div>
            <p className="eyebrow">{home.eyebrow}</p>
            <h1>{home.heroLead}<span>{home.heroAccent}</span></h1>
            <p className="intro">{home.intro}</p>
            <a className="primary-action" href="#builder">
              {home.primaryAction}<span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-glyph" aria-hidden="true">
            {home.orbit.map((label) => <span className="orbit-label" key={label}>{label}</span>)}
            <strong>한</strong>
            <p>{home.orbitCaption[0]}<br />{home.orbitCaption[1]}</p>
          </div>
        </section>

        <section className="builder-section" id="builder">
          <div className="section-heading">
            <p className="kicker">{home.builderKicker}</p>
            <h2>{home.builderTitle}</h2>
            <p>{home.builderIntro}</p>
          </div>
          <SyllableBuilder
            copy={builder}
            audioCopy={{ playing: ui.playing, deviceVoice: ui.deviceVoice, unavailable: ui.audioUnavailable }}
            composedSyllableLabel={ui.composedSyllable}
          />
        </section>

        <section className="principles" aria-label={home.learningPath}>
          <p><strong>24</strong><span>{home.principles[0]}</span></p>
          <p><strong>1</strong><span>{home.principles[1]}</span></p>
          <p><strong>0</strong><span>{home.principles[2]}</span></p>
        </section>

        <section className="path-section" id="path">
          <div className="path-intro">
            <p className="kicker">{home.pathKicker}</p>
            <h2>{home.pathTitle[0]}<br />{home.pathTitle[1]}</h2>
            <p>{home.pathIntro}</p>
          </div>
          <ol className="path-list">
            {lessonCards.map((step, index) => (
              <li key={step.number}>
                <Link className="path-card" data-color={step.color} href={localePath(locale, `/learn/${step.slug}`)}>
                  <div className="card-topline"><span>{step.number}</span><span lang="ko">{step.korean}</span></div>
                  <h3>{home.cards[index].title}</h3>
                  <p>{home.cards[index].description}</p>
                  <span className="card-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className="ai-section" aria-labelledby="ai-title">
          <Link className="ai-card" href="/ai">
            <span className="ai-glyph" aria-hidden="true" lang="ko">닭<small>ㄷ ㅏ ㄺ ?</small></span>
            <span className="ai-copy">
              <span className="kicker">{home.ai.kicker}</span>
              <strong id="ai-title">{home.ai.title}</strong>
              <span>{home.ai.text}</span>
            </span>
            <span className="ai-action">{home.ai.action}<span aria-hidden="true">→</span></span>
          </Link>
        </section>

        <footer className="footer">
          <span lang="ko">천천히, 또렷하게.</span>
          <p>{home.footer}</p>
          <small className="disclaimer">{dictionary.disclaimer}</small>
        </footer>
      </main>
    </ViewTransition>
  );
}
