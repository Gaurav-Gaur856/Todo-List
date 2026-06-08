import { useEffect, useState } from 'react';
import './Addtask.css';
import { useNavigate, useParams } from 'react-router-dom';

export const Update= () => {
  const [taskdata, setTaskdata]= useState();
  const {id} = useParams()
  const navigate = useNavigate()
   
  useEffect(()=>{
     getTaskdata(id)
  },[]) 

  const getTaskdata =async(id)=>{
   let task = await fetch("http://localhost:5000/task/"+id);
   task = await task.json()
   if(task.result){
      setTaskdata(task.result)
   }
  }

  const updateTask=async()=>{
    console.log("update task",taskdata);
    let task = await fetch("http://localhost:5000/update-task",{
      method:'put',
      body:JSON.stringify(taskdata),
      headers:{
         'Content-Type':'Application/Json'
      }
    })
    task= await task.json() 
    if(task){
      navigate('/')
      
    }
  }

  return (
    <div className='container'>
      <h1>Update task</h1>
     
        <label htmlFor=''>Title</label>
        <input value={taskdata?.title} onChange={(event)=>setTaskdata({...taskdata,title:event.target.value})}type='text' name='title' placeholder='Enter the add task' />
        <label htmlFor=''>Description</label>
        <textarea value={taskdata?.description} onChange={(event)=>setTaskdata({...taskdata,description:event.target.value})} rows={5} name='description' placeholder='Enter the description' id='' />
        <button onClick={updateTask} className='submit'>Update</button>
    </div>
  )
}
