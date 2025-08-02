import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter , Routes , Route } from 'react-router-dom' ; 
import Login from './Component/Login' ; 
import Home from './Component/Home' ; 
import { Link } from 'react-router-dom' ; 
import { Outlet } from 'react-router-dom';

function App() {
  return (
    <div className="app-container">
      <Outlet />
    </div>
  )
}

export default App
