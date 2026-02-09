import { useState } from "react";
import { FaTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { LuLogIn } from "react-icons/lu";
import './index.css';
import { useNavigate } from "react-router-dom";

function Login(){
    const [email , setEmail] =useState("");
    const [password , setPassword] =useState("");
    const [msg ,setMsg]= useState("");
    const navigate = useNavigate();

    const handleSubmit=(event)=>{
        event.preventDefault();

    if(email == "" || password == ""){
        alert("please enter the details")
    }else{

        const getDetails = JSON.parse(localStorage.getItem("user"));
    { getDetails.map((u)=>{
        let storeEmail = u.email;
        let storePassword = u.password;

        if(storeEmail == email && storePassword == password){
        alert("Login Sucessfully !!");
        navigate("/Home");
        
    }else{
        return setMsg("Invalid Email or Password!")
    }
        
    })}


    }

    
    

    }


    const handleInput =(event)=>{
        const name = event.target.name;
        const value =event.target.value;
        if("email"==name){
            setEmail(value)
        }
        if("password"==name){
            setPassword(value)
        }

    }




  return (
    <div className="logo">
        <p className="msg">{msg}</p>
    <div className="logo-box">
      <div className="icon" ><FaTwitter/></div><br></br>
      <h3> <LuLogIn className="lulogin" />Login</h3><br></br>
     
  
      <form onSubmit={handleSubmit}>
        <input 
        type="email"
        name="email"
        placeholder ="Enter your Email "
        onChange={handleInput}

        className="inputfor "
        
        />
        <input 
        type="password"
        name="password"
        placeholder ="Type Your Password "
        onChange={handleInput}
        className="inputfor"
        />
       
        <button className="forbuttonfor">
          Login
        </button>
      </form>
      <p className="lastfor">Already have an account<a href="#">Forgot</a></p>
      

    </div>
    </div>

  )
}
export default Login;