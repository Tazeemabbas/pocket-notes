import styles from "./NotesInput.module.css";

function NotesInput({
  noteText,
  setNoteText,
  handleAddNote,
  inputRef
}) {
  return (
    <div className={styles.noteInputBar}>
      <div className={styles.noteInputWrapper}>

        {/* main textarea */}
        <textarea
          ref={inputRef}                       // used for auto focus
          className={styles.noteInput}
          placeholder="Enter your text here........"
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}

          // press Enter to send (Shift+Enter for new line)
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleAddNote();
            }
          }}
        />

        {/* send button */}
        <button
          className={styles.sendButton}
          onClick={handleAddNote}
          disabled={!noteText.trim()}   // disable if empty
        >
          <img src="send.svg" alt="send" />
        </button>

      </div>
    </div>
  );
}

export default NotesInput;
