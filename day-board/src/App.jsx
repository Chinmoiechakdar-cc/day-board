import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import FilterTabs from "./components/FilterTabs";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";

const starterTasks = [
  { id: 1, title: "Finish the React components", completed: true },
  { id: 2, title: "Write the README for the project", completed: true },
  { id: 3, title: "Make the task list interactive", completed: false },
  { id: 4, title: "Create the component structure", completed: false },
  { id: 5, title: "Deploy the build on Netlify", completed: false },
  { id: 6, title: "Ask a friend to try it on a phone", completed: false }
];

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("day-board-tasks");
      return savedTasks ? JSON.parse(savedTasks) : starterTasks;
    } catch {
      return starterTasks;
    }
  });
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("day-board-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    if (filter === "Active") return tasks.filter((task) => !task.completed);
    if (filter === "Done") return tasks.filter((task) => task.completed);
    return tasks;
  }, [tasks, filter]);

  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false
    };
    setTasks((currentTasks) => [newTask, ...currentTasks]);
    setFilter("All");
  };

  const toggleTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks((currentTasks) => currentTasks.filter((task) => !task.completed));
  };

  const completedCount = tasks.filter((task) => task.completed).length;
  const remainingCount = tasks.length - completedCount;

  return (
    <main className="page-shell">
      <section className="board">
        <Header />
        <TaskForm onAddTask={addTask} />
        <FilterTabs activeFilter={filter} onChangeFilter={setFilter} />
        <TaskList
          tasks={visibleTasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          filter={filter}
        />
        <Footer
          remainingCount={remainingCount}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />
      </section>
      <p className="page-note">A little progress each day adds up to big results.</p>
    </main>
  );
}

export default App;
