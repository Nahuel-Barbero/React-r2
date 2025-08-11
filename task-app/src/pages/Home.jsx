import { Link, useNavigate } from "react-router-dom"; // Navegación y links
import { useState } from "react";
import TaskCard from "../components/TaskCard.jsx"; // Componente para mostrar tarea
import ConfirmDialog from "../components/ConfirmDialog.jsx"; // Modal confirmación borrado

export default function Home({ tasks, deleteTask }) {
  const navigate = useNavigate(); // Para navegar a editar
  const [taskToDelete, setTaskToDelete] = useState(null); // Guarda el id de tarea a borrar o null

  // Función para confirmar borrado (llamada desde modal)
  const confirmDelete = () => {
    if (taskToDelete !== null) {
      deleteTask(taskToDelete); // Borra la tarea
      setTaskToDelete(null); // Cierra modal
    }
  };

  // Función para cancelar borrado (cerrar modal)
  const cancelDelete = () => {
    setTaskToDelete(null);
  };

  return (
    <div className="app-container">
      <h1 className="text-2xl font-bold mb-4">Lista de Tareas</h1>

      {/* Link para crear una nueva tarea */}
      <Link to="/create" className="btn-primary mb-4">
        + Nueva tarea
      </Link>

      <div className="task-list">
        {/* Mapeamos todas las tareas para mostrar */}
        {tasks.map((task) => (
          <div key={task.id} className="task-card" style={{ position: "relative" }}>
            {/* Link a detalle de tarea */}
            <Link to={`/task/${task.id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <TaskCard task={task} />
            </Link>

            {/* Botones para editar y borrar, posicionados arriba a la derecha */}
            <div style={{ position: "absolute", top: "0.5rem", right: "0.5rem", display: "flex", gap: "0.5rem" }}>
              {/* Botón editar */}
              <button
                className="btn-secondary"
                onClick={(e) => {
                  e.preventDefault(); // Evitar que el link del padre se active
                  navigate(`/edit/${task.id}`); // Navegar a editar tarea
                }}
              >
                Editar
              </button>

              {/* Botón borrar */}
              <button
                className="btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  setTaskToDelete(task.id); // Abrir modal para confirmar borrado
                }}
              >
                Borrar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Mostrar modal solo si hay tarea seleccionada para borrar */}
      {taskToDelete !== null && (
        <ConfirmDialog
          message="¿Seguro que querés borrar esta tarea?"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
}
