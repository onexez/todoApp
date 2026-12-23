import useIncompleteTaskScroll from "../hooks/useIncompleteTaskScroll";
import useTasks from "../hooks/useTasks";
import { TasksContext } from "./TasksContext";

export const TasksProvider = ({ children }) => {
  const {
    tasks,
    filteredTasks,
    deleteAllTasks,
    deleteTask,
    toggleCompletedTasks,
    newTaskTitle,
    setNewTaskTitle,
    searchQuery,
    setSearchQuery,
    newTaskTitleRef,
    addTask,
    isDisappearingTaskId,
    isAppearingTaskId,
  } = useTasks();

  const { firstIncompleteTaskId, firstIncompleteTaskRef } =
    useIncompleteTaskScroll(tasks);

  return (
    <TasksContext.Provider
      value={{
        tasks,
        filteredTasks,
        firstIncompleteTaskId,
        firstIncompleteTaskRef,
        deleteAllTasks,
        deleteTask,
        toggleCompletedTasks,
        newTaskTitle,
        setNewTaskTitle,
        searchQuery,
        setSearchQuery,
        newTaskTitleRef,
        addTask,
        isDisappearingTaskId,
        isAppearingTaskId,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
};
