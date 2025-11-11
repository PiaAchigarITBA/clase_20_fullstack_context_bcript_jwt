import React from "react";
import UserProfile from "../components/UserProfile";
import { useAppContext } from "../context/AppContext";

const Home = () => {
  const { users } = useAppContext();
  return (
    <>
      <h1>Todos los Usuarios</h1>
      <div className="grid">
        {users.length == 0 ? (
          <p>Hubo un error en la carga de users.</p>
        ) : (
          users.map(({ _id, nombre, email }) => (
            <div key={_id} className="card">
              <p>{_id}</p>
              <p>{nombre}</p>
              <p>{email}</p>
            </div>
          ))
        )}
      </div>
       <UserProfile />
    </>
  );
};

export default Home;
