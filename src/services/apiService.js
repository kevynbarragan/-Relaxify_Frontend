const apiUrl = "http://localhost:3001";

export const apiService = {
  // ================================
  // 🔹 REGISTRO
  // ================================
  registrarUsuario: async (nombre, correo, contrasena) => {
    const response = await fetch(`${apiUrl}/registro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      mode: "cors",
      credentials: "include",
      body: JSON.stringify({ nombre, correo, contrasena }),
    });

    if (!response.ok) throw new Error("Error al registrar el usuario");
    return await response.json();
  },

  // ================================
  // 🔹 VERIFICACIÓN DE CÓDIGO
  // ================================
  verificarCodigo: async (correo, codigo) => {
    const response = await fetch(`${apiUrl}/verificar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      mode: "cors",
      credentials: "include",
      body: JSON.stringify({ correo, codigo }),
    });

    if (!response.ok) throw new Error("Error al verificar el código");
    return await response.json();
  },

  // ================================
  // 🔹 LOGIN (actualizado con rol)
  // ================================
  iniciarSesion: async (correo, contrasena) => {
    const response = await fetch(`${apiUrl}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      mode: "cors",
      credentials: "include",
      body: JSON.stringify({ correo, contrasena }),
    });

    if (!response.ok)
      throw new Error("Credenciales incorrectas o usuario no verificado");

    // data contiene: { usuario: { nombre, correo, rol, _id } }
    const data = await response.json();

    // 🔥 Guardarlo completo incluyendo "rol"
    localStorage.setItem("usuarioActivo", JSON.stringify(data.usuario));

    return data.usuario; // devolvemos el usuario directamente
  },

  // ================================
  // 🔹 SESIÓN
  // ================================
  obtenerUsuarioActivo: () =>
    JSON.parse(localStorage.getItem("usuarioActivo")) || null,

  cerrarSesion: () => localStorage.removeItem("usuarioActivo"),

  // =====================================
  // 🔷 CRUD MEDITACIONES
  // =====================================

  // Obtener todas
  getMeditaciones: async () => {
    const res = await fetch(`${apiUrl}/meditaciones`);
    return await res.json();
  },

  // Crear nueva
  createMeditacion: async (data) => {
    const res = await fetch(`${apiUrl}/meditaciones`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await res.json();
  },

  // Actualizar
  updateMeditacion: async (id, data) => {
    const res = await fetch(`${apiUrl}/meditaciones/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await res.json();
  },

  // Eliminar
  deleteMeditacion: async (id) => {
    await fetch(`${apiUrl}/meditaciones/${id}`, {
      method: "DELETE",
    });
  },

  // =======================================
  // 🔷 PERFIL
  // =======================================

  actualizarPerfil: async (data) => {
    const usuario = apiService.obtenerUsuarioActivo();

    const form = new FormData();
    if (data.nombre) form.append("nombre", data.nombre);
    if (data.correo) form.append("correo", data.correo);
    if (data.bio) form.append("bio", data.bio);
    if (data.contraseña) form.append("contraseña", data.contraseña);
    if (data.foto) form.append("foto", data.foto);

    const res = await fetch(`${apiUrl}/usuarios/actualizar/${usuario._id}`, {
      method: "PUT",
      body: form
    });

    const json = await res.json();

    if (json.exito) {
      localStorage.setItem("usuarioActivo", JSON.stringify(json.usuarioActualizado));
    }

    return json;
  },

  eliminarCuenta: async (id) => {
    const res = await fetch(`${apiUrl}/usuarios/eliminar/${id}`, {
      method: "DELETE",
    });

    localStorage.removeItem("usuarioActivo");
    return await res.json();
  }
};
