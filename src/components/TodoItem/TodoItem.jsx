import { memo, useContext } from "react";
import { TasksContext } from "../../context/TasksContext";
import RouterLink from "../RouterLink/RouterLink";
import styles from "./TodoItem.module.scss";
import useCombinedRefs from "../../hooks/useCombinedRefs";
import { useRef } from "react";

const TodoItem = (props) => {
  const { className = "", id, title, isDone } = props;
  const {
    firstIncompleteTaskId,
    firstIncompleteTaskRef,
    deleteTask,
    toggleCompletedTasks,
  } = useContext(TasksContext);

  const animationRef = useRef(null);
  const combinedRef = useCombinedRefs(
    id === firstIncompleteTaskId ? firstIncompleteTaskRef : null,
    animationRef,
  );
  return (
    <li className={`${styles.todoItem} ${className}`} ref={combinedRef}>
      <input
        className={styles.todoItem__checkbox}
        id={id}
        type='checkbox'
        checked={isDone}
        onChange={(target) => toggleCompletedTasks(id, target.checked)}
      />
      <label className={styles.label} htmlFor={id}>
        {title}
      </label>
      <RouterLink to={`/tasks/${id}`} aria-label='Task detail page'>
        {title}
      </RouterLink>
      <button
        className={styles.deleteButton}
        aria-label='Delete'
        title='Delete'
        onClick={() => deleteTask(id)}
      >
        <svg
          width='20'
          height='20'
          viewBox='0 0 20 20'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M15 5L5 15M5 5L15 15'
            stroke='#757575'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </button>
    </li>
  );
};

export default memo(TodoItem);
