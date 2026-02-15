import styles from "./NotesHeader.module.css";

function NotesHeader({ group, onBack }) {

  // nothing to show if no group selected
  if (!group) return null;

  return (
    <div className={styles.mainHeader}>

      {/* back button (mainly for mobile) */}
      <button className={styles.backBtn} onClick={onBack}>
        <img src="back.png" alt="Back Button" />
      </button>

      {/* group avatar circle */}
      <div
        className={styles.mainAvatar}
        style={{ backgroundColor: group.color }}
      >
        {group.initials ||
          group.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
      </div>

      {/* group title */}
      <h2 className={styles.mainTitle}>{group.name}</h2>

    </div>
  );
}

export default NotesHeader;
