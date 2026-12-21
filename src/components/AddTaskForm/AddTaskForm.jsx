import Field from "../Field/Field";
import Button from "../Button/Button";
import { useContext, useState } from "react";
import { TasksContext } from "../../context/TasksContext";

const AddTaskForm = ({ styles }) => {
  const { addTask, newTaskTitle, setNewTaskTitle, newTaskTitleRef } =
    useContext(TasksContext);

  const [error, setError] = useState("");

  const clearNewTaskTitle = newTaskTitle.trim();

  const isNewTaskTitleEmpty = clearNewTaskTitle.length === 0;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!isNewTaskTitleEmpty) {
      addTask(clearNewTaskTitle);
    }
  };

  const onInput = (e) => {
    const { value } = e.target;
    const clearValue = value.trim();
    const hasOnlySpaces = clearValue.length === 0 && value.length > 0;
    setNewTaskTitle(value);
    setError(hasOnlySpaces ? "Task title cannot contain only spaces" : "");
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Field
        className={styles.field}
        id='new-task'
        label='New task'
        value={newTaskTitle}
        onInput={onInput}
        ref={newTaskTitleRef}
        error={error}
      />
      <Button type='submit' isDisabled={isNewTaskTitleEmpty}>
        Add
      </Button>
    </form>
  );
};

export default AddTaskForm;
