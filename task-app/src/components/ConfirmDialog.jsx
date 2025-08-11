export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    // Fondo semi-transparente que cubre toda la pantalla
    <div style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
    }}>
      {/* Caja blanca con mensaje y botones */}
      <div style={{
        background: "white",
        padding: "1.5rem",
        borderRadius: "8px",
        maxWidth: "320px",
        width: "90%",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        textAlign: "center",
      }}>
        <p style={{ marginBottom: "1rem" }}>{message}</p>
        {/* Botón confirmar */}
        <button
          onClick={onConfirm}
          className="btn-primary"
          style={{ marginRight: "1rem" }}
        >
          Confirmar
        </button>
        {/* Botón cancelar */}
        <button onClick={onCancel} className="btn-secondary">
          Cancelar
        </button>
      </div>
    </div>
  );
}
