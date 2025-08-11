import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Router
import { useState } from "react";
import { initialTasks } from "./data/task"; // Tareas iniciales (array)
import Home from "./pages/Home.jsx";
import TaskDetail from "./pages/TaskDetail.jsx";
import CreateTask from "./pages/CreateTask.jsx";
import EditTask from "./pages/EditTask.jsx";
import "./styles.css";

function App() {
  // Estado principal con todas las tareas
  const [tasks, setTasks] = useState(initialTasks);

  // Función para agregar tarea, asigna un id único con Date.now()
  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now() }]);
  };

  // Función para borrar tarea por id
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Función para actualizar tarea (editar)
  const updateTask = (updatedTask) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
  };

  return (
    <Router>
      <Routes>
        {/* Rutas configuradas */}
        <Route path="/" element={<Home tasks={tasks} deleteTask={deleteTask} />} />
        <Route path="/task/:id" element={<TaskDetail tasks={tasks} />} />
        <Route path="/create" element={<CreateTask addTask={addTask} />} />
        <Route path="/edit/:id" element={<EditTask tasks={tasks} updateTask={updateTask} />} />
      </Routes>
    </Router>
  );
}

export default App;
