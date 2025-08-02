// saat klik login maka akan di verifikasi username dan password nya di database , klaua cocokjk kita kasih login 

import {useState} from "react" ; 
import { useNavigate } from "react-router-dom" ; 
import './Login.css' ; 




function Login() { 


   // tankap input value di form 

   
   // buat objek yang di kirim ke backend 

   

   const navigate = useNavigate() ; 
 // functin handle submit  // 
   const handleSubmit = async (e) => { 
    e.preventDefault() ; 

    let username = document.getElementById("username").value ; 
    let password = document.getElementById("password").value ; 

    const data = { 
        username : username , 
        password : password 
       }
 
    try { 
        const response = await fetch("http://localhost:3000/login" , { 
            method : "POST" , 
            headers : { "Content-Type" : "application/json"} , 
            body : JSON.stringify(data)
        })
// logika kalau login nya berhasil maka akan di redirect ke halaman home

        const result = await response.json() ;  
        if(result.message === "login berhasil"){ 
            navigate("/") ; 
          } else { 
            console.log("login gagal") ; 
        }
    } catch (error){ 
        console.log(error) ; 
    }
   }



    return ( 
        <div className="login-container">
           <div className="login-card">
               <h1 className="login-title">Welcome Back</h1>
               <form className="login-form" onSubmit={handleSubmit}> 
                   <div className="form-group">
                       <input 
                           id="username" 
                           type="text" 
                           placeholder="Enter your username"
                           className="login-input"
                       />
                   </div>
                   <div className="form-group">
                       <input 
                           id="password" 
                           type="password" 
                           placeholder="Enter your password"
                           className="login-input"
                       />
                   </div>
                   <button type="submit" className="login-button">
                       Sign In
                   </button>
               </form>
           </div>
        </div>
    )
}

export default Login ;