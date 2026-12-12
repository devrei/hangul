import type { LetterTask } from "@/lib/bench/letters.ts";
import { score, tally, type RunRecord, type Tally } from "@/lib/bench/results.ts";
import styles from "@/app/ai/ai.module.css";

export const taskNames: Record<LetterTask, { name: string; example: string }> = {
  split: { name: "Split a block", example: "닭 → ㄷ ㅏ ㄺ" },
  spell: { name: "Spell a word", example: "읽다 → ㅇ ㅣ ㄺ ㄷ ㅏ" },
  build: { name: "Build a block", example: "ㅎ ㅐ ㅆ → 했" },
  final: { name: "Final letter", example: "읽 → ㄺ" },
  swap: { name: "Swap a letter", example: "강, first ㄱ → ㅋ → 캉" },
};

const order: LetterTask[] = ["split", "spell", "build", "final", "swap"];
const pools = [
  { pool: "common", label: "Everyday blocks" },
  { pool: "random", label: "Rare blocks" },
] as const;

function describe(t: Tally): string {
  return `${t.right} right, ${t.wrong} wrong, ${t.unread} no answer, of ${t.total}`;
}

/** Percent right per task, everyday blocks beside rare ones. One bar per pool, value at its tip. */
export function LetterChart({ records }: { records: RunRecord[] }) {
  const rows = order.map((task) => ({
    task,
    bars: pools.map(({ pool, label }) => {
      const t = tally(records.filter((r) => r.task === task && r.pool === pool));
      return { pool, label, t };
    }),
  }));

  return (
    <figure className={styles.chart}>
      <figcaption className={styles.chartHead}>
        <span>Percent right, by question type</span>
        <ul className={styles.legend}>
          {pools.map(({ pool, label }) => <li key={pool} data-pool={pool}>{label}</li>)}
        </ul>
      </figcaption>

      <div className={styles.chartBody}>
        <div className={styles.scale} aria-hidden="true">
          <i />
          <div><span style={{ left: 0 }}>0</span><span style={{ left: "50%" }}>50</span><span style={{ left: "100%" }}>100%</span></div>
        </div>
        {rows.map(({ task, bars }) => (
          <div className={styles.chartRow} key={task}>
            <div className={styles.rowLabel}>
              <strong>{taskNames[task].name}</strong>
              <span lang="ko">{taskNames[task].example}</span>
            </div>
            <div className={styles.bars}>
              {bars.map(({ pool, label, t }) => t.total === 0 ? (
                <p className={styles.notAsked} key={pool}>{label}: not asked (whole words only)</p>
              ) : (
                <div className={styles.barTrack} key={pool} title={`${label}: ${describe(t)}`}>
                  <span className={styles.bar} data-pool={pool} style={{ width: `${score(t)}%` }} />
                  <span className={styles.barValue}>{score(t)}%</span>
                  <span className={styles.srOnly}>{label}: {describe(t)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <details className={styles.tableView}>
        <summary>Show as a table</summary>
        <table>
          <thead>
            <tr><th scope="col">Question type</th><th scope="col">Blocks</th><th scope="col">Right</th><th scope="col">Wrong</th><th scope="col">No answer</th><th scope="col">Score</th></tr>
          </thead>
          <tbody>
            {rows.flatMap(({ task, bars }) => bars.filter((b) => b.t.total > 0).map(({ pool, label, t }) => (
              <tr key={`${task}-${pool}`}>
                <th scope="row">{taskNames[task].name}</th><td>{label}</td>
                <td>{t.right}</td><td>{t.wrong}</td><td>{t.unread}</td><td>{score(t)}%</td>
              </tr>
            )))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
