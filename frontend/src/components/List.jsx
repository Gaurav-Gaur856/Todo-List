import React, { Fragment, useEffect, useState } from 'react'
import './List.css'
import { Link } from 'react-router-dom';


export const List = () => {
    const [datalist, setDatalist] = useState();
    const [select, setSelect] = useState([]);

    useEffect(() => {
        getTaskdata();
    }, [])

    const getTaskdata = async () => {
        let list = await fetch("http://localhost:5000/task",{
            credentials:'include'
        });
        list = await list.json()
        if (list.success) {
            setDatalist(list.result)
        }else{
            alert("Try after some time")
        }
    }

    const deletetask = async (id) => {
        let item = await fetch("http://localhost:5000/delete/" + id, { method: 'delete',credentials:'include' });
        item = await item.json();
        if (item.success) {
            getTaskdata();
        }else{
            alert("Try after some time")
        }
    }

    const selectAll = (event) => {
        if (event.target.checked) {
            let items = datalist.map((item)=>item._id)
            setSelect(items);
        } else {
            setSelect([]);
        }
    }

    const selectSingleItem = (id) => {
        console.log(id);
        if (select.includes(id)) {
            let items =select.filter((item)=>item!=id)
            setSelect([items]);
        }else{
            setSelect([id,...select]);
        }
    }

    const deleteMultiple=async()=>{
        console.log(select)
        let item = await fetch("http://localhost:5000/delete-multiple/", 
            {
                 credentials:'include',
                 method: 'delete',
                 body:JSON.stringify(select),
                 headers:{
                    'Content-Type':'Application/json'
                 } 
            }
        );
        item = await item.json();
        if (item.success) {
            getTaskdata();
        }else{
            alert("Try after some time")
        }
    }


    return (
        <div className='list-container'>
            <h1>List data</h1>
            <button onClick={deleteMultiple} className='delete-item delete-ml'>Delete-ml</button>
            <ul className='task-list'>
                <li className='list-header'><input onChange={selectAll} type='checkbox' /></li>
                <li className='list-header'>S.No</li>
                <li className='list-header'>Title</li>
                <li className='list-header'>Description</li>
                <li className='list-header'>Action</li>

                {
                    datalist && datalist.map((item, index) => (
                        <Fragment key={item._id}>
                            <li className='list-item'><input onChange={()=>selectSingleItem(item._id)}  checked={select.includes(item._id)} type='checkbox' /></li>
                            <li className='list-item'>{index + 1}</li>
                            <li className='list-item'>{item.title}</li>
                            <li className='list-item'>{item.description}</li>
                            <li className='list-item'><button onClick={() => deletetask(item._id)} className='delete-item'>Delete</button>
                                <Link to={"update/" + item._id} className='update-item'>Update</Link>
                            </li>
                        </Fragment>
                    ))
                }
            </ul>
            <div className='footer'></div>
        </div>
       
    )
}
