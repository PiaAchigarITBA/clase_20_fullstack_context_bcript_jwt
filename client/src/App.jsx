import "./App.css";
import {  Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home"
import { useAuthContext } from "./context/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {useEffect} from "react"

function App() {
  const {isAdmin} = useAuthContext()

  useEffect(()=>{
  },[isAdmin])

  return (
    <>
     <ToastContainer />
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={
          isAdmin ? (
            <Register />
          ) : (
            <p>No puedes acceder a esta página, necesitas ser "admin"</p>
          )
        } />

      </Routes> 
     
    </>
  );
}

export default App;
