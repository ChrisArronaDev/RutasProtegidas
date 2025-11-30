const UserHeader = ({ user, logout }) => {
  return (
    <div className="user-header">
      <p>
        Hola, <strong>{user?.name}</strong>
      </p>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  );
};

export default UserHeader;
