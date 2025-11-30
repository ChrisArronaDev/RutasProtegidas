import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./authContext";
import LayoutPublic from "../layout/LayoutPublic";

const About = () => {
  // 👈 Obtén la información del usuario logueado
  const { user, logout } = useAuth();

  return (
    <div>
      <LayoutPublic />
      {/* --- Encabezado con el nombre del usuario --- */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          padding: "10px",
          borderBottom: "1px solid #ccc",
        }}
      >
        {user ? (
          <>
            <span style={{ fontWeight: "bold", marginRight: "10px" }}>
              ¡Hola, {user.name}!
            </span>
            <button
              onClick={logout}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "blue",
              }}
            >
              (Cerrar Sesión)
            </button>
          </>
        ) : (
          <Link to="/login">Iniciar Sesión</Link> // Si no está logueado
        )}
      </div>

      <h2>Iniciaste sesion correctamente</h2>
    </div>
  );
};

export default About;
