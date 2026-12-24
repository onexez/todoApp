import { useContext } from "react";
import Field from "@/shared/ui/Field";
import { TasksContext } from "@/entities/todo";

const SearchTaskForm = ({ styles }) => {
  const { searchQuery, setSearchQuery } = useContext(TasksContext);

  return (
    <form onSubmit={(e) => e.preventDefault()} className={styles.form}>
      <Field
        className={styles.field}
        id='search-task'
        label='Search task'
        type='search'
        value={searchQuery}
        onInput={(e) => {
          setSearchQuery(e.target.value);
        }}
      />
    </form>
  );
};

export default SearchTaskForm;
