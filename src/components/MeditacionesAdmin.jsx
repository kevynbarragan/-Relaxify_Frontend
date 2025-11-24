import { useEffect, useState } from "react";
import { apiService } from "../services/apiService";
import "../styles/MeditacionesAdmin.css";

export default function MeditacionesAdmin() {
  const [meditaciones, setMeditaciones] = useState([]);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editandoId, setEditandoId] = useState(null);

  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    imagenUrl: "",
    audioUrl: "",
  });

  // ===============================
  // Obtener meditaciones
  // ===============================
  const cargarMeditaciones = async () => {
    try {
      const data = await apiService.getMeditaciones();
      setMeditaciones(data);
    } catch (err) {
      console.error("Error cargando meditaciones:", err);
    }
  };

  useEffect(() => {
    cargarMeditaciones();
  }, []);

  // ===============================
  // Formularios
  // ===============================
  const abrirCrear = () => {
    setEditandoId(null);
    setForm({ titulo: "", descripcion: "", imagenUrl: "", audioUrl: "" });
    setModalAbierto(true);
  };

  const abrirEditar = (med) => {
    setEditandoId(med._id);
    setForm(med);
    setModalAbierto(true);
  };

  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardarMeditacion = async () => {
    try {
      if (editandoId) {
        await apiService.updateMeditacion(editandoId, form);
      } else {
        await apiService.createMeditacion(form);
      }

      setModalAbierto(false);
      cargarMeditaciones();
    } catch (err) {
      console.error("Error guardando meditación:", err);
    }
  };

  const eliminarMeditacion = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar esta meditación?")) return;

    try {
      await apiService.deleteMeditacion(id);
      cargarMeditaciones();
    } catch (err) {
      console.error("Error eliminando meditación:", err);
    }
  };

  return (
    <div className="admin-container">
        <button 
  className="btn-volver-relaxify" 
  onClick={() => window.location.href = "/panel"}
>
  ⬅ Volver al Panel Relaxify
</button>

<h2 className="titulo-admin">Administrar Meditaciones</h2>


      <h2 className="titulo-admin">Administrar Meditaciones</h2>

      <button className="btn-crear" onClick={abrirCrear}>
        ➕ Crear nueva meditación
      </button>

      {/* Tabla */}
      <div className="tabla-container">
        <table className="tabla">
          <thead>
            <tr>
              <th>Título</th>
              <th>Descripción</th>
              <th>Imagen</th>
              <th>Audio</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {meditaciones.map((m) => (
              <tr key={m._id}>
                <td>{m.titulo}</td>
                <td>{m.descripcion}</td>
                <td>
                  <img src={m.imagenUrl} className="mini-img" alt="img" />
                </td>
                <td>
                  <a href={m.audioUrl} target="_blank">Escuchar</a>
                </td>
                <td>
                  <button className="btn-editar" onClick={() => abrirEditar(m)}>
                    ✏ Editar
                  </button>

                  <button
                    className="btn-eliminar"
                    onClick={() => eliminarMeditacion(m._id)}
                  >
                    🗑 Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalAbierto && (
        <div className="modal-fondo">
          <div className="modal">
            <h3>{editandoId ? "Editar Meditación" : "Crear Meditación"}</h3>

            <input
              type="text"
              name="titulo"
              placeholder="Título"
              value={form.titulo}
              onChange={manejarCambio}
            />

            <textarea
              name="descripcion"
              placeholder="Descripción"
              value={form.descripcion}
              onChange={manejarCambio}
            ></textarea>

            <input
              type="text"
              name="imagenUrl"
              placeholder="URL de la imagen"
              value={form.imagenUrl}
              onChange={manejarCambio}
            />

            <input
              type="text"
              name="audioUrl"
              placeholder="URL del audio"
              value={form.audioUrl}
              onChange={manejarCambio}
            />

            <div className="modal-botones">
              <button className="btn-guardar" onClick={guardarMeditacion}>
                Guardar
              </button>

              <button
                className="btn-cerrar"
                onClick={() => setModalAbierto(false)}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
