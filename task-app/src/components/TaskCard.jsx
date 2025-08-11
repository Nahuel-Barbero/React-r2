export default function TaskCard({ task }) {
  return (
    <div>
      {/* Título con negrita */}
      <h2 style={{ fontWeight: "600", marginBottom: "0.3rem" }}>{task.title}</h2>

      {/* Descripción, si es muy larga la corta y añade puntos suspensivos */}
      <p style={{ color: "#6b7280", marginBottom: "0.5rem" }}>
        {task.description.length > 80 ? task.description.slice(0, 80) + "..." : task.description}
      </p>

      {/* Mostrar estado con clase distinta */}
      <p className={task.completed ? "task-completed" : "task-incomplete"}>
        {task.completed ? "Completa" : "Incompleta"}
      </p>
    </div>
  );
}
