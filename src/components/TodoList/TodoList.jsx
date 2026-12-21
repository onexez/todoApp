import TodoItem from "../TodoItem/TodoItem";
import { memo, useContext } from "react";
import { TasksContext } from "../../context/TasksContext";

const TodoList = () => {
  const { tasks, filteredTasks } = useContext(TasksContext);
  const hasTasks = true;

  if (!hasTasks) {
    return <div className='todo__empty-message'>No tasks to display</div>;
  }

  return (
    <ul className='todo__list'>
      {(filteredTasks ?? tasks).map((task) => (
        <TodoItem key={task.id} className='todo__ item' {...task} />
      ))}
    </ul>
  );
};

export default memo(TodoList);
