import { useState } from "react";
import { FaTwitter } from "react-icons/fa";

import { MdOutlineDriveFileRenameOutline } from "react-icons/md";
import { IoLogoApple } from "react-icons/io5";
import './index.css';
import { useNavigate } from "react-router-dom";

function Signup(){

    const Userdetails ={
        name: "",
        email:"",
        password:""
    }

    const [data , setData]= useState(Userdetails);
    const navigate = useNavigate();
    const handleInput =(event)=>{
        const name = event.target.name;
        const value =event.target.value;
        setData({...data ,[name]: value})

    }
    const handleSubmit =(event)=>{
        event.preventDefault();

        if(data.name =="" || data.email=="" || data.password==""){
            alert("Enter a field");
        }else{
            const getData = JSON.parse(localStorage.getItem("user") || "[]");
    
        let arr =[];
        arr= [...getData];
        arr.push(data);
        
        localStorage.setItem("user", JSON.stringify(arr));
        alert("SignUp Sucessfully !!")
        navigate("/login");


        }

        

    }
    console.log(data);

  return (
    <div className="logo">
    <div className="logo-box">
      <div className="icon"><FaTwitter/></div><br></br>
      <h3>sign in to Twitter</h3><br></br>
      <div className="box">
        <h2> <MdOutlineDriveFileRenameOutline className="ico"/> sign in with Google</h2>
      </div>
            <div className="box ">
        <h2> <IoLogoApple className="ico"/> sign in with Google</h2>
      </div>
      <hr></hr>
      <span>or</span>
      <form onSubmit={handleSubmit}>
        <input
        type="text"
        name="name"
        placeholder ="Enter Your name... "
        onChange={handleInput}
        className="inputfor"
        />
        <input
        type="email"
        name="email"
        placeholder ="Enter your Email "
        onChange={handleInput}
        className="inputfor"
        />
        <input
        type="password"
        name="password"
        placeholder ="Type Your Password "
        onChange={handleInput}
        className="inputfor"
        />
       
        <button className="forbuttonfor">
          Sign Up
        </button>
      </form>
      <p className="last">Already have an account<a href="/login">Login</a></p>
      

    </div>
    </div>

  )
}
export default Signup;