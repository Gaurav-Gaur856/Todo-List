import { useState } from 'react';
import './Addtask.css';
import { useNavigate } from 'react-router-dom';

export const Addtask= () => {
  const [taskdata, setTaskdata]= useState();
  const navigate =useNavigate()
  const handleAddtask = async ()=>{
    console.log(taskdata);
    let result = await fetch('http://localhost:5000/add-task',{
      method:'Post',
      body:JSON.stringify(taskdata),
      credentials:'include',
      headers:{
        'Content-Type':'Application/Json'
      }
    })
    result=await result.json()
    if(result.success){
      navigate('/')
      console.log("new task added");
    }else{
      alert("try after some time");
    }
   
  }
  return (
    <div className='container'>
      <h1>Add new task</h1>
     
        <label htmlFor=''>Title</label>
        <input onChange={(event)=>setTaskdata({...taskdata,title:event.target.value})}type='text' name='title' placeholder='Enter the add task' />
        <label htmlFor=''>Description</label>
        <textarea onChange={(event)=>setTaskdata({...taskdata,description:event.target.value})} rows={5} name='description' placeholder='Enter the description' id='' />
        <button onClick={handleAddtask} className='submit'>Add Task</button>
    </div>
  )
}
