import { useEffect, useState } from 'react';
import './Addtask.css';
import { Link, useNavigate } from 'react-router-dom';

export const SignUp = () => {
   const navigate = useNavigate()
   
   useEffect(()=>{
         if(localStorage.getItem('login')){
           navigate('/');
         }
       })

 const [userData, setUserData] = useState()

 const handleSignUp =async()=>{
     console.log(userData);
    let result = await fetch('http://localhost:5000/signup',{
      method:'Post',
      body:JSON.stringify(userData),
      headers:{
        'Content-Type':'Application/Json'
      }
    })
    result=await result.json()
    if(result.success){    
      console.log(result);
      document.cookie="token="+result.token
       localStorage.setItem('login',userData.email)
      navigate('/')
    }
 }
  return (
    <div className='container'>
      <h1>Sign Up</h1>
     
        <label htmlFor=''>Name</label>
        <input onChange={(event)=>setUserData({...userData,name:event.target.value})} 
        type='text' name='name' placeholder='Enter the name' /> 

        <label htmlFor=''>Email</label>
        <input onChange={(event)=>setUserData({...userData,email:event.target.value})} 
        type='email' name='email' placeholder='Enter the email' /> 

        <label htmlFor=''>Password</label>
        <input onChange={(event)=>setUserData({...userData,password:event.target.value})} 
        type='password' name='password' placeholder='Enter the password' /> 
        <button onClick={handleSignUp} className='submit'>SignUp</button>
        <Link className='link' to="/login">Login</Link>
    </div>
  )
}
