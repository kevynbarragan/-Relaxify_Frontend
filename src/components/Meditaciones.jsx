import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiService } from "../services/apiService";
import "../styles/Meditaciones.css";

// Imagen de portada (se mantiene la tuya)
import img4 from "../assets/des14.jpg";

export default function Meditaciones() {
  const navigate = useNavigate();
  const [meditaciones, setMeditaciones] = useState([]);

  useEffect(() => {
    apiService.getMeditaciones().then((data) => {
      setMeditaciones(data);
    });
  }, []);

  return (
    <div className="meditaciones-container">

      {/* --- COLUMNA IZQUIERDA --- */}
      <div className="left-panel">
        <h2 className="left-title">Relájate y disfruta</h2>
        <img src={img4} alt="relax image" className="hero-image" />
        <p className="left-description">
          Sumérgete en los mejores sonidos diseñados para calmar tu mente, 
          mejorar tu respiración y llevarte a un estado de paz profunda.
        </p>
      </div>

      {/* --- COLUMNA DERECHA --- */}
      <div className="right-panel">
        <button className="volver" onClick={() => navigate("/panel")}>
          ← Volver al Panel
        </button>

        <h1 className="titulo">Meditaciones</h1>

        <div className="cards-container">

          {meditaciones.length === 0 && (
            <p className="no-data">No hay meditaciones registradas aún.</p>
          )}

          {meditaciones.map((m) => (
            <div className="card" key={m._id}>
              <img src={m.imagenUrl} alt={m.titulo} />
              <h3>{m.titulo}</h3>
              <p>{m.descripcion}</p>
              <audio controls src={m.audioUrl}></audio>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}
