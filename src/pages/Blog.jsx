import React from "react";
import { Link, useLoaderData } from "react-router-dom";
import { useAuth } from "./authContext"; // 👈 Importa el hook de autenticación
import LayoutPublic from "../layout/LayoutPublic";

const Blog = () => {
  // 👈 Obtén la información del usuario logueado
  const { user, logout } = useAuth();

  // El resto de la lógica de carga sigue igual
  const { blogs } = useLoaderData();
  // console.log(blogs); // Ya no es necesario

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
      {/* --- Contenido de la lista de blogs --- */}

      <h2>Lista de Blogs</h2>
      <ul className="blog-list">
        {blogs.map((blog) => (
          <li className="blog-item" key={blog.id}>
            <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Blog;

export const loaderBlogs = async () => {
  // Puedes verificar la autenticación aquí si quieres proteger la ruta
  // const { isAuthenticated } = useAuth(); // No se puede usar hooks en loaders, pero sí acceder a localStorage o cookies

  const data = await fetch("https://jsonplaceholder.typicode.com/posts");
  const blogs = await data.json();
  return { blogs };
};
