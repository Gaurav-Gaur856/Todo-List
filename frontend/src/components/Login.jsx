import { useEffect, useState } from 'react';
import './Addtask.css';
import { Link, useNavigate } from 'react-router-dom';

export const Login= () => {

    const [userDate,setUserDate] =useState()
    const navigate = useNavigate();

    useEffect(()=>{
      if(localStorage.getItem('login')){
        navigate('/')
      }
    })

     const handlelogin= async()=>{
       console.log(userDate);
    let result = await fetch('http://localhost:5000/login',{
      method:'Post',
      body:JSON.stringify(userDate),
      headers:{
        'content-Type':'Application/Json'
      }
    })
    result=await result.json()
    if(result.success){
     document.cookie="token="+result.token
     localStorage.setItem('login',userDate.email)
     window.dispatchEvent(new Event('localStorage-change'))
     navigate('/')
    } else{
      alert("Try after same time");
    }
   
  }
  
  return (
    <div className='container'>
      <h1>Login Form</h1>
     
        <label htmlFor=''>Email</label>
        <input onChange={(event)=>setUserDate({...userDate,email:event.target.value})} 
        type='text' name='email' placeholder='Enter the email' />
     
        <label htmlFor=''>Password</label>
        <input onChange={(event)=>setUserDate({...userDate,password:event.target.value})} 
        type='password' name='password' placeholder='Enter the password' />
        
        <button onClick={handlelogin} className='submit'>Login</button>
        <Link className='link' to="/signup">Sign up</Link>
    </div>
  )
}
