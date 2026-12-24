import {
  useState,
  useCallback,
  useMemo,
  useEffect,
  useRef,
  useReducer,
} from "react";
import tasksAPI from "@/shared/api/tasks";

const tasksReducer = (state, action) => {
  switch (action.type) {
    case "SET_ALL":
      return Array.isArray(action.tasks) ? action.tasks : state;

    case "ADD":
      return [...state, action.task];

    case "TOGGLE_COMPLETED": {
      const { id, isDone } = action;

      return state.map((task) => (task.id === id ? { ...task, isDone } : task));
    }
    case "DELETE_ALL":
      return [];

    case "DELETE":
      return state.filter((task) => task.id !== action.Id);

    default:
      return state;
  }
};

const useTasks = () => {
  const [tasks, dispatch] = useReducer(tasksReducer, []);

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
        dispatch({ type: "DELETE_ALL" });
      });
    }
  }, [tasks]);

  const deleteTask = useCallback((taskId) => {
    tasksAPI.delete(taskId).then(() => {
      setIsDisappearingTaskId(taskId);
      setTimeout(() => {
        dispatch({ type: "DELETE", Id: taskId });
        setIsDisappearingTaskId(null);
      }, 400);
    });
  }, []);

  const toggleCompletedTasks = useCallback((taskId, isDone) => {
    tasksAPI.toggleComplete(taskId, isDone).then(() => {
      dispatch({ type: "TOGGLE_COMPLETED", id: taskId, isDone });
    });
  }, []);

  const addTask = useCallback((title) => {
    const newTask = {
      title,
      isDone: false,
    };

    tasksAPI.add(newTask).then((addedTask) => {
      dispatch({ type: "ADD", task: addedTask });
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
    tasksAPI
      .getAll()
      .then((allTasks) => dispatch({ type: "SET_ALL", tasks: allTasks }));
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
