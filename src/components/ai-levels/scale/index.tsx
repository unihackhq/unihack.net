import styles from "./styles.module.css";
import entries from "./ai-levels.json";

interface AILScaleEntry {
  ail: number;
  label: string;
  description: string;
}

export const AILScale = () => {
  return (
    <div className={styles.scale}>
      {entries.map((entry: AILScaleEntry) => (
        <div key={entry.ail} className={styles.entry} id={`ail-${entry.ail}`}>
          <h3 className={styles.ail}>AIL-{entry.ail}</h3>
          <div className={styles.text}>
            <p className={styles.label}>{entry.label}</p>
            <p className={styles.description}>{entry.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
