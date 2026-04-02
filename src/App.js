import "./output.css";
import './App.css';
import Home from "./Pages/Home/Home";
import {Routes, Route, useNavigate} from 'react-router-dom'
import Dashboard from "./Pages/Dashboard/Dashboard";
import Sidebar from "./Components/Sidebar/Sidebar";
import { useState,useEffect } from "react";

function App() {
  const navigate= useNavigate(); 
  const[isLogin,setIsLogin]=useState(false)

  useEffect(()=>{
    let isLogedIn=sessionStorage.getItem("isLogin");
    if(isLogedIn){
      setIsLogin(true)
      navigate('/dashboard')
    }
  },[sessionStorage.getItem("isLogin")])

  return (
    <div className="flex">
{
  isLogin && <Sidebar/>
}

      
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/dashboard' element={<Dashboard/>} />
      </Routes>
    </div>
  );
}

export default App;
