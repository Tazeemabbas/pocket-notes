import styles from "./Sidebar.module.css";

function Sidebar({
  onAddClick,
  groups,
  activeGroupId,
  onSelectGroup,
  groupOpen,
}) {
  return (
    // sidebar container (can hide on mobile if group opened)
    <div
      className={`${styles.sidebar} ${groupOpen ? styles.hideOnMobile : ""}`}
    >
      <h1>Pocket Notes</h1>

      {/* list of all groups */}
      <div className={styles.sidebarContent}>
        {groups.map((group, index) => (
          <div
            key={group.id}
            className={`${styles.groupItem} ${
              activeGroupId === group.id ? styles.active : ""
            }`}
            onClick={() => onSelectGroup(group.id)} // open this group
          >
            {/* circle avatar with initials */}
            <div
              className={styles.groupAvatar}
              style={{ backgroundColor: group.color }}
            >
              {group.name
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>

            {/* group name */}
            <span className={styles.groupName}>{group.name}</span>
          </div>
        ))}
      </div>

      {/* floating add button */}
      <button className={styles.addButton} onClick={onAddClick}>
        +
      </button>
    </div>
  );
}

export default Sidebar;
