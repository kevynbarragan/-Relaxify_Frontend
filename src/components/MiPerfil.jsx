import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiService } from "../services/apiService";
import "../styles/MiPerfil.css";

export default function MiPerfil() {
  const navigate = useNavigate();

  const usuarioActivo = apiService.obtenerUsuarioActivo();

  const [usuario, setUsuario] = useState(usuarioActivo || {});
  const [nuevoNombre, setNuevoNombre] = useState(usuario?.nombre || "");
  const [nuevoCorreo, setNuevoCorreo] = useState(usuario?.correo || "");
  const [bio, setBio] = useState(usuario?.bio || "");

  const [nuevaContraseña, setNuevaContraseña] = useState("");
  const [nuevaFoto, setNuevaFoto] = useState(null);
  const [previewFoto, setPreviewFoto] = useState(usuario?.foto || "/assets/default-avatar.jpg");

  const [mensajeError, setMensajeError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  // ----------------------------
  // Cambiar foto
  // ----------------------------
  const handleFotoChange = (event) => {
    const archivo = event.target.files[0];
    if (archivo) {
      setNuevaFoto(archivo);

      // Vista previa local
      const urlPreview = URL.createObjectURL(archivo);
      setPreviewFoto(urlPreview);
    }
  };

  // ------------------------------
  // Guardar cambios
  // ------------------------------
  const handleGuardarCambios = async () => {
    try {
      const actualizacion = {
        nombre: nuevoNombre,
        correo: nuevoCorreo,
        bio: bio,
        contraseña: nuevaContraseña || undefined,
        foto: nuevaFoto || undefined,
      };

      const respuesta = await apiService.actualizarPerfil(actualizacion);

      if (respuesta.exito) {
        setUsuario(respuesta.usuarioActualizado);
        setMensajeExito("Cambios guardados correctamente.");
        setMensajeError("");
      } else {
        setMensajeError(respuesta.mensajeError);
      }
    } catch (error) {
      setMensajeError("Error al guardar los cambios.");
    }
  };

  // ------------------------------
  // Eliminar cuenta
  // ------------------------------
  const handleEliminarCuenta = () => {
    if (window.confirm("¿Seguro que deseas eliminar tu cuenta? Esta acción es irreversible.")) {
      apiService.eliminarCuenta(usuario._id);
      navigate("/login");
    }
  };

  return (
    <div className="perfil-container">
      <section className="perfil-info">

        <div className="perfil-header">
          <div className="perfil-foto">
            <h2>Mi Perfil</h2>

            <img
              src={previewFoto}
              alt="Foto de perfil"
              className="perfil-img"
            />

            <input
              type="file"
              accept="image/*"
              onChange={handleFotoChange}
              className="perfil-file-input"
            />
          </div>

          <div className="perfil-datos">
            <label>
              Nombre:
              <input
                type="text"
                value={nuevoNombre}
                onChange={(e) => setNuevoNombre(e.target.value)}
              />
            </label>

            <label>
              Correo:
              <input
                type="email"
                value={nuevoCorreo}
                onChange={(e) => setNuevoCorreo(e.target.value)}
              />
            </label>

            <label>
              Biografía:
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="perfil-textarea"
                placeholder="Escribe algo sobre ti..."
              ></textarea>
            </label>

            <label>
              Nueva Contraseña:
              <input
                type="password"
                value={nuevaContraseña}
                onChange={(e) => setNuevaContraseña(e.target.value)}
                placeholder="Dejar en blanco para no cambiar"
              />
            </label>

            {mensajeError && <p className="error-message">{mensajeError}</p>}
            {mensajeExito && <p className="success-message">{mensajeExito}</p>}
          </div>
        </div>

        <button onClick={handleGuardarCambios} className="guardar-btn">
          Guardar Cambios
        </button>

        <button onClick={() => navigate("/panel")} className="volver-btn">
          Volver al Panel
        </button>

        <button onClick={handleEliminarCuenta} className="eliminar-btn">
          Eliminar Cuenta
        </button>

      </section>
    </div>
  );
}
