import { useState, useEffect } from "react"; // Hooks para estado y efectos
import { useParams, useNavigate } from "react-router-dom"; // Para obtener parámetros URL y navegación

export default function EditTask({ tasks, updateTask }) {
  const { id } = useParams(); // Obtener el id de la tarea desde la URL
  const navigate = useNavigate(); // Función para navegar a otra ruta
  const task = tasks.find((t) => t.id === Number(id)); // Buscar la tarea con el id correspondiente

  // Estados para los campos del formulario
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState(""); // Estado para mensaje de error

  // Cuando la tarea cambia (o al cargar), inicializar campos con datos de la tarea
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setCompleted(task.completed);
    }
  }, [task]);

  // Si no se encuentra la tarea, mostrar mensaje
  if (!task) {
    return <div className="app-container"><p>Tarea no encontrada.</p></div>;
  }

  // Función para validar que el texto tenga al menos 3 caracteres válidos y no sea "basura"
  const isValidText = (text) => {
    return /^[a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑ\s.,\-]+$/.test(text) && text.trim().length >= 3;
  };

  // Maneja el envío del formulario para guardar cambios
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita recarga de página

    // Validar título
    if (!isValidText(title)) {
      setError("Título inválido. Debe tener al menos 3 caracteres alfanuméricos.");
      return; // No sigue si falla validación
    }
    // Validar descripción
    if (!isValidText(description)) {
      setError("Descripción inválida. Debe tener al menos 3 caracteres alfanuméricos.");
      return;
    }

    // Si pasa validación, actualizar la tarea
    updateTask({
      ...task, // Mantener propiedades previas
      title: title.trim(),
      description: description.trim(),
      completed,
    });

    // Redirigir a página principal
    navigate("/");
  };

  // Renderizar formulario con datos y botón para guardar
  return (
    <div className="app-container">
      <h1 className="text-2xl font-bold mb-4">Editar Tarea</h1>

      {/* Mostrar error si existe */}
      {error && <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        {/* Campo título */}
        <input
          className="input"
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Campo descripción */}
        <textarea
          className="textarea"
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        {/* Checkbox para marcar si la tarea está completa */}
        <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          Completa
        </label>

        {/* Botón para guardar cambios */}
        <button type="submit" className="btn-primary">
          Guardar Cambios
        </button>
      </form>
    </div>
  );
}
