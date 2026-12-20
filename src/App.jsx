import TaskPage from "./pages/TaskPage";
import TasksPage from "./pages/TasksPage";
import Router from "./Router";

const App = () => {
  const routes = {
    "/": TasksPage,
    "/tasks/:id": TaskPage,
    "*": () => <div>Page Not Found</div>,
  };

  return <Router routes={routes} />;
};

export default App;
