import useIncompleteTaskScroll from "./useIncompleteTaskScroll";
import useTasks from "./useTasks";
import { TasksContext } from "./TasksContext";
import { useMemo } from "react";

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

  const value = useMemo(
    () => ({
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
      firstIncompleteTaskId,
      firstIncompleteTaskRef,
    }),
    [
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
      firstIncompleteTaskId,
      firstIncompleteTaskRef,
    ],
  );

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
};
