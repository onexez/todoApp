import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import tasksAPI from "@/shared/api/tasks";

const useTasks = () => {
  const [tasks, setTasks] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [isDisappearingTaskId, setIsDisappearingTaskId] = useState(null);
  const [isAppearingTaskId, setIsAppearingTaskId] = useState(null);

  const newTaskTitleRef = useRef(null);

  const deleteAllTasks = useCallback(() => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete all tasks?",
    );
    if (isConfirmed) {
      tasksAPI.deleteAll(tasks).then(() => {
        setTasks([]);
      });
    }
  }, [tasks]);

  const deleteTask = useCallback((taskId) => {
    tasksAPI.delete(taskId).then(() => {
      setIsDisappearingTaskId(taskId);
      setTimeout(() => {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
        setIsDisappearingTaskId(null);
      }, 400);
    });
  }, []);

  const toggleCompletedTasks = useCallback((taskId, isDone) => {
    tasksAPI.toggleComplete(taskId, isDone).then(() => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId ? { ...task, isDone } : task,
        ),
      );
    });
  }, []);

  const addTask = useCallback((title) => {
    const newTask = {
      title,
      isDone: false,
    };

    tasksAPI.add(newTask).then((addedTask) => {
      setTasks((prevTasks) => [...prevTasks, addedTask]);
      setNewTaskTitle("");
      setSearchQuery("");
      newTaskTitleRef.current?.focus();
      setIsAppearingTaskId(addedTask.id);
      setTimeout(() => {
        setIsAppearingTaskId(null);
      }, 400);
    });
  }, []);

  useEffect(() => {
    newTaskTitleRef.current?.focus();
    tasksAPI.getAll().then(setTasks);
  }, []);

  const filteredTasks = useMemo(() => {
    const clearSearchQuery = searchQuery.trim().toLowerCase();

    return clearSearchQuery.length > 0
      ? tasks.filter(({ title }) =>
          title.toLowerCase().includes(clearSearchQuery),
        )
      : null;
  }, [tasks, searchQuery]);

  return {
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
  };
};

export default useTasks;
