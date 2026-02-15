import { useState } from "react";
import styles from "./CreateGroupModal.module.css";

function CreateGroupModal({ onClose, onCreate }) {

  // group name input
  const [groupName, setGroupName] = useState("");

  // selected avatar color
  const [selectedColor, setSelectedColor] = useState("");


  // create button handler
  const handleCreate = () => {

    // require at least 2 chars
    if (groupName.trim().length < 2) {
      alert("Group name must be at least 2 characters");
      return;
    }

    // must choose color
    if (!selectedColor) {
      alert("Please select a color");
      return;
    }

    const newGroup = {
      name: groupName,
      color: selectedColor,
    };

    onCreate(newGroup);
    onClose();

    onClose(); // (kept as-is — not removing anything per your rule)
  };


  return (
    <>
      {/* dark overlay */}
      <div className={styles.overlay} onClick={onClose}></div>

      {/* modal box */}
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>Create New group</h2>

        {/* group name input */}
        <div className={styles.inputRow}>
          <label className={styles.label}>Group Name</label>
          <input
            type="text"
            placeholder="Enter group name"
            className={styles.input}
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
          />
        </div>

        {/* color selector */}
        <div className={styles.colorRow}>
          <span className={styles.colorLabel}>Choose colour</span>

          <div className={styles.colors}>

            <div
              className={`${styles.colorCircle} ${styles.color1} ${
                selectedColor === "#b38bfa" ? styles.selected : ""
              }`}
              onClick={() => setSelectedColor("#b38bfa")}
            ></div>

            <div
              className={`${styles.colorCircle} ${styles.color2} ${
                selectedColor === "#ff79f2" ? styles.selected : ""
              }`}
              onClick={() => setSelectedColor("#ff79f2")}
            ></div>

            <div
              className={`${styles.colorCircle} ${styles.color3} ${
                selectedColor === "#43e6fc" ? styles.selected : ""
              }`}
              onClick={() => setSelectedColor("#43e6fc")}
            ></div>

            <div
              className={`${styles.colorCircle} ${styles.color4} ${
                selectedColor === "#f19576" ? styles.selected : ""
              }`}
              onClick={() => setSelectedColor("#f19576")}
            ></div>

            <div
              className={`${styles.colorCircle} ${styles.color5} ${
                selectedColor === "#0047ff" ? styles.selected : ""
              }`}
              onClick={() => setSelectedColor("#0047ff")}
            ></div>

            <div
              className={`${styles.colorCircle} ${styles.color6} ${
                selectedColor === "#6691ff" ? styles.selected : ""
              }`}
              onClick={() => setSelectedColor("#6691ff")}
            ></div>

          </div>
        </div>

        {/* create button */}
        <button className={styles.createButton} onClick={handleCreate}>
          Create
        </button>

      </div>
    </>
  );
}

export default CreateGroupModal;
