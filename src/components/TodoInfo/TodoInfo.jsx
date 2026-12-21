import { memo, useContext, useMemo } from "react";
import { TasksContext } from "../../context/TasksContext";

const TodoInfo = ({ styles }) => {
  const { tasks, deleteAllTasks } = useContext(TasksContext);

  const done = useMemo(() => {
    return tasks.filter(({ isDone }) => isDone).length;
  }, [tasks]);
  const total = tasks.length;
  const hasTasks = total > 0;

  return (
    <div className={styles.info}>
      <div className={styles.totalTasks}>
        Done {done} from {total}
      </div>
      {hasTasks && (
        <button
          className={styles.deleteAllButton}
          type='button'
          onClick={deleteAllTasks}
        >
          Delete all
        </button>
      )}
    </div>
  );
};

export default memo(TodoInfo);
