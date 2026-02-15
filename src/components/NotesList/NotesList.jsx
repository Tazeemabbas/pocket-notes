import { useState, useRef, useEffect } from "react";
import styles from "./NotesList.module.css";

// advanced edit/delete disabled for assignment
const SHOW_ADVANCED_FEATURES = false;

function NotesList({ notes, formatDateTime, onDelete, onUpdate }) {

  // id of note currently being edited
  const [editingId, setEditingId] = useState(null);

  // text inside edit textarea
  const [editText, setEditText] = useState("");

  // used to focus textarea when edit starts
  const editRef = useRef(null);

  useEffect(() => {
    if (editingId && editRef.current) {
      editRef.current.focus();
    }
  }, [editingId]);


  // show message if list empty
  // if (!notes.length) {
  //   return <p className={styles.noNotes}>No notes yet</p>;
  // }


  // start editing this note
  const startEdit = (note) => {
    setEditingId(note.id);
    setEditText(note.text);
  };

  // cancel editing
  const cancelEdit = () => {
    setEditingId(null);
  };


  return (
    <div className={styles.notesList}>
      {notes.map((note) => (

        <div key={note.id} className={styles.noteItem}>

          {/* edit mode */}
          {SHOW_ADVANCED_FEATURES && editingId === note.id ? (
            <>
              <textarea
                ref={editRef}
                className={styles.editBox}
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />

              <div className={styles.editButtons}>
                <button
                  onClick={() => {
                    if (!editText.trim()) return;
                    onUpdate(note.id, editText.trim());
                    setEditingId(null);
                  }}
                >
                  Save
                </button>

                <button onClick={cancelEdit}>
                  Cancel
                </button>
              </div>
            </>
          ) : (

            /* normal note view */
            <>
              {/* note text */}
              <p className={styles.noteText}>
                {note.text}
              </p>

              {/* edit/delete buttons (hidden) */}
              {SHOW_ADVANCED_FEATURES && (
                <div className={styles.noteActions}>
                  <button
                    className={styles.iconBtn}
                    onClick={() => startEdit(note)}
                  >
                    ✏️
                  </button>

                  <button
                    className={styles.iconBtn}
                    onClick={() => onDelete(note.id)}
                  >
                    🗑
                  </button>
                </div>
              )}

              {/* created time */}
              <p className={styles.noteMeta}>
                {formatDateTime(note.createdAt)}
              </p>
            </>
          )}

        </div>

      ))}
    </div>
  );
}

export default NotesList;
