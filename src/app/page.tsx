import { SyllableBuilder } from "@/components/syllable-builder";
import Link from "next/link";
import styles from "./page.module.css";

const learningPath = [
  {
    number: "01",
    slug: "consonants",
    korean: "자음",
    title: "Meet the consonants",
    description: "Learn each shape through the mouth position that inspired it.",
    color: "coral",
  },
  {
    number: "02",
    slug: "vowels",
    korean: "모음",
    title: "Place the vowels",
    description: "See how sky, earth, and person became a small visual system.",
    color: "gold",
  },
  {
    number: "03",
    slug: "syllables",
    korean: "한글",
    title: "Build real syllables",
    description: "Combine letters into blocks, then read your first Korean words.",
    color: "green",
  },
] as const;

export default function Home() {
  return (
    <main>
      <header className={styles.header}>
        <a className={styles.brand} href="#top" aria-label="Hangul home">
          <span className={styles.brandMark} aria-hidden="true">한</span>
          <span>Hangul</span>
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#builder">Try it</a>
          <a href="#path">Learning path</a>
          <span className={styles.progressPill}>0 syllables learned</span>
        </nav>
      </header>

      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>The Korean alphabet, made visible</p>
          <h1>
            Don&apos;t memorize Hangul.
            <span>See how it fits together.</span>
          </h1>
          <p className={styles.intro}>
            Hangul is not a wall of symbols. It is a small, logical alphabet
            arranged into syllable blocks. Build one and the pattern clicks.
          </p>
          <a className={styles.primaryAction} href="#builder">
            Build your first syllable
            <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className={styles.heroGlyph} aria-label="The Hangul syllable 한">
          <span className={styles.orbitLabel}>consonant</span>
          <span className={styles.orbitLabel}>vowel</span>
          <span className={styles.orbitLabel}>final</span>
          <strong>한</strong>
          <p>three letters<br />one syllable</p>
        </div>
      </section>

      <section className={styles.builderSection} id="builder">
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>Try the system</p>
          <h2>Letters snap into a block.</h2>
          <p>
            Choose a starting consonant and a vowel. Add a final consonant
            when you are ready.
          </p>
        </div>
        <SyllableBuilder />
      </section>

      <section className={styles.principles} aria-label="Learning principles">
        <p><strong>24</strong><span>basic letters</span></p>
        <p><strong>1</strong><span>visual system</span></p>
        <p><strong>0</strong><span>romanization required</span></p>
      </section>

      <section className={styles.pathSection} id="path">
        <div className={styles.pathIntro}>
          <p className={styles.kicker}>A short path to reading</p>
          <h2>Learn the logic,<br />then lose the hints.</h2>
          <p>
            The course moves from shape to sound to instant recognition.
            Every lesson earns its place.
          </p>
        </div>
        <ol className={styles.pathList}>
          {learningPath.map((step) => (
            <li key={step.number}>
              <Link className={styles.pathCard} data-color={step.color} href={`/learn/${step.slug}`}>
                <div className={styles.cardTopline}>
                  <span>{step.number}</span>
                  <span lang="ko">{step.korean}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className={styles.cardArrow} aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <footer className={styles.footer}>
        <span lang="ko">천천히, 또렷하게.</span>
        <p>Slowly, clearly—one block at a time.</p>
      </footer>
    </main>
  );
}
