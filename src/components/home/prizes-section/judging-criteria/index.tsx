import styles from "./styles.module.css";

export const JudgingCriteria = () => {
  return (
    <div className={styles["judging-section"]}>
      <h5>Judging Criteria</h5>
      <div className={styles["criteria-grid"]}>
        <div className={styles["criteria-item"]}>
          <h6>✨ Polish, Design, and Execution</h6>
          <p>
            What does your prototype look like? Is it something that someone can
            understand and want to use? How does it balance aesthetics and
            accessibility? And most importantly, does it actually work as
            intended?
          </p>
        </div>
        <div className={styles["criteria-item"]}>
          <h6>💪 Technical Difficulty</h6>
          <p>
            How technically interesting or challenging is the hack? How much of
            the claimed functionality actually works, and how well does the team
            understand it?
          </p>
        </div>
        <div className={styles["criteria-item"]}>
          <h6>💡 Originality and Creativity</h6>
          <p>
            How well does the idea address the problem? How original is the
            problem being tackled, or how creatively does the team solve it?
          </p>
        </div>
        <div className={styles["criteria-item"]}>
          <h6>😲 Wow Factor</h6>
          <p>
            Does it surprise, delight or impress you? Is it something you'd want
            to use or share with others? Yes, this is subjective — but that's
            what makes it fun.
          </p>
        </div>
      </div>
    </div>
  );
};
