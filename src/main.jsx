import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter , createBrowserRouter , RouterProvider } from 'react-router-dom'
import Login from './Component/Login.jsx'
import Home from './Component/Home.jsx'

const router = createBrowserRouter([
  { 
    path : "/" , 
    element : <App/> , 
    children : [ 
      { index: true, element: <Home/> },
      { path : "/login" , element : <Login/>} ,
    ]
  }
])

createRoot(document.getElementById('root')).render(
 <React.StrictMode>
  <RouterProvider router={router}/>
 </React.StrictMode>
)
