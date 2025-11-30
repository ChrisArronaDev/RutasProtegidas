import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './authContext'; // Asegúrate de que la ruta sea correcta

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    // 👈 Obtiene la información de la ubicación (incluyendo el estado pasado)
    const location = useLocation();

    // Obtiene la ruta a la que se debe redirigir: 
    // Si viene del ProtectedRoute, usa 'from'. Si no, usa '/blog' como fallback (o '/')
    const from = location.state?.from?.pathname || '/login';

    // Credenciales Locales Fijas
    const VALID_USERNAME = 'christian';
    const VALID_PASSWORD = '123'; 

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (username === VALID_USERNAME && password === VALID_PASSWORD) {
            // 1. Crear los datos del usuario (solo necesitamos el nombre)
            const userData = { name: username }; 
            
            // 2. Iniciar sesión en el contexto
            login(userData);
            
            // 💡 CAMBIO CLAVE: Redirigir al usuario a la ruta almacenada en 'from'
            navigate(from, { replace: true }); 
        } else {
            setError('Credenciales incorrectas..');
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
            <h2>Iniciar Sesión 🔒</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="username" className="form-label">Usuario:</label>
                    <input
                        type="text"
                        id="username"
                        className="form-control"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Contraseña:</label>
                    <input
                        type="password"
                        id="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit" className="btn btn-primary">Entrar</button>
            </form>
        </div>
    );
};

export default Login;