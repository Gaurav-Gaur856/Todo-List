import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'
import { useState } from 'react'
import { useEffect } from 'react';


export const Navbar = () => {
    const [login, setLogin] = useState(localStorage.getItem('login'));
    const navigate = useNavigate()
    const logout = () => {
        console.log('test');

        localStorage.removeItem('login')
        setLogin(null)
        setTimeout(()=>{
            navigate('/login')
        }, 0)
    }
    useEffect(() => {
        const handleStorage = () => {
            setLogin(localStorage.getItem('login'))
        }
        window.addEventListener('localStorage-change', handleStorage)
        return () => {
            window.removeEventListener('localStorage-change', handleStorage)
        }
    }, [])
    return (
        <div className='navbar'>
            <div className='logo'>
                <h1>To do list</h1>
            </div>
            <ul className='nav-list'>
                {
                    login ?
                        <>
                            <li><Link to="/">List</Link></li>
                            <li><Link to="/add">Add Task</Link></li>
                            <li><button onClick={logout}>Logout</button></li>
                        </> : null
                }

            </ul>
        </div>
    )
}
