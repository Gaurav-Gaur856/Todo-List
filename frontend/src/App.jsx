import './App.css';
import { Addtask } from './components/Addtask';
import { List } from './components/List';
import { Navbar } from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import { Update } from './components/Update';
import { SignUp } from './components/SignUp';
import { Login } from './components/Login';
import { Protected } from './components/Protected';
import { PageNotFound } from './components/PageNotFound';

function App() {
  
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/'element={<Protected><List /></Protected>} />
        <Route path='/add'element={<Protected><Addtask /></Protected>} />
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/*' element={<PageNotFound/>}/>
        <Route path='/update/:id'element={<Update/>} />
      </Routes>
      
    </>
  )
}

export default App
