import { useState, useEffect, useRef } from "react";
import styles from "./App.module.css";

// UI components
import Sidebar from "./components/Sidebar/Sidebar";
import CreateGroupModal from "./components/CreateGroupModal/CreateGroupModal";
import NotesHeader from "./components/NotesHeader/NotesHeader";
import NotesList from "./components/NotesList/NotesList";
import NotesInput from "./components/NotesInput/NotesInput";
import EmptyState from "./components/EmptyState/EmptyState";

// helper to format timestamps for display
import { formatDateTime } from "./utils/formatDateTime";

function App() {
  /* MODAL STATE  */
  // controls create-group popup visibility
  const [showModal, setShowModal] = useState(false);

  /* GROUPS STATE*/
  // load saved groups from localStorage on first render
  // also patch older saved data if fields are missing
  const [groups, setGroups] = useState(() => {
    const storedGroups = localStorage.getItem("groups");
    const parsed = storedGroups ? JSON.parse(storedGroups) : [];

    return parsed.map((g) => ({
      ...g,
      id: g.id || crypto.randomUUID(), // every group has id
      notes: g.notes || [], // notes array exists
    }));
  });

  /* ACTIVE GROUP */
  // which group is currently opened
  const [activeGroupId, setActiveGroupId] = useState(null);

  /*  NOTES STATE*/
  // notes shown in UI for selected group
  const [notes, setNotes] = useState([]);

  /* NPUT TEXT */
  // textarea content
  const [noteText, setNoteText] = useState("");

  /*DERIVED ACTIVE GROUP */
  // get full group object from id (derived from groups state)
  const activeGroup = groups.find((group) => group.id === activeGroupId);

  /*REFS */

  // used to auto-scroll notes container
  const mainRef = useRef(null);

  // used to auto-focus textarea when switching groups
  const inputRef = useRef(null);

  /* 
    EFFECTS
  */

  // when user switches group → load that group's notes
  useEffect(() => {
    if (!activeGroup) {
      setNotes([]);
      return;
    }

    setNotes(activeGroup.notes || []);
  }, [activeGroup]);

  // focus textarea whenever a group becomes active
  useEffect(() => {
    if (activeGroup && inputRef.current) {
      inputRef.current.focus();
    }
  }, [activeGroup]);

  // save groups whenever they change
  useEffect(() => {
    localStorage.setItem("groups", JSON.stringify(groups));
  }, [groups]);

  // remember last opened group
  useEffect(() => {
    if (activeGroupId) {
      localStorage.setItem("activeGroupId", activeGroupId);
    }
  }, [activeGroupId]);

  // scroll to newest note automatically
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = mainRef.current.scrollHeight;
    }
  }, [notes]);

  /* 
    HANDLERS
   */

  // create new group from modal data
  const handleCreateGroup = (group) => {
    // prevent duplicate names (ignore case)
    const isDuplicate = groups.some(
      (g) => g.name.toLowerCase() === group.name.toLowerCase(),
    );

    if (isDuplicate) {
      alert("Group name already exists");
      return;
    }

    // build initials from group name  (ex: "Java Notes" -> "JN")
    const initials = group.name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const newGroup = {
      id: crypto.randomUUID(),
      name: group.name,
      color: group.color,
      initials,
      notes: [],
    };

    // add group into state list
    setGroups((prevGroups) => [...prevGroups, newGroup]);
  };

  // add note to currently opened group
  const handleAddNote = () => {
    // ignore empty input or no group selected
    if (!noteText.trim() || !activeGroup) return;

    const newNote = {
      id: crypto.randomUUID(),
      text: noteText.trim(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    // update visible notes instantly
    setNotes((prev) => [...prev, newNote]);

    // also update stored group data
    setGroups((prevGroups) =>
      prevGroups.map((group) =>
        group.id === activeGroupId
          ? { ...group, notes: [...(group.notes || []), newNote] }
          : group,
      ),
    );

    // clear textarea after adding
    setNoteText("");
  };

  // delete a note
  const handleDeleteNote = (noteId) => {
    // remove from UI first
    setNotes((prev) => prev.filter((n) => n.id !== noteId));

    // remove from saved group data
    setGroups((prevGroups) =>
      prevGroups.map((group) =>
        group.id === activeGroupId
          ? { ...group, notes: group.notes.filter((n) => n.id !== noteId) }
          : group,
      ),
    );
  };

  // update/edit a note text
  const handleUpdateNote = (noteId, newText) => {
    // update visible notes
    setNotes((prev) =>
      prev.map((n) =>
        n.id === noteId ? { ...n, text: newText, updatedAt: Date.now() } : n,
      ),
    );

    // update saved group copy too
    setGroups((prevGroups) =>
      prevGroups.map((group) =>
        group.id === activeGroupId
          ? {
              ...group,
              notes: group.notes.map((n) =>
                n.id === noteId
                  ? { ...n, text: newText, updatedAt: Date.now() }
                  : n,
              ),
            }
          : group,
      ),
    );
  };

  /*
    UI RENDER
  */

  return (
    <div className={`${styles.app} ${activeGroup ? styles.groupOpen : ""}`}>
      {/* Sidebar always visible */}
      <Sidebar
        onAddClick={() => setShowModal(true)}
        groups={groups}
        activeGroupId={activeGroupId}
        onSelectGroup={(id) => setActiveGroupId(id)}
        groupOpen={!!activeGroup}
      />

      {/* Main notes section */}
      <div className={styles.main}>
        {activeGroup ? (
          <>
            {/* top header with group info */}
            <NotesHeader
              group={activeGroup}
              onBack={() => setActiveGroupId(null)}
            />

            {/* scrollable notes area */}
            <div className={styles.notesScroll} ref={mainRef}>
              <NotesList
                notes={notes}
                formatDateTime={formatDateTime}
                onDelete={handleDeleteNote}
                onUpdate={handleUpdateNote}
              />
            </div>

            {/* bottom textarea input */}
            <NotesInput
              noteText={noteText}
              setNoteText={setNoteText}
              handleAddNote={handleAddNote}
              inputRef={inputRef}
            />
          </>
        ) : (
          // shown when no group selected yet
          <EmptyState />
        )}
      </div>

      {/* create-group popup */}
      {showModal && (
        <CreateGroupModal
          onClose={() => setShowModal(false)}
          onCreate={handleCreateGroup}
        />
      )}
    </div>
  );
}

export default App;
