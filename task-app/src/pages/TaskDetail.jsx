import { useParams, Link } from "react-router-dom";

export default function TaskDetail({ tasks }) {
  const { id } = useParams(); // Obtener el parámetro :id de la URL

  // Buscar la tarea con ese id
  const task = tasks.find((t) => t.id === parseInt(id));

  // Si no existe la tarea mostrar mensaje
  if (!task) return <p>Tarea no encontrada</p>;

  return (
    // Contenedor con estilo y sombra para la tarea
    <div className="max-w-xl mx-auto bg-white p-4 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-2">{task.title}</h1>
      <p className="mb-2">{task.description}</p>
      <p className="text-sm text-gray-500">Fecha: {task.date}</p>

      {/* Mostrar estado de la tarea con color verde si está completa, rojo si no */}
      <p
        className={`font-semibold mt-2 ${
          task.completed ? "text-green-600" : "text-red-600"
        }`}
      >
        Estado: {task.completed ? "Completa" : "Incompleta"}
      </p>

      {/* Link para volver a la lista de tareas */}
      <Link to="/" className="block mt-4 text-blue-500">
        ← Volver
      </Link>
    </div>
  );
}
