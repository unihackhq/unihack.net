import styles from "./styles.module.css";
import entries from "./ai-examples.json";
import { FaqEntry } from "@/components/faq-entry";
import classnames from "classnames/bind";

const cx = classnames.bind(styles);

const AI_LEVELS = [
  "AIL-0",
  "AIL-1",
  "AIL-2",
  "AIL-3",
  "AIL-4",
  "AIL-5",
  "AIL-6",
] as const;

type AILevel = (typeof AI_LEVELS)[number];

interface AILScaleEntry {
  title: string;
  examples: Record<AILevel, string>;
}

export const AILExampleContent: React.FC<{ entry: AILScaleEntry }> = ({
  entry,
}) => {
  return (
    <table className={cx("table")}>
      <thead>
        <tr>
          <th>Level</th>
          <th>AI Usage Example</th>
        </tr>
      </thead>
      <tbody>
        {AI_LEVELS.map((level) => (
          <tr key={level} className={cx(level)}>
            <td className={cx("level")}>{level}</td>
            <td className={cx("example")}>{entry.examples[level]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const AILExamples = () => {
  return (
    <div className={styles.scale}>
      {entries.map((entry: AILScaleEntry, index: number) => (
        <FaqEntry
          key={`ail-example-${entry.title.toLowerCase()}`}
          id={`ail-example-${entry.title.toLowerCase()}`}
          title={entry.title}
          isAlreadyExpanded={index === 0}
          content={<AILExampleContent entry={entry} />}
        />
      ))}
    </div>
  );
};
