import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiService } from "../services/apiService";
import "../styles/LoginRelaxify.css";

export default function LoginRelaxify() {
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // 🔥 Iniciar sesión y obtener los datos del usuario (incluye rol)
            const usuario = await apiService.iniciarSesion(correo, contrasena);

            if (!usuario) {
                throw new Error("Error inesperado: No se recibieron datos del usuario.");
            }

            // 🔥 Guardar usuario completo con rol en localStorage
            localStorage.setItem("usuarioActivo", JSON.stringify(usuario));

            // 🔥 Guardar que la sesión está activa
            localStorage.setItem("sesionActiva", "true");

            // 📌 Revisar si había una ruta pendiente antes de iniciar sesión
            const rutaGuardada = localStorage.getItem("rutaPendiente");
            if (rutaGuardada) {
                localStorage.removeItem("rutaPendiente");
                return navigate(rutaGuardada);
            }

            // 🟢 Si es admin, ir al panel (donde verá el botón de administración)
            if (usuario.rol === "admin") {
                return navigate("/panel");
            }

            // 🟣 Si es usuario normal, también va al panel
            navigate("/panel");

        } catch (err) {
            setError(err.message || "Error al iniciar sesión");
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Iniciar Sesión</h2>
                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Correo electrónico"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={contrasena}
                        onChange={(e) => setContrasena(e.target.value)}
                        required
                    />
                    <button type="submit">Entrar</button>
                </form>

                {error && <p className="mensaje">{error}</p>}

                <p className="register-link">
                    ¿No tienes cuenta? <a href="/registro">Regístrate aquí</a>
                </p>

                <button className="back-btn" onClick={() => navigate("/")}>
                    Volver al Inicio
                </button>
            </div>
        </div>
    );
}
