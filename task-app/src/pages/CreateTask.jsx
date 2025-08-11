import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateTask({ addTask }) {
  // Estado para almacenar los valores del formulario
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);

  // Estado para almacenar los mensajes de error específicos
  const [errorTitle, setErrorTitle] = useState("");
  const [errorDescription, setErrorDescription] = useState("");

  // Hook para redireccionar tras crear tarea
  const navigate = useNavigate();

  // Función que verifica que el texto tenga mínimo 3 caracteres alfanuméricos y ciertos signos permitidos
  const isValidText = (text) => {
    // Regex permite letras, números, espacios, acentos, comas, puntos y guiones
    return /^[a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑ\s.,\-]+$/.test(text) && text.trim().length >= 3;
  };

  // Valida el título: no vacío y cumple con la función isValidText
  const validateTitle = (value) => {
    if (!value.trim()) return "El título es obligatorio."; // No puede estar vacío
    if (!isValidText(value)) return "Título inválido. Mínimo 3 caracteres alfanuméricos."; // Reglas de contenido
    return ""; // Si está todo bien, no hay error
  };

  // Valida la descripción igual que el título
  const validateDescription = (value) => {
    if (!value.trim()) return "La descripción es obligatoria.";
    if (!isValidText(value)) return "Descripción inválida. Mínimo 3 caracteres alfanuméricos.";
    return "";
  };

  // Función que maneja el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que recargue la página

    // Valido ambos campos y guardo los posibles errores
    const titleError = validateTitle(title);
    const descriptionError = validateDescription(description);

    setErrorTitle(titleError);
    setErrorDescription(descriptionError);

    // Si hay errores, no continúo con el envío
    if (titleError || descriptionError) return;

    // Si todo está OK, agrego la tarea con los datos y fecha actual ISO
    addTask({
      title: title.trim(),
      description: description.trim(),
      completed,
      createdAt: new Date().toISOString(),
    });

    // Redirijo a la página principal tras crear la tarea
    navigate("/");
  };

  return (
    <div className="app-container">
      <h1 className="text-2xl font-bold mb-4">Crear Nueva Tarea</h1>

      {/* Formulario para crear tarea */}
      <form onSubmit={handleSubmit} noValidate>
        {/* Input título */}
        <input
          className="input"
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            // Validación en tiempo real al cambiar valor
            setErrorTitle(validateTitle(e.target.value));
          }}
        />
        {/* Mostrar mensaje de error título si existe */}
        {errorTitle && <p className="error-message">{errorTitle}</p>}

        {/* Textarea descripción */}
        <textarea
          className="textarea"
          placeholder="Descripción"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            // Validación en tiempo real
            setErrorDescription(validateDescription(e.target.value));
          }}
        ></textarea>
        {/* Mensaje de error descripción */}
        {errorDescription && <p className="error-message">{errorDescription}</p>}

        {/* Checkbox para marcar si la tarea está completa */}
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "1rem",
          }}
        >
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          Completa
        </label>

        {/* Botón para enviar formulario, deshabilitado si hay errores */}
        <button
          type="submit"
          className="btn-primary"
          disabled={errorTitle || errorDescription}
        >
          Crear Tarea
        </button>
      </form>
    </div>
  );
}
