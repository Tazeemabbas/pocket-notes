import styles from "./EmptyState.module.css";

function EmptyState() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>

        {/* main illustration */}
        <img
          src="illustration.png"
          alt="notes illustration"
          className={styles.image}
        />

        {/* app title */}
        <h1 className={styles.title}>Pocket Notes</h1>

        {/* description text */}
        <p className={styles.desc}>
          Send and receive messages without keeping your phone online.
          <br />
          Use Pocket Notes on up to 4 linked devices and 1 mobile phone
        </p>

        {/* bottom encrypted info */}
        <div className={styles.footer}>
          <img src="/lock.png" alt="lock" className={styles.lock} />
          <span>end-to-end encrypted</span>
        </div>

      </div>
    </div>
  );
}

export default EmptyState;
